import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';

/**
 * UsageChart ported from Breeze UI (https://www.breezeui.com/blocks/usage-chart):
 * dithered audio bars with a trail + peak cap when the metric/range changes,
 * hover/drag/keyboard day reading, and a usage meter for the month so far.
 *
 * Data is a deterministic demo series for a hosting platform (60 days ending
 * 2026-11-23), kept in the single METRICS array below — swap `daily` for real
 * API series shaped the same way and the rest of the component follows.
 */

type Metric = {
  id: string;
  label: string;
  noun: string;
  daily: number[];
  format: (value: number) => string;
  monthlyLimit: number;
  color: string;
  trailColor: string;
  peakColor: string;
};

const END_DATE = '2026-11-23';
const DAY_MS = 86_400_000;
const SPRING = {
  type: 'spring',
  stiffness: 520,
  damping: 42,
  mass: 0.6,
} as const;
const RANGES = [7, 14, 30] as const;

// Dither pattern shared by both canvases: threshold per cell in a 4x4 tile.
const DITHER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (n) => (n + 0.5) / 16,
);

const cx = (...parts: Array<string | false | undefined>) =>
  parts.filter(Boolean).join(' ');

function parseUTC(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

const END = parseUTC(END_DATE);

/** Deterministic demo series, identical generation to the Breeze block. */
function genDaily(
  seed: number,
  base: number,
  {
    weekend = 0.55,
    growth = 0.3,
    spikes = [],
    digits = 0,
  }: {
    weekend?: number;
    growth?: number;
    spikes?: number[];
    digits?: number;
  } = {},
) {
  const scale = 10 ** digits;
  return Array.from({ length: 60 }, (_, o) => {
    const daysAgo = 59 - o;
    const day = new Date(END.getTime() - daysAgo * DAY_MS).getUTCDay();
    let d = Math.imul(1000 * seed + o, 0x9e3779b1);
    d = Math.imul(d ^ (d >>> 16), 0x85ebca6b);
    d = Math.imul(d ^ (d >>> 13), 0xc2b2ae35);
    const rand = ((d ^= d >>> 16) >>> 0) / 4294967296;
    return (
      Math.round(
        base *
          (day === 0 || day === 6 ? weekend : 1) *
          (0.8 + 0.4 * rand) *
          (1 + (o / 59) * growth) *
          (spikes.includes(daysAgo) ? 1.8 : 1) *
          scale,
      ) / scale
    );
  });
}

const COMPACT = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 1,
});
// Demo hosting activity: signups, sites created, databases created per day.
const METRICS: Metric[] = [
  {
    id: 'user-baru',
    label: 'New Users',
    noun: 'new users',
    daily: genDaily(11, 85, { weekend: 0.7, growth: 0.45, spikes: [6, 29] }),
    format: (v) => COMPACT.format(v),
    monthlyLimit: 4000,
    color: '#ff7a2f',
    trailColor: '#f0457a',
    peakColor: '#8b5cf6',
  },
  {
    id: 'website-dibuat',
    label: 'Websites Created',
    noun: 'websites',
    daily: genDaily(12, 110, { weekend: 0.8, growth: 0.3, spikes: [12] }),
    format: (v) => COMPACT.format(v),
    monthlyLimit: 5000,
    color: '#3b82f6',
    trailColor: '#22d3ee',
    peakColor: '#6366f1',
  },
  {
    id: 'database-dibuat',
    label: 'Databases Created',
    noun: 'databases',
    daily: genDaily(13, 38, { weekend: 0.6, growth: 0.2, spikes: [4, 21] }),
    format: (v) => COMPACT.format(v),
    monthlyLimit: 1500,
    color: '#10b981',
    trailColor: '#a3e635',
    peakColor: '#0ea5e9',
  },
];

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Smallest "nice" axis max >= value (1/1.2/1.5/2/2.5/3/4/5/6/8/10 x 10^n). */
function niceCeil(value: number) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  for (const step of [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
    if (step * power >= value) return step * power;
  }
  return 10 * power;
}

/** Resolve a CSS color (may use var()/color-mix) to [r,g,b,a] via a probe span + 1px canvas. */
function resolveRGBA(cssColor: string): [number, number, number, number] {
  const probe = document.createElement('span');
  probe.style.color = cssColor;
  probe.style.display = 'none';
  document.body.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return [0, 0, 0, 1];
  ctx.fillStyle = computed;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b, a / 255];
}

const rgba = ([r, g, b]: [number, number, number, number], alpha: number) =>
  `rgba(${r},${g},${b},${alpha})`;

type AudioBarsProps = {
  values: number[];
  gap: number;
  color: string;
  trailColor: string;
  peakColor: string;
};

/** Canvas bars: smoothed level, fading trail above it, peak cap that holds ~1s then drops. */
function AudioBars({
  values,
  gap,
  color,
  trailColor,
  peakColor,
}: AudioBarsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const propsRef = useRef({ values, gap, color, trailColor, peakColor });
  const stateRef = useRef({
    level: new Float32Array(0),
    trail: new Float32Array(0),
    peak: new Float32Array(0),
    hold: new Float32Array(0),
  });
  const restartRef = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    propsRef.current = { values, gap, color, trailColor, peakColor };
    restartRef.current?.();
  }, [values, gap, color, trailColor, peakColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let running = false;
    let last = 0;
    let cacheKey = '';
    let floorColor = '';

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return dpr;
    };

    const draw = () => {
      const {
        values: vals,
        gap: g,
        color: c,
        trailColor: tc,
        peakColor: pc,
      } = propsRef.current;
      const dpr = resize();
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const count = Math.max(1, vals.length);
      const dark = document.documentElement.classList.contains('dark');
      const floorAlpha = dark ? 0.34 : 0.12;
      const key = `${dark}`;
      if (key !== cacheKey) {
        cacheKey = key;
        floorColor = rgba(
          resolveRGBA(
            `color-mix(in oklab, var(--foreground) ${Math.round(floorAlpha * 100)}%, transparent)`,
          ),
          floorAlpha,
        );
      }
      const levelColor = c;
      const trailFill = tc;
      const peakFill = pc;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const pitch = (w + g) / count;
      const barW = Math.max(1, pitch - g);
      const cell = 3;
      const capZone = Math.max(cell, Math.round(Math.min(0.22 * barW, 3)));
      const capH = Math.max(2, 2 * capZone);
      const floorH = Math.max(0, Math.round(0.035 * h));
      const floorTop = h - floorH;
      const base = floorTop - capZone;
      const usable = Math.max(1, base);
      const st = stateRef.current;

      const fill = (
        path: Path2D,
        x: number,
        top: number,
        bottom: number,
        bw: number,
        threshold: (fracFromBottom: number) => number,
      ) => {
        if (bottom <= top || bw <= 0) return;
        const col0 = Math.floor(x / cell);
        const col1 = Math.floor((x + bw - 1) / cell);
        const row0 = Math.floor(top / cell);
        const row1 = Math.floor((bottom - 1) / cell);
        for (let row = row0; row <= row1; row++) {
          const cy0 = Math.max(top, row * cell);
          const cy1 = Math.min(bottom, (row + 1) * cell);
          if (cy1 <= cy0) continue;
          const t = threshold(
            Math.min(
              1,
              Math.max(
                0,
                (bottom - (cy0 + cy1) / 2) / Math.max(1, bottom - top),
              ),
            ),
          );
          for (let col = col0; col <= col1; col++) {
            if (t <= DITHER[(row % 4) * 4 + (col % 4)]) continue;
            const cx0 = Math.max(x, col * cell);
            const cx1 = Math.min(x + bw, (col + 1) * cell);
            if (cx1 > cx0) path.rect(cx0, cy0, cx1 - cx0, cy1 - cy0);
          }
        }
      };

      const floorPath = new Path2D();
      const levelPath = new Path2D();
      const trailPath = new Path2D();
      const peakPath = new Path2D();
      const faintPath = new Path2D();

      for (let i = 0; i < count; i++) {
        const x = Math.round(i * pitch);
        const bw = Math.max(1, Math.round(i * pitch + barW) - x);
        fill(floorPath, x, floorTop, h, bw, () => 0.6);

        const levelPx = Math.round((st.level[i] ?? 0) * usable);
        const trailPx = Math.round((st.trail[i] ?? 0) * usable);
        const peakPx = Math.round((st.peak[i] ?? 0) * usable);
        const levelTop = base - levelPx;

        fill(levelPath, x, levelTop, base, bw, (t) => 0.5 + 0.5 * t ** 1.5);
        if (trailPx > levelPx)
          fill(trailPath, x, base - trailPx, levelTop, bw, () => 0.44);

        const peakTop = base - peakPx;
        const capEnd = Math.min(base, peakTop + capH);
        fill(peakPath, x, peakTop, capEnd, bw, () => 1);
        const faintEnd = Math.min(levelTop, base - trailPx);
        if (capEnd < faintEnd)
          fill(faintPath, x, capEnd, faintEnd, bw, () => 0.28);
      }

      ctx.fillStyle = floorColor;
      ctx.fill(floorPath);
      ctx.fillStyle = levelColor;
      ctx.fill(levelPath);
      ctx.fillStyle = trailFill;
      ctx.fill(trailPath);
      ctx.fillStyle = peakFill;
      ctx.fill(faintPath);
      ctx.fill(peakPath);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - (last || now)) / 1000));
      last = now;
      const { values: vals } = propsRef.current;
      const count = Math.max(1, vals.length);
      const st = stateRef.current;
      if (st.level.length !== count) {
        const grow = (old: Float32Array) => {
          const next = new Float32Array(count);
          next.set(old.subarray(0, Math.min(old.length, count)));
          return next;
        };
        st.level = grow(st.level);
        st.trail = grow(st.trail);
        st.peak = grow(st.peak);
        st.hold = grow(st.hold);
      }
      let settled = true;
      for (let i = 0; i < count; i++) {
        const target = Math.min(1, Math.max(0, vals[i] ?? 0));
        st.level[i] +=
          (target - st.level[i]) *
          Math.min(1, dt * (target > st.level[i] ? 30 : 16));
        st.trail[i] = Math.max(st.level[i], st.trail[i] - 0.25 * dt);
        if (st.level[i] >= st.peak[i]) {
          st.peak[i] = st.level[i];
          st.hold[i] = 1;
        } else if (st.hold[i] > 0) {
          st.hold[i] -= dt;
        } else {
          st.peak[i] = Math.max(st.trail[i], st.peak[i] - 0.2 * dt);
        }
        if (
          Math.abs(st.level[i] - target) > 0.001 ||
          Math.abs(st.trail[i] - target) > 0.001 ||
          Math.abs(st.peak[i] - target) > 0.001
        )
          settled = false;
      }
      draw();
      if (settled) {
        running = false;
        for (let i = 0; i < count; i++) {
          st.level[i] = st.trail[i] = st.peak[i] = vals[i] ?? 0;
          st.hold[i] = 0;
        }
        draw();
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      const { values: vals } = propsRef.current;
      const st = stateRef.current;
      if (reduced) {
        const count = Math.max(1, vals.length);
        const fit = (old: Float32Array) => {
          const next = new Float32Array(count);
          next.set(old.subarray(0, Math.min(old.length, count)));
          return next;
        };
        st.level = fit(st.level);
        st.trail = fit(st.trail);
        st.peak = fit(st.peak);
        st.hold = fit(st.hold);
        for (let i = 0; i < count; i++)
          st.level[i] = st.trail[i] = st.peak[i] = vals[i] ?? 0;
        draw();
        return;
      }
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    restartRef.current = start;

    const ro = new ResizeObserver(() => {
      cacheKey = '';
      draw();
    });
    ro.observe(canvas);
    const mo = new MutationObserver(() => {
      cacheKey = '';
      draw();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) start();
      else {
        cancelAnimationFrame(raf);
        running = false;
      }
    });
    io.observe(canvas);
    start();

    return () => {
      restartRef.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 block h-full w-full"
    />
  );
}

type UsageBarProps = {
  label: string;
  value: number;
  max: number;
  format: (v: number) => string;
  color: string;
};

/** Month-to-date meter: dithered thick line with a tapered tip, warn at 75% / danger at 90%. */
function UsageBar({ label, value, max, format, color }: UsageBarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const target = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  const currentRef = useRef(0);
  const targetRef = useRef(target);
  targetRef.current = target;
  const restartRef = useRef<(() => void) | null>(null);
  const reduced = useReducedMotion() ?? false;

  useEffect(() => {
    restartRef.current?.();
  }, [target]);
  const pct = Math.round(100 * target);
  const tone = target >= 0.9 ? '#ef4444' : target >= 0.75 ? '#f5b400' : color;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let last = 0;
    let ink: [number, number, number, number] | null = null;

    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth;
      const cw = Math.max(1, Math.round(w * dpr));
      const ch = Math.round(30 * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, 30);

      ink ??= resolveRGBA('var(--foreground)');
      // track + ticks + warn/danger marks
      ctx.fillStyle = rgba(ink, 0.12);
      ctx.fillRect(0, 14.5, w, 1);
      ctx.fillStyle = rgba(ink, 0.2);
      for (const t of [0.25, 0.5, 0.75])
        ctx.fillRect(Math.round(t * (w - 1)), 12, 1, 6);
      ctx.fillStyle = 'rgba(245,180,0,0.6)';
      ctx.fillRect(Math.round(0.75 * (w - 1)) - 1, 2, 2, 4);
      ctx.fillStyle = 'rgba(239,68,68,0.6)';
      ctx.fillRect(Math.round(0.9 * (w - 1)) - 1, 2, 2, 4);

      const ratio =
        targetRef.current >= 0.75
          ? targetRef.current >= 0.9
            ? '#ef4444'
            : '#f5b400'
          : color;
      const p = currentRef.current * w;
      if (p < 0.5) return;
      const thickness = 6;
      const v = Math.max(10, 2.2 * thickness);
      const cell = 2;
      ctx.fillStyle = ratio;
      for (let x = 0; x < p; x += cell) {
        const fromTip = p - (x + cell / 2);
        if (fromTip < 0) continue;
        const bulge = Math.exp(-(((fromTip - 0.5 * v) / v) ** 2));
        const taper = Math.sqrt(Math.min(1, fromTip / (0.45 * v)));
        const radius = (thickness / 2) * (1 + 0.35 * bulge) * taper;
        const opacity =
          0.42 +
          0.5 * Math.exp(-fromTip / (0.35 * Math.max(1, w))) +
          0.25 * bulge;
        const col = Math.floor(x / cell);
        for (let y = 0; y < 30; y += cell) {
          const rowDist = Math.abs(y + cell / 2 - 15);
          if (rowDist > radius + 0.5 * cell) continue;
          const row = Math.floor(y / cell);
          if (opacity <= DITHER[(row % 4) * 4 + (col % 4)]) continue;
          ctx.fillRect(x, y, cell, cell);
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - (last || now)) / 1000));
      last = now;
      const goal = targetRef.current;
      currentRef.current += (goal - currentRef.current) * Math.min(1, dt * 6);
      if (Math.abs(goal - currentRef.current) < 0.0005)
        currentRef.current = goal;
      draw();
      if (currentRef.current !== goal) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced) {
        currentRef.current = targetRef.current;
        draw();
        return;
      }
      last = 0;
      raf = requestAnimationFrame(tick);
    };
    restartRef.current = start;
    start();

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    const mo = new MutationObserver(() => {
      ink = null;
      draw();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style'],
    });
    return () => {
      restartRef.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
    };
  }, [reduced]);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <span className="min-w-0 flex-1 truncate font-mono text-[10.5px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
          {label}
        </span>
        {target >= 0.9 ? (
          <span
            className="shrink-0 rounded-md px-1.5 py-px text-[10.5px] font-medium"
            style={{
              color: tone,
              backgroundColor: `color-mix(in oklab, ${tone} 12%, transparent)`,
            }}
          >
            Almost full
          </span>
        ) : target >= 0.75 ? (
          <span
            className="shrink-0 rounded-md px-1.5 py-px text-[10.5px] font-medium"
            style={{
              color: tone,
              backgroundColor: `color-mix(in oklab, ${tone} 12%, transparent)`,
            }}
          >
            Near limit
          </span>
        ) : null}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-[26px] leading-none font-semibold tracking-tight text-foreground tabular-nums">
          {pct}%
        </span>
        <span className="font-mono text-[12px] text-muted-foreground tabular-nums">
          {format(value)} / {format(max)}
        </span>
        <span className="ml-auto font-mono text-[12px] text-muted-foreground tabular-nums">
          {format(Math.max(0, max - value))} left
        </span>
      </div>
      <canvas
        ref={canvasRef}
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(max, Math.max(0, value))}
        aria-valuetext={`${pct}% used`}
        className="block w-full"
        style={{ height: 30 }}
      />
    </div>
  );
}

function Change({ value }: { value: number | null }) {
  if (value === null || !Number.isFinite(value)) return null;
  const up = value >= 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="inline-flex items-center gap-0.5 text-[11px] whitespace-nowrap text-muted-foreground tabular-nums sm:text-xs">
      <Icon className="size-3.5" strokeWidth={2} aria-hidden="true" />
      {up ? '+' : '−'}
      {Math.abs(100 * value).toFixed(1)}%
    </span>
  );
}

const NOISE_STYLE = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.4 -0.45'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")",
  backgroundSize: '180px 180px',
} as const;

export function UsageChart({
  className,
  title = 'Usage',
  description = 'Across every project on your Pro plan.',
}: {
  className?: string;
  title?: string;
  description?: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const uid = useId();
  const [metricId, setMetricId] = useState(METRICS[0].id);
  const [range, setRange] = useState<number>(30);
  const [hover, setHover] = useState<number | null>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const metric = METRICS.find((m) => m.id === metricId) ?? METRICS[0];
  const series = useMemo(() => metric.daily.slice(-range), [metric, range]);
  const count = Math.max(1, series.length);
  const max = Math.max(0, ...series);
  const axisMax = useMemo(() => niceCeil(1.08 * max), [max]);
  const normalized = useMemo(
    () => series.map((v) => v / axisMax),
    [series, axisMax],
  );
  const activeIndex = hover === null ? null : Math.min(hover, count - 1);

  const dayAt = (i: number) =>
    new Date(END.getTime() - (count - 1 - i) * DAY_MS);
  const dayFmt = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
  const weekdayFmt = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  });
  const monthFmt = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    timeZone: 'UTC',
  });
  const fullFmt = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

  const gap = width
    ? Math.max(2, Math.min(12, Math.round((width / count) * 0.3)))
    : 4;
  const pitch = (width + gap) / count;
  const barW = Math.max(1, pitch - gap);
  const tickStep = count <= 7 ? 1 : count <= 14 ? 3 : 7;
  const tickIndexes = series
    .map((_, i) => i)
    .filter((i) => (count - 1 - i) % tickStep === 0);

  const average = sum(series) / count;
  const busiestIndex = series.indexOf(max);
  const monthToDate = sum(metric.daily.slice(-END.getUTCDate()));

  const pickAt = (clientX: number) => {
    const el = chartRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const slot = (rect.width + gap) / count;
    setHover(
      Math.min(
        count - 1,
        Math.max(0, Math.floor((clientX - rect.left) / slot)),
      ),
    );
  };

  const transition = reduced ? { duration: 0 } : SPRING;
  const tooltipLeft =
    activeIndex !== null && width ? activeIndex * pitch + barW / 2 : 0;
  const tooltipShift =
    activeIndex !== null && width ? (tooltipLeft / width) * 100 : 50;
  const bandLeft =
    activeIndex !== null ? activeIndex * pitch - Math.min(gap / 2, 6) : 0;

  return (
    <section
      className={cx(
        'relative isolate overflow-hidden rounded-2xl bg-background ring-1 ring-foreground/[0.08] [--usage-floor:color-mix(in_oklab,var(--foreground)_12%,transparent)] dark:[--usage-floor:color-mix(in_oklab,var(--foreground)_34%,transparent)]',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06] dark:opacity-[0.14] dark:invert"
        style={NOISE_STYLE}
      />

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 pt-4 sm:px-5 sm:pt-5 md:px-7 md:pt-6">
        <div className="min-w-0">
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        </div>
        <div
          aria-label="Date range"
          className="inline-flex items-center rounded-[10px] bg-muted p-[3px] ring-1 ring-foreground/[0.06] ring-inset"
          role="radiogroup"
        >
          {RANGES.map((r) => {
            const selected = r === range;
            return (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`Last ${r} days`}
                onClick={() => setRange(r)}
                className={cx(
                  'relative inline-flex h-7 min-w-10 items-center justify-center rounded-[7px] px-2.5 font-mono text-[11.5px] font-medium tracking-wide tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none',
                  selected
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {selected && (
                  <motion.span
                    layoutId={`usage-range-${uid}`}
                    transition={transition}
                    className="absolute inset-0 rounded-[7px] bg-background ring-1 ring-foreground/[0.1] dark:bg-foreground/[0.12] dark:ring-foreground/[0.08]"
                  />
                )}
                <span className="relative">{r}D</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        aria-label="Metric"
        className="mt-4 grid border-y border-foreground/[0.07] sm:mt-5"
        style={{
          gridTemplateColumns: `repeat(${METRICS.length}, minmax(0, 1fr))`,
        }}
        role="tablist"
      >
        {METRICS.map((m, idx) => {
          const selected = m.id === metric.id;
          const total = sum(m.daily.slice(-range));
          const prev =
            m.daily.length >= 2 * range
              ? sum(m.daily.slice(-2 * range, -range))
              : null;
          const change = prev ? (total - prev) / prev : null;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setMetricId(m.id)}
              className={cx(
                'relative flex min-w-0 flex-col items-start gap-1 px-3 py-3 text-left transition-colors focus-visible:bg-foreground/[0.03] focus-visible:outline-none sm:px-5 sm:py-4 md:px-7',
                idx > 0 && 'border-l border-foreground/[0.07]',
                selected
                  ? 'bg-foreground/[0.02]'
                  : 'hover:bg-foreground/[0.02]',
              )}
            >
              <span className="flex w-full min-w-0 items-center gap-1.5 text-xs text-muted-foreground sm:gap-2 sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: m.color }}
                />
                <span className="truncate">{m.label}</span>
              </span>
              <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span
                  className={cx(
                    'text-base font-semibold tracking-tight whitespace-nowrap tabular-nums transition-colors sm:text-xl md:text-2xl',
                    selected ? 'text-foreground' : 'text-foreground/60',
                  )}
                >
                  {m.format(total)}
                </span>
                <Change value={change} />
              </span>
              {selected && (
                <motion.span
                  layoutId={`usage-metric-${uid}`}
                  transition={transition}
                  className="absolute inset-x-0 -bottom-px h-0.5"
                  style={{ backgroundColor: m.color }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="px-4 pt-3 pb-4 sm:px-5 sm:pt-4 sm:pb-5 md:px-7 md:pb-6">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 sm:gap-x-3">
          <div />
          <div className="relative h-12">
            <AnimatePresence>
              {activeIndex !== null && width > 0 && (
                <motion.div
                  key="tip"
                  aria-hidden="true"
                  initial={
                    reduced ? false : { opacity: 0, y: 4, x: tooltipLeft }
                  }
                  animate={{ opacity: 1, y: 0, x: tooltipLeft }}
                  exit={reduced ? undefined : { opacity: 0, y: 4 }}
                  transition={transition}
                  className="pointer-events-none absolute bottom-1.5 left-0"
                >
                  <motion.div
                    initial={false}
                    animate={{ x: `-${tooltipShift}%` }}
                    transition={transition}
                    className="rounded-lg bg-background px-2.5 py-1.5 whitespace-nowrap ring-1 ring-foreground/[0.1] dark:bg-neutral-900"
                  >
                    <div className="text-[11px] text-muted-foreground">
                      {fullFmt.format(dayAt(activeIndex))}
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] font-medium tabular-nums">
                      <span
                        className="size-1.5 rounded-[1.5px]"
                        style={{ backgroundColor: metric.color }}
                      />
                      {metric.format(series[activeIndex])}
                      <span className="font-normal text-muted-foreground">
                        {metric.noun}
                      </span>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div
            aria-hidden="true"
            className="relative h-44 min-w-6 text-right text-[10px] text-muted-foreground tabular-nums sm:h-56 sm:text-[11px] md:h-64"
          >
            {[1, 0.5, 0].map((f) => (
              <span
                key={f}
                className="absolute right-0 translate-y-1/2 leading-none"
                style={{
                  bottom: `calc(3.5% + 3px + ${f} * (100% - 3.5% - 3px))`,
                }}
              >
                {metric.format(axisMax * f)}
              </span>
            ))}
            <span className="invisible block h-0 overflow-hidden">
              {metric.format(axisMax)}
            </span>
          </div>

          <div
            ref={chartRef}
            tabIndex={0}
            role="group"
            aria-roledescription="chart"
            aria-label={`Daily ${metric.label.toLowerCase()}, last ${range} days. Use the arrow keys to read each day.`}
            onPointerMove={(e) => pickAt(e.clientX)}
            onPointerDown={(e) => pickAt(e.clientX)}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setHover(null);
            }}
            onKeyDown={(e) => {
              const current = activeIndex ?? count - 1;
              let next: number | null = null;
              if (e.key === 'ArrowLeft') next = current - 1;
              else if (e.key === 'ArrowRight') next = current + 1;
              else if (e.key === 'Home') next = 0;
              else if (e.key === 'End') next = count - 1;
              else if (e.key === 'Escape') return setHover(null);
              if (next !== null) {
                e.preventDefault();
                setHover(Math.min(count - 1, Math.max(0, next)));
              }
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(':focus-visible'))
                setHover((v) => v ?? count - 1);
            }}
            onBlur={() => setHover(null)}
            className="relative h-44 touch-pan-y rounded-md select-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none sm:h-56 md:h-64"
          >
            {[1, 0.5].map((f) => (
              <div
                key={f}
                aria-hidden="true"
                className="absolute inset-x-0 border-t border-dashed border-foreground/[0.09]"
                style={{
                  bottom: `calc(3.5% + 3px + ${f} * (100% - 3.5% - 3px))`,
                }}
              />
            ))}
            {activeIndex !== null && width > 0 && (
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ x: bandLeft }}
                transition={transition}
                className="absolute inset-y-0 left-0 rounded-md bg-foreground/[0.05]"
                style={{ width: barW + Math.min(gap, 12) }}
              />
            )}
            <AudioBars
              values={normalized}
              gap={gap}
              color={metric.color}
              trailColor={metric.trailColor}
              peakColor={metric.peakColor}
            />
          </div>

          <div />
          <div
            aria-hidden="true"
            className="relative mt-2 h-4 text-[10px] text-muted-foreground tabular-nums sm:text-[11px]"
          >
            {tickIndexes.map((i) => (
              <span
                key={i}
                className={cx(
                  'absolute top-0 -translate-x-1/2 whitespace-nowrap transition-colors',
                  activeIndex === i && 'text-foreground',
                )}
                style={{
                  left: `calc(${(i + 0.5) / count} * (100% + ${gap}px) - ${gap / 2}px)`,
                }}
              >
                {count <= 7
                  ? weekdayFmt.format(dayAt(i))
                  : dayFmt.format(dayAt(i))}
              </span>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="sr-only">
          {activeIndex !== null
            ? `${fullFmt.format(dayAt(activeIndex))}: ${metric.format(series[activeIndex])} ${metric.noun}`
            : ''}
        </div>
        <div className="sr-only">
          <table>
            <caption>
              Daily {metric.label.toLowerCase()}, last {range} days
            </caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">{metric.label}</th>
              </tr>
            </thead>
            <tbody>
              {series.map((v, i) => (
                <tr key={i}>
                  <th scope="row">{fullFmt.format(dayAt(i))}</th>
                  <td>{metric.format(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-2 border-t border-foreground/[0.07] md:grid-cols-[1fr_1fr_1.6fr]">
        <div className="min-w-0 border-r border-foreground/[0.07] px-4 py-3.5 sm:px-5 sm:py-4 md:px-7">
          <div className="text-[13px] text-muted-foreground">Daily average</div>
          <div className="mt-1 text-lg font-semibold tracking-tight tabular-nums">
            {metric.format(average)}
          </div>
        </div>
        <div className="min-w-0 border-foreground/[0.07] px-4 py-3.5 sm:px-5 sm:py-4 md:border-r md:px-7">
          <div className="text-[13px] text-muted-foreground">Busiest day</div>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-lg font-semibold tracking-tight tabular-nums">
              {metric.format(max)}
            </span>
            <span className="text-[13px] whitespace-nowrap text-muted-foreground">
              {fullFmt.format(dayAt(busiestIndex))}
            </span>
          </div>
        </div>
        <div className="col-span-2 min-w-0 border-t border-foreground/[0.07] px-4 py-3.5 sm:px-5 sm:py-4 md:col-span-1 md:border-t-0 md:px-7">
          <UsageBar
            label={`${monthFmt.format(END)} so far`}
            value={monthToDate}
            max={metric.monthlyLimit}
            format={metric.format}
            color={metric.color}
          />
        </div>
      </div>
    </section>
  );
}
