import { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { HERO_FRAME_SETS, HERO_FRAME_TIMES } from './HeroFrames';

const TAB_KEYS = ['deploy', 'run', 'scale'] as const;
const CURSOR_TRAJECTORY = {
    deploy: [
        { t: 12, x: 487, y: 550.1, o: 0.0 },
        { t: 258, x: 487, y: 550.1, o: 0.0 },
        { t: 474, x: 487, y: 550.1, o: 0.0 },
        { t: 677, x: 487, y: 550.1, o: 0.0 },
        { t: 883, x: 487, y: 550.1, o: 0.0 },
        { t: 1088, x: 887.5, y: 647.0, o: 0.478 },
        { t: 1292, x: 656.3, y: 591.1, o: 1.0 },
        { t: 1515, x: 487.3, y: 550.2, o: 1.0 },
        { t: 1724, x: 487, y: 550.1, o: 1.0 },
        { t: 1945, x: 487, y: 550.1, o: 1.0 },
        { t: 2162, x: 487, y: 550.1, o: 1.0 },
        { t: 2371, x: 487, y: 550.1, o: 1.0 },
        { t: 2585, x: 487, y: 550.1, o: 1.0 },
        { t: 2797, x: 487.7, y: 547.2, o: 1.0 },
        { t: 3000, x: 506.9, y: 470.6, o: 1.0 },
        { t: 3210, x: 526.5, y: 391.9, o: 1.0 },
        { t: 3427, x: 527, y: 390, o: 1.0 },
        { t: 3630, x: 527, y: 390, o: 1.0 },
        { t: 3838, x: 527, y: 390, o: 1.0 },
        { t: 4041, x: 544.5, y: 406.1, o: 1.0 },
        { t: 4245, x: 614.3, y: 470.0, o: 1.0 },
        { t: 4458, x: 647, y: 500, o: 1.0 },
        { t: 4779, x: 647, y: 500, o: 1.0 },
        { t: 4983, x: 647, y: 500, o: 1.0 },
        { t: 5187, x: 647, y: 500, o: 1.0 },
        { t: 5396, x: 647.9, y: 500.8, o: 1.0 },
        { t: 5599, x: 674.5, y: 522.8, o: 1.0 },
        { t: 5801, x: 698.3, y: 542.5, o: 1.0 },
        { t: 6006, x: 699, y: 543.1, o: 1.0 },
        { t: 6290, x: 699, y: 543.1, o: 1.0 },
        { t: 6493, x: 699, y: 543.1, o: 0.329 },
        { t: 6697, x: 699, y: 543.1, o: 0.001 },
        { t: 7000, x: 699, y: 543.1, o: 0.0 },
        { t: 7209, x: 699, y: 543.1, o: 0.0 },
        { t: 7412, x: 699, y: 543.1, o: 0.0 },
        { t: 7628, x: 699, y: 543.1, o: 0.0 },
        { t: 7832, x: 699, y: 543.1, o: 0.0 },
        { t: 8036, x: 699, y: 543.1, o: 0.0 },
        { t: 8248, x: 699, y: 543.1, o: 0.0 },
        { t: 8450, x: 699, y: 543.1, o: 0.0 },
        { t: 8652, x: 699, y: 543.1, o: 0.0 },
        { t: 8860, x: 699, y: 543.1, o: 0.0 },
        { t: 9062, x: 699, y: 543.1, o: 0.0 },
        { t: 9265, x: 699, y: 543.1, o: 0.0 },
        { t: 9467, x: 699, y: 543.1, o: 0.0 },
        { t: 9669, x: 699, y: 543.1, o: 0.0 },
        { t: 9874, x: 699, y: 543.1, o: 0.0 },
        { t: 11133, x: 699, y: 543.1, o: 0.0 },
        { t: 11339, x: 699, y: 543.1, o: 0.0 },
        { t: 11542, x: 699, y: 543.1, o: 0.0 },
        { t: 11762, x: 878.5, y: 589.7, o: 0.989 },
        { t: 11968, x: 828.5, y: 565.7, o: 1.0 },
        { t: 12171, x: 821.3, y: 562.3, o: 1.0 },
        { t: 12511, x: 821.3, y: 562.3, o: 0.902 },
        { t: 12713, x: 821.3, y: 562.3, o: 0.009 },
    ],
    run: [
        { t: 243, x: 699, y: 543.1, o: 0.0 },
        { t: 451, x: 699, y: 543.1, o: 0.0 },
        { t: 653, x: 699, y: 543.1, o: 0.0 },
        { t: 854, x: 699, y: 543.1, o: 0.0 },
        { t: 1056, x: 699, y: 543.1, o: 0.0 },
        { t: 1266, x: 699, y: 543.1, o: 0.0 },
        { t: 1468, x: 699, y: 543.1, o: 0.0 },
        { t: 1669, x: 699, y: 543.1, o: 0.0 },
        { t: 1871, x: 699, y: 543.1, o: 0.0 },
        { t: 2073, x: 496.4, y: 292.9, o: 0.497 },
        { t: 2283, x: 433.2, y: 166.8, o: 1.0 },
        { t: 2486, x: 393.4, y: 87.4, o: 1.0 },
        { t: 2687, x: 393.2, y: 87, o: 1.0 },
        { t: 2894, x: 393.2, y: 87, o: 0.942 },
        { t: 3198, x: 393.2, y: 87, o: 0.029 },
        { t: 3401, x: 393.2, y: 87, o: 0.0 },
        { t: 3603, x: 393.2, y: 87, o: 0.0 },
        { t: 3811, x: 393.2, y: 87, o: 0.0 },
        { t: 4015, x: 393.2, y: 87, o: 0.0 },
        { t: 4219, x: 393.2, y: 87, o: 0.0 },
        { t: 4422, x: 393.2, y: 87, o: 0.0 },
        { t: 4628, x: 393.2, y: 87, o: 0.0 },
        { t: 4835, x: 393.2, y: 87, o: 0.0 },
        { t: 5037, x: 393.2, y: 87, o: 0.0 },
        { t: 5238, x: 393.2, y: 87, o: 0.0 },
        { t: 5440, x: 393.2, y: 87, o: 0.0 },
        { t: 5649, x: 393.2, y: 87, o: 0.0 },
        { t: 5853, x: 393.2, y: 87, o: 0.0 },
        { t: 6055, x: 393.2, y: 87, o: 0.0 },
        { t: 6256, x: 393.2, y: 87, o: 0.0 },
        { t: 6466, x: 393.2, y: 87, o: 0.0 },
        { t: 6672, x: 393.2, y: 87, o: 0.0 },
        { t: 6877, x: 393.2, y: 87, o: 0.0 },
    ],
    scale: [
        { t: 127, x: 393.2, y: 87, o: 0.0 },
        { t: 473, x: 393.2, y: 87, o: 0.0 },
        { t: 674, x: 393.2, y: 87, o: 0.0 },
        { t: 878, x: 393.2, y: 87, o: 0.0 },
        { t: 1079, x: 393.2, y: 87, o: 0.0 },
        { t: 1282, x: 393.2, y: 87, o: 0.0 },
        { t: 1494, x: 393.2, y: 87, o: 0.0 },
        { t: 1702, x: 393.2, y: 87, o: 0.0 },
        { t: 1908, x: 393.2, y: 87, o: 0.0 },
        { t: 2110, x: 393.2, y: 87, o: 0.0 },
        { t: 2312, x: 393.2, y: 87, o: 0.0 },
        { t: 2524, x: 393.2, y: 87, o: 0.0 },
        { t: 2730, x: 393.2, y: 87, o: 0.0 },
        { t: 2933, x: 393.2, y: 87, o: 0.0 },
        { t: 3139, x: 393.2, y: 87, o: 0.0 },
        { t: 3342, x: 393.2, y: 87, o: 0.0 },
        { t: 3545, x: 393.2, y: 87, o: 0.0 },
        { t: 3751, x: 393.2, y: 87, o: 0.0 },
        { t: 3957, x: 393.2, y: 87, o: 0.0 },
        { t: 4175, x: 393.2, y: 87, o: 0.0 },
        { t: 4389, x: 393.2, y: 87, o: 0.0 },
        { t: 4591, x: 393.2, y: 87, o: 0.0 },
        { t: 4807, x: 393.2, y: 87, o: 0.0 },
        { t: 5011, x: 393.2, y: 87, o: 0.0 },
        { t: 5215, x: 393.2, y: 87, o: 0.0 },
        { t: 5420, x: 393.2, y: 87, o: 0.0 },
        { t: 5628, x: 393.2, y: 87, o: 0.0 },
        { t: 5835, x: 393.2, y: 87, o: 0.0 },
        { t: 6038, x: 393.2, y: 87, o: 0.0 },
        { t: 6241, x: 393.2, y: 87, o: 0.0 },
        { t: 6443, x: 393.2, y: 87, o: 0.0 },
        { t: 6649, x: 393.2, y: 87, o: 0.0 },
        { t: 6858, x: 393.2, y: 87, o: 0.0 },
        { t: 7061, x: 605.9, y: 397.4, o: 0.301 },
        { t: 7263, x: 884.6, y: 275.2, o: 1.0 },
        { t: 7469, x: 1151.5, y: 158.1, o: 1.0 },
        { t: 7673, x: 1161, y: 154, o: 1.0 },
        { t: 7943, x: 1161, y: 154, o: 1.0 },
        { t: 8150, x: 1161, y: 154, o: 1.0 },
        { t: 8353, x: 1161, y: 154, o: 1.0 },
        { t: 8573, x: 1161, y: 154, o: 1.0 },
        { t: 8784, x: 1160.5, y: 163.5, o: 1.0 },
        { t: 9001, x: 1153.7, y: 284.6, o: 1.0 },
        { t: 9206, x: 1150, y: 351.0, o: 1.0 },
        { t: 9427, x: 1150, y: 351, o: 1.0 },
        { t: 9630, x: 1150, y: 351, o: 1.0 },
        { t: 9836, x: 1150, y: 351, o: 1.0 },
        { t: 10051, x: 1150, y: 351, o: 1.0 },
        { t: 10252, x: 1147.5, y: 350.6, o: 1.0 },
        { t: 10459, x: 887.9, y: 307.9, o: 1.0 },
        { t: 10667, x: 663.5, y: 270.9, o: 1.0 },
        { t: 10877, x: 694.1, y: 270, o: 1.0 },
        { t: 11089, x: 768.0, y: 270, o: 1.0 },
        { t: 11292, x: 818.7, y: 270, o: 1.0 },
        { t: 11502, x: 836.3, y: 295.7, o: 1.0 },
        { t: 11704, x: 983.1, y: 509.1, o: 1.0 },
        { t: 11923, x: 1100.6, y: 680, o: 1.0 },
        { t: 12129, x: 1100.6, y: 680, o: 1.0 },
        { t: 12332, x: 1100.6, y: 680, o: 1.0 },
        { t: 12539, x: 1100.6, y: 680, o: 1.0 },
        { t: 12745, x: 1100.6, y: 680, o: 1.0 },
        { t: 12948, x: 1100.6, y: 680, o: 1.0 },
        { t: 13157, x: 1100.6, y: 680, o: 1.0 },
        { t: 13359, x: 1100.6, y: 680, o: 1.0 },
        { t: 13561, x: 1100.6, y: 680, o: 1.0 },
        { t: 13767, x: 1100.6, y: 680, o: 1.0 },
        { t: 13971, x: 1100.6, y: 680, o: 1.0 },
        { t: 14400, x: 1100.6, y: 680, o: 0 },
    ],
} as Record<(typeof TAB_KEYS)[number], Array<{ t: number; x: number; y: number; o: number }>>;
const TAB_DURATIONS = [13050, 7150, 24000];

export function Hero() {
    const rootRef = useRef<HTMLElement>(null);
    const [tab, setTab] = useState(0);
    const [frameIdx, setFrameIdx] = useState(0);
    const hoveredRef = useRef(false);
    const inViewRef = useRef(true);
    const tabRef = useRef(0);
    const frameRef = useRef(0);
    const startedAtRef = useRef(0);
    const firstMountRef = useRef(true);
    const cursorRef = useRef<HTMLDivElement>(null);
    const scaleRef = useRef(1);
    const ActiveFrame = HERO_FRAME_SETS[TAB_KEYS[tab]][frameIdx] ?? HERO_FRAME_SETS[TAB_KEYS[tab]][0];

    useEffect(() => {
        const panel = rootRef.current?.querySelector<HTMLElement>('[data-illustration] > div > div:nth-child(3)');
        if (panel) {
            const fadeIn = (duration: number) => {
                panel.style.transition = 'none';
                panel.style.opacity = '0';
                void panel.offsetWidth;
                panel.style.transition = `opacity ${duration}ms ease-out`;
                panel.style.opacity = '1';
            };
            if (firstMountRef.current) {
                // SSR paints the frame at the correct scale (CSS vars above); do not hide/re-fade it on mount.
                firstMountRef.current = false;
                return;
            }
            fadeIn(150);
        }
    }, [frameIdx]);

    useEffect(() => {
        tabRef.current = tab;
        frameRef.current = 0;
        setFrameIdx(0);
        startedAtRef.current = performance.now() + 3000;
        const root = rootRef.current;
        const prog = root
            ?.querySelectorAll<HTMLElement>('[data-hero-tab]')
            [tab]?.querySelector<HTMLElement>('[data-hero-progress]');
        if (prog) {
            prog.style.transition = 'none';
            prog.style.transform = 'scaleX(0)';
            void prog.offsetWidth;
            prog.style.transition = `transform ${TAB_DURATIONS[tab]}ms linear`;
            prog.style.transform = 'scaleX(1)';
        }
    }, [tab]);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                inViewRef.current = entry.isIntersecting;
            },
            { threshold: 0.2 },
        );
        io.observe(root);
        const timer = window.setInterval(() => {
            if (!inViewRef.current || hoveredRef.current || document.hidden) return;
            const elapsed = performance.now() - startedAtRef.current;
            const current = tabRef.current;
            if (elapsed >= TAB_DURATIONS[current]) {
                setTab((current + 1) % 3);
                return;
            }
            const times = HERO_FRAME_TIMES[TAB_KEYS[current]];
            let idx = 0;
            times.forEach((t, i) => {
                if (t <= elapsed) idx = i;
            });
            if (idx !== frameRef.current) {
                frameRef.current = idx;
                setFrameIdx(idx);
            }
        }, 200);
        let cursorRaf = 0;
        const cursorTick = () => {
            const cursorEl = cursorRef.current;
            if (cursorEl && inViewRef.current && !hoveredRef.current && !document.hidden) {
                const elapsed = Math.max(0, performance.now() - startedAtRef.current);
                const samples = CURSOR_TRAJECTORY[TAB_KEYS[tabRef.current]];
                let sample = samples[samples.length - 1];
                let prev = samples[0];
                for (const sm of samples) {
                    if (sm.t <= elapsed) prev = sm;
                    else {
                        sample = sm;
                        break;
                    }
                }
                const span = Math.max(1, sample.t - prev.t);
                const f = Math.min(1, Math.max(0, (elapsed - prev.t) / span));
                const x = prev.x + (sample.x - prev.x) * f;
                const y = prev.y + (sample.y - prev.y) * f;
                const o = prev.o + (sample.o - prev.o) * f;
                const sc = scaleRef.current;
                cursorEl.style.transform = `translate(${x * sc}px, ${y * sc}px) scale(${sc})`;
                cursorEl.style.opacity = String(o);
            }
            cursorRaf = requestAnimationFrame(cursorTick);
        };
        cursorRaf = requestAnimationFrame(cursorTick);

        return () => {
            io.disconnect();
            window.clearInterval(timer);
            cancelAnimationFrame(cursorRaf);
        };
    }, []);

    // Measure before first paint so the demo stage never renders at scale 1 then jumps.
    useLayoutEffect(() => {
        const stage = rootRef.current?.querySelector<HTMLElement>('[data-illustration] > div');
        if (!stage) return;
        const base = 1214;
        const fit = () => {
            const w = stage.clientWidth;
            if (!w) return;
            scaleRef.current = Math.min(1, w / base);
            stage.style.setProperty('--demo-scale', String(scaleRef.current));
            stage.style.setProperty('--demo-width', `${base}px`);
        };
        fit();
        const ro = new ResizeObserver(fit);
        ro.observe(stage);
        return () => ro.disconnect();
    }, []);

    return (
        <section
            ref={rootRef}
            onMouseEnter={() => {
                hoveredRef.current = true;
            }}
            onMouseLeave={() => {
                hoveredRef.current = false;
            }}
            aria-labelledby="cloud-hero-title"
        >
            <div className="pt-[120px] sm:pt-24 px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-[39px] sm:pb-16 md:pt-[200px] lg:pt-[200px] lg:pb-24">
                <div
                    className="flex motion-preset-blur-up flex-col gap-8 motion-duration-1000 sm:gap-12"
                    style={{ translate: '0% 0%', filter: 'blur(0px) grayscale(0)' } as React.CSSProperties}
                >
                    <h1
                        id="cloud-hero-title"
                        className="text-[28px]/[1.2] font-medium tracking-[-0.03em] text-pretty text-shade-light-12 sm:text-[32px]/[1.2] dark:text-shade-dark-12"
                    >
                        {'The cloud that understands '}
                        <br className="max-sm:hidden" />
                        {'your framework.'}
                    </h1>
                    <p className="-mt-2 max-w-[37.25rem] tracking-[-0.01em] text-pretty text-muted text-[17px]/[1.5] dark:text-shade-dark-11 sm:-mt-4">
                        {
                            'Laravel, Rails, Python, Rust, Node, and Go apps on one fully managed, secure platform, with the databases, workers, and scaling each one needs.'
                        }
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                        <a
                            href="https://cloud.laravel.com/sign-up"
                            className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 bg-shade-light-12 text-shade-light-1 hover:bg-shade-light-11 active:bg-shade-light-12 dark:bg-shade-dark-12 dark:text-shade-dark-1 dark:hover:bg-white dark:active:bg-shade-dark-11 rounded-xs max-sm:h-12 max-sm:w-full"
                        >
                            {'Get started'}
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                className="size-4 shrink-0 transition-transform duration-100 ease-out will-change-transform group-hover:translate-x-0.5 text-shade-light-1 dark:text-shade-dark-1"
                            >
                                <path
                                    d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="square"
                                ></path>
                            </svg>
                        </a>
                        <a
                            className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 border border-shade-light-6 bg-shade-light-1 text-shade-light-12 hover:bg-shade-light-2 focus-visible:bg-shade-light-2 active:bg-shade-light-3 dark:border-shade-dark-4 dark:bg-shade-dark-1 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3 dark:active:bg-shade-dark-4 rounded-xs max-sm:h-12 max-sm:w-full"
                            href="/cloud/contact"
                        >
                            {'Contact sales'}
                        </a>
                    </div>
                </div>
            </div>
            <div className="px-(--laravel-content-padding) lg:px-(--minimal-gutter)">
                <div className="border-t border-rule -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)">
                    <div className="grid grid-cols-3 divide-x border-b border-rule divide-rule">
                        <button
                            type="button"
                            aria-pressed={tab === 0}
                            onClick={() => setTab(0)}
                            className="relative flex items-center gap-3 px-(--laravel-content-padding) py-4 text-left font-mono text-xs/[18px] font-medium select-none hover:bg-slate-light-2 lg:px-8 outline-none focus-visible:bg-slate-light-2 dark:hover:bg-slate-dark-2 dark:focus-visible:bg-slate-dark-2"
                            data-hero-tab="0"
                        >
                            <span className="text-ink">{'01'}</span>
                            <span className="uppercase text-ink">{'Deploy'}</span>
                            <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5">
                                <span className="absolute inset-0 bg-cloud/15" data-hero-progress=""></span>
                                <span
                                    className="relative block size-full origin-left bg-cloud"
                                    style={{ transform: 'scaleX(0)' } as React.CSSProperties}
                                ></span>
                            </span>
                        </button>
                        <button
                            type="button"
                            aria-pressed={tab === 1}
                            onClick={() => setTab(1)}
                            className="relative flex items-center gap-3 px-(--laravel-content-padding) py-4 text-left font-mono text-xs/[18px] font-medium select-none hover:bg-slate-light-2 lg:px-8 outline-none focus-visible:bg-slate-light-2 dark:hover:bg-slate-dark-2 dark:focus-visible:bg-slate-dark-2"
                            data-hero-tab="1"
                        >
                            <span className="text-ink">{'02'}</span>
                            <span className="uppercase text-slate-light-9 dark:text-slate-dark-10">{'Run'}</span>
                        </button>
                        <button
                            type="button"
                            aria-pressed={tab === 2}
                            onClick={() => setTab(2)}
                            className="relative flex items-center gap-3 px-(--laravel-content-padding) py-4 text-left font-mono text-xs/[18px] font-medium select-none hover:bg-slate-light-2 lg:px-8 outline-none focus-visible:bg-slate-light-2 dark:hover:bg-slate-dark-2 dark:focus-visible:bg-slate-dark-2"
                            data-hero-tab="2"
                        >
                            <span className="text-ink">{'03'}</span>
                            <span className="uppercase text-slate-light-9 dark:text-slate-dark-10">{'Scale'}</span>
                        </button>
                    </div>
                    <div
                        data-illustration="true"
                        className="@container relative isolate overflow-hidden [--padding-x:1.5rem] sm:[--padding-x:2rem] p-3 sm:p-6 lg:p-8"
                    >
                        <div
                            inert
                            aria-hidden="true"
                            style={
                                {
                                    aspectRatio: '1152 / 720',
                                    '--demo-width': '1214px',
                                    '--demo-scale': 'calc(100cqw / 1214px)',
                                } as React.CSSProperties
                            }
                            className="pointer-events-none relative w-full overflow-hidden rounded-t-lg sm:rounded-t-2xl"
                        >
                            <div className="absolute inset-0 rounded-t-lg border-x border-t border-slate-light-6 bg-white/70 mask-b-from-80% sm:rounded-t-2xl"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <svg
                                    className="shrink-0 rotate-90 rounded-full shadow-xs size-6 opacity-50"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 22 22"
                                    aria-hidden="true"
                                >
                                    <defs>
                                        <clipPath id="_R_2j5f_-clipTopHalf">
                                            <rect x="0" y="22" width="22">
                                                <animate
                                                    attributeName="height"
                                                    values="0;22;22"
                                                    keyTimes="0;0.5;1"
                                                    dur="2.5s"
                                                    repeatCount="indefinite"
                                                ></animate>
                                                <animate
                                                    attributeName="y"
                                                    values="22;0;-22"
                                                    keyTimes="0;0.5;1"
                                                    dur="2.5s"
                                                    repeatCount="indefinite"
                                                ></animate>
                                            </rect>
                                        </clipPath>
                                    </defs>
                                    <path fill="#fff" d="M11 19a8 8 0 110-16 8 8 0 110 16z"></path>
                                    <circle cx="11" cy="11" r="10" fill="#fff"></circle>
                                    <circle cx="11" cy="11" r="10.5" stroke="#012139" strokeOpacity="0.13"></circle>
                                    <circle
                                        cx="11"
                                        cy="11"
                                        r="7"
                                        fill="#011E32"
                                        fillOpacity="0.24"
                                        transform="rotate(-90 11 11)"
                                        clipPath="url(#_R_2j5f_-clipTopHalf)"
                                    ></circle>
                                    <circle
                                        cx="11"
                                        cy="11"
                                        r="7.5"
                                        stroke="#012139"
                                        strokeOpacity="0.13"
                                        strokeWidth="1.5"
                                        transform="rotate(-90 11 11)"
                                    ></circle>
                                </svg>
                            </div>
                            <>
                                <ActiveFrame />
                                <div
                                    ref={cursorRef}
                                    aria-hidden="true"
                                    className="absolute top-0 left-0 z-50 origin-top-left"
                                    style={{ opacity: 0 }}
                                >
                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        className="drop-shadow-sm"
                                    >
                                        <path
                                            d="M5.5 3.21V20.79c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.14h6.87a.5.5 0 0 0 .35-.86L6.35 2.85a.5.5 0 0 0-.85.36Z"
                                            fill="#0F172A"
                                            stroke="white"
                                            strokeWidth="1.5"
                                        />
                                    </svg>
                                </div>
                            </>
                        </div>
                    </div>
                </div>
            </div>
            <h2 className="sr-only">{'Customers'}</h2>
            <div className="border-t lg:grid lg:grid-cols-[213px_minmax(0,1fr)] border-rule">
                <p className="flex h-24 items-center px-(--laravel-content-padding) text-sm/5 font-medium text-pretty text-shade-light-9 max-lg:border-b lg:h-24 lg:border-r lg:pr-5 lg:pl-8 dark:text-shade-dark-10 border-rule">
                    <span>
                        {"Teams like these don't "}
                        <span className="whitespace-nowrap">{'manage infrastructure.'}</span>
                    </span>
                </p>
                <svg aria-hidden="true" className="absolute size-0">
                    <filter id="logo-wall-slate" colorInterpolationFilters="sRGB">
                        <feColorMatrix type="saturate" values="0"></feColorMatrix>
                        <feComponentTransfer>
                            <feFuncR type="table" tableValues="0.3764705882352941 1"></feFuncR>
                            <feFuncG type="table" tableValues="0.39215686274509803 1"></feFuncG>
                            <feFuncB type="table" tableValues="0.4235294117647059 1"></feFuncB>
                        </feComponentTransfer>
                    </filter>
                </svg>
                <ul
                    role="list"
                    aria-label="Customer logos"
                    className="grid grid-cols-2 sm:grid-cols-4 [&>*]:border-rule"
                >
                    <li className="h-21 lg:h-24 border-r max-sm:border-b">
                        <a
                            href="https://elastic.co/"
                            target="_blank"
                            rel="noopener"
                            aria-label="Elastic"
                            className="group/logo relative flex size-full items-center justify-center px-4 sm:px-6 lg:px-8"
                        >
                            <div
                                aria-hidden="true"
                                className="relative shrink-0"
                                style={{ height: '27px' } as React.CSSProperties}
                            >
                                <div
                                    style={{ filter: 'url(#logo-wall-slate)' } as React.CSSProperties}
                                    className="h-full transition-opacity duration-0 group-hover/logo:opacity-0 group-hover/logo:delay-200"
                                >
                                    <svg
                                        width="117"
                                        height="40"
                                        viewBox="0 0 117 40"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-full w-auto"
                                    >
                                        <g clipPath="url(#clip0_3472_2853)">
                                            <path
                                                fill="currentColor"
                                                d="M15.7826 17.2248L24.5735 21.2299L33.4322 13.4573C33.568 12.8124 33.6189 12.1845 33.6189 11.5056C33.6189 6.04106 29.1725 1.59473 23.708 1.59473C20.4326 1.59473 17.3949 3.20695 15.5451 5.90529L14.0686 13.5591L15.7826 17.2248Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M6.68643 26.5253C6.55067 27.1702 6.49976 27.832 6.49976 28.5109C6.49976 33.9924 10.9631 38.4387 16.4446 38.4387C19.7369 38.4387 22.8086 36.8095 24.6584 34.0942L26.1179 26.4744L24.1663 22.7408L15.3415 18.7188L6.68643 26.5253Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M6.63518 11.3195L12.6598 12.745L13.9835 5.90581C13.1689 5.27789 12.1507 4.93848 11.0985 4.93848C8.48499 4.93848 6.34668 7.05982 6.34668 9.69028C6.34668 10.2503 6.4485 10.8103 6.63518 11.3195Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M6.11005 12.7617C3.42867 13.6442 1.54492 16.2237 1.54492 19.0579C1.54492 21.8241 3.25896 24.2848 5.82155 25.2691L14.273 17.6323L12.7286 14.323L6.11005 12.7617Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M26.186 34.0937C27.0176 34.7216 28.0189 35.078 29.0541 35.078C31.6676 35.078 33.8059 32.9567 33.8059 30.3262C33.8059 29.7492 33.7041 29.1892 33.5174 28.6801L27.5098 27.2715L26.186 34.0937Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M27.4074 25.6936L34.026 27.2379C36.7243 26.3554 38.5911 23.7759 38.5911 20.9248C38.5911 18.1755 36.8771 15.6978 34.3145 14.7305L25.6594 22.3164L27.4074 25.6936Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M56.1395 28.0863L56.9371 28.0014L56.988 29.6306C54.8836 29.9191 53.0847 30.0718 51.5913 30.0718C49.6057 30.0718 48.1971 29.4948 47.3656 28.3408C46.534 27.1868 46.1267 25.3879 46.1267 22.9611C46.1267 18.1075 48.0614 15.6807 51.9137 15.6807C53.7805 15.6807 55.1721 16.2068 56.0885 17.242C57.005 18.2772 57.4632 19.9233 57.4632 22.1465L57.3444 23.7248H48.2141C48.2141 25.2521 48.4856 26.3892 49.0457 27.1189C49.6057 27.8487 50.5561 28.222 51.9307 28.222C53.3223 28.256 54.7139 28.2051 56.1395 28.0863ZM55.3927 22.0956C55.3927 20.3985 55.1212 19.1936 54.5781 18.4978C54.0351 17.802 53.1526 17.4456 51.9307 17.4456C50.7088 17.4456 49.7754 17.819 49.1645 18.5487C48.5535 19.2785 48.2311 20.4664 48.2141 22.0956H55.3927Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M60.3481 29.8177V9.96191H62.4186V29.8177H60.3481Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M75.5031 20.1615V26.9668C75.5031 27.6626 77.2171 27.7984 77.2171 27.7984L77.1153 29.6312C75.6558 29.6312 74.4509 29.75 73.7212 29.0542C72.058 29.7839 70.4119 30.0894 68.7487 30.0894C67.4759 30.0894 66.5086 29.733 65.8467 29.0033C65.1849 28.2905 64.8455 27.2553 64.8455 25.8977C64.8455 24.557 65.1849 23.5557 65.8637 22.9278C66.5425 22.2999 67.6117 21.8926 69.0712 21.7568L73.4157 21.3495V20.1615C73.4157 19.2282 73.212 18.5493 72.8047 18.142C72.3974 17.7347 71.8374 17.5311 71.1416 17.5311H65.694V15.6982H71.0058C72.5671 15.6982 73.7042 16.0546 74.417 16.7844C75.1467 17.4971 75.5031 18.6342 75.5031 20.1615ZM66.9838 25.7958C66.9838 27.4929 67.6796 28.3414 69.0881 28.3414C70.344 28.3414 71.5828 28.1378 72.7878 27.7135L73.4157 27.4929V22.9278L69.3257 23.3181C68.4942 23.386 67.9002 23.6236 67.5268 24.0309C67.1535 24.4382 66.9838 25.0321 66.9838 25.7958Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M83.5981 17.5477C81.5955 17.5477 80.5773 18.2435 80.5773 19.6521C80.5773 20.2969 80.8149 20.7552 81.2731 21.0267C81.7313 21.2982 82.7835 21.5697 84.4297 21.8582C86.0758 22.1467 87.2298 22.5371 87.9087 23.0632C88.5875 23.5723 88.9269 24.5396 88.9269 25.9652C88.9269 27.3907 88.4687 28.4259 87.5523 29.0878C86.6359 29.7496 85.3121 30.089 83.5472 30.089C82.4101 30.089 78.5917 29.6648 78.5917 29.6648L78.7105 27.8659C80.8997 28.0695 82.495 28.2392 83.5641 28.2392C84.6333 28.2392 85.4479 28.0695 86.0079 27.7301C86.568 27.3907 86.8565 26.8137 86.8565 26.0161C86.8565 25.2184 86.6189 24.6754 86.1437 24.3869C85.6685 24.0984 84.6163 23.8269 82.9871 23.5723C81.3579 23.3177 80.2039 22.9444 79.5251 22.4353C78.8463 21.9431 78.5068 21.0097 78.5068 19.669C78.5068 18.3283 78.982 17.3271 79.9324 16.6822C80.8827 16.0373 82.0707 15.7148 83.4793 15.7148C84.5994 15.7148 88.5026 16.0033 88.5026 16.0033V17.8192C86.4492 17.7004 84.7691 17.5477 83.5981 17.5477Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M98.9392 17.7857H94.5438V24.4043C94.5438 25.9826 94.6626 27.0348 94.8832 27.5269C95.1208 28.0191 95.6639 28.2736 96.5294 28.2736L98.9901 28.1039L99.1259 29.818C97.887 30.0216 96.9536 30.1234 96.3087 30.1234C94.8662 30.1234 93.8819 29.767 93.3219 29.0712C92.7619 28.3754 92.4903 27.0348 92.4903 25.0662V17.7857H90.5217V15.9868H92.4903V11.7441H94.5438V15.9699H98.9392V17.7857Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M101.824 12.847V10.4541H103.895V12.8639L101.824 12.847ZM101.824 29.8177V15.9866H103.895V29.8177H101.824Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M112.889 15.6982C113.5 15.6982 114.535 15.817 115.995 16.0377L116.656 16.1225L116.572 17.8026C115.095 17.6329 114.009 17.5481 113.313 17.5481C111.752 17.5481 110.683 17.9214 110.123 18.6681C109.563 19.4148 109.274 20.8064 109.274 22.8259C109.274 24.8455 109.529 26.254 110.055 27.0517C110.581 27.8493 111.667 28.2396 113.33 28.2396L116.589 27.9851L116.673 29.6991C114.959 29.9537 113.67 30.0894 112.821 30.0894C110.666 30.0894 109.172 29.5294 108.358 28.4263C107.543 27.3232 107.119 25.4564 107.119 22.8259C107.119 20.1955 107.56 18.3457 108.443 17.2935C109.342 16.2413 110.819 15.6982 112.889 15.6982Z"
                                            ></path>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_3472_2853">
                                                <rect width="116.674" height="40" fill="currentColor"></rect>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover/logo:opacity-100">
                                    <svg
                                        width="117"
                                        height="40"
                                        viewBox="0 0 117 40"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-full w-auto"
                                    >
                                        <g clipPath="url(#clip0_3472_2853)">
                                            <path
                                                fill="currentColor"
                                                d="M15.7826 17.2248L24.5735 21.2299L33.4322 13.4573C33.568 12.8124 33.6189 12.1845 33.6189 11.5056C33.6189 6.04106 29.1725 1.59473 23.708 1.59473C20.4326 1.59473 17.3949 3.20695 15.5451 5.90529L14.0686 13.5591L15.7826 17.2248Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M6.68643 26.5253C6.55067 27.1702 6.49976 27.832 6.49976 28.5109C6.49976 33.9924 10.9631 38.4387 16.4446 38.4387C19.7369 38.4387 22.8086 36.8095 24.6584 34.0942L26.1179 26.4744L24.1663 22.7408L15.3415 18.7188L6.68643 26.5253Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M6.63518 11.3195L12.6598 12.745L13.9835 5.90581C13.1689 5.27789 12.1507 4.93848 11.0985 4.93848C8.48499 4.93848 6.34668 7.05982 6.34668 9.69028C6.34668 10.2503 6.4485 10.8103 6.63518 11.3195Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M6.11005 12.7617C3.42867 13.6442 1.54492 16.2237 1.54492 19.0579C1.54492 21.8241 3.25896 24.2848 5.82155 25.2691L14.273 17.6323L12.7286 14.323L6.11005 12.7617Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M26.186 34.0937C27.0176 34.7216 28.0189 35.078 29.0541 35.078C31.6676 35.078 33.8059 32.9567 33.8059 30.3262C33.8059 29.7492 33.7041 29.1892 33.5174 28.6801L27.5098 27.2715L26.186 34.0937Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M27.4074 25.6936L34.026 27.2379C36.7243 26.3554 38.5911 23.7759 38.5911 20.9248C38.5911 18.1755 36.8771 15.6978 34.3145 14.7305L25.6594 22.3164L27.4074 25.6936Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M56.1395 28.0863L56.9371 28.0014L56.988 29.6306C54.8836 29.9191 53.0847 30.0718 51.5913 30.0718C49.6057 30.0718 48.1971 29.4948 47.3656 28.3408C46.534 27.1868 46.1267 25.3879 46.1267 22.9611C46.1267 18.1075 48.0614 15.6807 51.9137 15.6807C53.7805 15.6807 55.1721 16.2068 56.0885 17.242C57.005 18.2772 57.4632 19.9233 57.4632 22.1465L57.3444 23.7248H48.2141C48.2141 25.2521 48.4856 26.3892 49.0457 27.1189C49.6057 27.8487 50.5561 28.222 51.9307 28.222C53.3223 28.256 54.7139 28.2051 56.1395 28.0863ZM55.3927 22.0956C55.3927 20.3985 55.1212 19.1936 54.5781 18.4978C54.0351 17.802 53.1526 17.4456 51.9307 17.4456C50.7088 17.4456 49.7754 17.819 49.1645 18.5487C48.5535 19.2785 48.2311 20.4664 48.2141 22.0956H55.3927Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M60.3481 29.8177V9.96191H62.4186V29.8177H60.3481Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M75.5031 20.1615V26.9668C75.5031 27.6626 77.2171 27.7984 77.2171 27.7984L77.1153 29.6312C75.6558 29.6312 74.4509 29.75 73.7212 29.0542C72.058 29.7839 70.4119 30.0894 68.7487 30.0894C67.4759 30.0894 66.5086 29.733 65.8467 29.0033C65.1849 28.2905 64.8455 27.2553 64.8455 25.8977C64.8455 24.557 65.1849 23.5557 65.8637 22.9278C66.5425 22.2999 67.6117 21.8926 69.0712 21.7568L73.4157 21.3495V20.1615C73.4157 19.2282 73.212 18.5493 72.8047 18.142C72.3974 17.7347 71.8374 17.5311 71.1416 17.5311H65.694V15.6982H71.0058C72.5671 15.6982 73.7042 16.0546 74.417 16.7844C75.1467 17.4971 75.5031 18.6342 75.5031 20.1615ZM66.9838 25.7958C66.9838 27.4929 67.6796 28.3414 69.0881 28.3414C70.344 28.3414 71.5828 28.1378 72.7878 27.7135L73.4157 27.4929V22.9278L69.3257 23.3181C68.4942 23.386 67.9002 23.6236 67.5268 24.0309C67.1535 24.4382 66.9838 25.0321 66.9838 25.7958Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M83.5981 17.5477C81.5955 17.5477 80.5773 18.2435 80.5773 19.6521C80.5773 20.2969 80.8149 20.7552 81.2731 21.0267C81.7313 21.2982 82.7835 21.5697 84.4297 21.8582C86.0758 22.1467 87.2298 22.5371 87.9087 23.0632C88.5875 23.5723 88.9269 24.5396 88.9269 25.9652C88.9269 27.3907 88.4687 28.4259 87.5523 29.0878C86.6359 29.7496 85.3121 30.089 83.5472 30.089C82.4101 30.089 78.5917 29.6648 78.5917 29.6648L78.7105 27.8659C80.8997 28.0695 82.495 28.2392 83.5641 28.2392C84.6333 28.2392 85.4479 28.0695 86.0079 27.7301C86.568 27.3907 86.8565 26.8137 86.8565 26.0161C86.8565 25.2184 86.6189 24.6754 86.1437 24.3869C85.6685 24.0984 84.6163 23.8269 82.9871 23.5723C81.3579 23.3177 80.2039 22.9444 79.5251 22.4353C78.8463 21.9431 78.5068 21.0097 78.5068 19.669C78.5068 18.3283 78.982 17.3271 79.9324 16.6822C80.8827 16.0373 82.0707 15.7148 83.4793 15.7148C84.5994 15.7148 88.5026 16.0033 88.5026 16.0033V17.8192C86.4492 17.7004 84.7691 17.5477 83.5981 17.5477Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M98.9392 17.7857H94.5438V24.4043C94.5438 25.9826 94.6626 27.0348 94.8832 27.5269C95.1208 28.0191 95.6639 28.2736 96.5294 28.2736L98.9901 28.1039L99.1259 29.818C97.887 30.0216 96.9536 30.1234 96.3087 30.1234C94.8662 30.1234 93.8819 29.767 93.3219 29.0712C92.7619 28.3754 92.4903 27.0348 92.4903 25.0662V17.7857H90.5217V15.9868H92.4903V11.7441H94.5438V15.9699H98.9392V17.7857Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M101.824 12.847V10.4541H103.895V12.8639L101.824 12.847ZM101.824 29.8177V15.9866H103.895V29.8177H101.824Z"
                                            ></path>
                                            <path
                                                fill="currentColor"
                                                d="M112.889 15.6982C113.5 15.6982 114.535 15.817 115.995 16.0377L116.656 16.1225L116.572 17.8026C115.095 17.6329 114.009 17.5481 113.313 17.5481C111.752 17.5481 110.683 17.9214 110.123 18.6681C109.563 19.4148 109.274 20.8064 109.274 22.8259C109.274 24.8455 109.529 26.254 110.055 27.0517C110.581 27.8493 111.667 28.2396 113.33 28.2396L116.589 27.9851L116.673 29.6991C114.959 29.9537 113.67 30.0894 112.821 30.0894C110.666 30.0894 109.172 29.5294 108.358 28.4263C107.543 27.3232 107.119 25.4564 107.119 22.8259C107.119 20.1955 107.56 18.3457 108.443 17.2935C109.342 16.2413 110.819 15.6982 112.889 15.6982Z"
                                            ></path>
                                        </g>
                                        <defs>
                                            <clipPath id="clip0_3472_2853">
                                                <rect width="116.674" height="40" fill="currentColor"></rect>
                                            </clipPath>
                                        </defs>
                                    </svg>
                                </div>
                            </div>
                        </a>
                    </li>
                    <li className="h-21 lg:h-24 border-r max-sm:border-r-0 max-sm:border-b">
                        <a
                            href="https://statamic.com/"
                            target="_blank"
                            rel="noopener"
                            aria-label="Statamic"
                            className="group/logo relative flex size-full items-center justify-center px-4 sm:px-6 lg:px-8"
                        >
                            <div
                                aria-hidden="true"
                                className="relative shrink-0"
                                style={{ height: '20px' } as React.CSSProperties}
                            >
                                <div
                                    style={{ filter: 'url(#logo-wall-slate)' } as React.CSSProperties}
                                    className="h-full transition-opacity duration-0 group-hover/logo:opacity-0 group-hover/logo:delay-200"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="142"
                                        height="25"
                                        fill="none"
                                        viewBox="0 0 142 25"
                                        className="h-full w-auto"
                                    >
                                        <path
                                            fill="#000"
                                            d="M25.97 24.743c2.222-.134 3.183-1.158 3.4-3.468.168-1.8.23-2.701.314-4.504.1-2.15 1.22-3.388 2.3-3.963.326-.18.323-.593 0-.793-1.127-.658-2.22-2.058-2.305-3.907a79 79 0 0 0-.311-4.423C29.132 1.193 28.317.4 26.093.264a189 189 0 0 0-19.958 0c-2.221.136-3.039.93-3.274 3.421a79 79 0 0 0-.312 4.423c-.088 1.85-1.178 3.249-2.305 3.907a.46.46 0 0 0-.178.166.44.44 0 0 0 .178.627c1.083.558 2.201 1.794 2.3 3.963.083 1.8.146 2.7.314 4.503.217 2.311 1.178 3.335 3.4 3.469a189 189 0 0 0 19.713 0m-9.909-3.997c-2.025.11-4.55-.85-5.993-2.228a1.18 1.18 0 0 1-.406-.878c-.007-.248.053-.517.24-.723l.503-.638c.255-.31.532-.453.855-.45.365.002.711.15 1.08.383 1.17.739 2.456 1.164 3.998 1.164 1.178 0 2.259-.647 2.132-1.471-.504-3.27-8.861-1.386-8.737-6.859.067-2.88 3.035-4.9 5.947-4.83 2.256.056 4.035.692 5.33 1.503.323.212.547.633.557 1.05.006.25-.053.477-.199.685l-.376.558c-.273.371-.594.557-1.003.555-.28 0-.582-.108-.905-.255-.97-.486-1.977-.742-3.198-.742-1.264 0-2.113.789-2.023 1.366.503 3.24 8.625 1.337 8.738 6.734.07 3.332-3.598 5.042-6.545 5.078zm24.052-4.6c.203-.257.427-.355.693-.355s.591.118.857.315c.917.594 1.956.93 3.2.93.959 0 1.714-.377 1.714-1.187 0-2.036-6.993-.93-6.993-5.475 0-2.452 2.079-3.836 4.75-3.836 1.897 0 3.282.515 4.321 1.187.266.159.428.495.428.83 0 .198-.042.377-.164.574l-.326.454c-.224.316-.49.455-.794.455-.224 0-.47-.098-.735-.197a5.7 5.7 0 0 0-2.547-.593c-.956 0-1.61.515-1.61 1.088 0 2.076 6.993.95 6.993 5.376 0 2.47-2.078 4.013-5.24 4.013-2.018 0-3.487-.594-4.83-1.72a.95.95 0 0 1-.327-.712c0-.197.042-.414.204-.593l.408-.553zm20.018 1.306a.8.8 0 0 1 .143.475c0 .356-.164.732-.49.889-.979.573-1.956.83-3.242.83-2.915 0-4.016-1.838-4.016-5.06v-10.2c0-.573.49-1.048 1.08-1.048h1.162c.591 0 1.081.475 1.081 1.048v2.452h3.12c.591 0 1.08.475 1.08 1.048v.95c0 .573-.489 1.048-1.08 1.048h-3.12v4.586c0 1.363.469 2.272 1.55 2.272.346 0 .65-.04.916-.139a1.9 1.9 0 0 1 .652-.138c.367 0 .651.159.896.573l.265.414zm2.018-1.74c0-2.767 2.1-4.07 4.73-4.07 1.14 0 2.284.355 2.914.81v-.376c0-1.839-.612-2.826-2.406-2.826-.98 0-1.61.139-2.222.336-.164.04-.346.098-.51.098a1.05 1.05 0 0 1-.98-.593l-.163-.336c-.042-.139-.123-.278-.123-.455 0-.356.266-.732.612-.889 1.123-.494 2.406-.83 3.73-.83 3.833 0 5.157 1.896 5.157 5.217V18.4c0 .574-.49 1.048-1.081 1.048h-.755c-.592 0-1.081-.474-1.081-1.048v-.414c-.693.95-2.079 1.601-3.834 1.601-2.304-.02-3.995-1.442-3.995-3.874zm7.646-1.305c-.59-.415-1.325-.614-2.263-.614-1.101 0-2.078.495-2.078 1.561 0 .95.794 1.482 1.854 1.482 1.386 0 2.1-.593 2.508-1.126v-1.306h-.02zm13.822 3.045a.8.8 0 0 1 .143.475c0 .356-.164.732-.49.889-.979.573-1.956.83-3.242.83-2.914 0-4.016-1.838-4.016-5.06v-10.2c0-.573.49-1.048 1.081-1.048h1.162c.59 0 1.08.475 1.08 1.048v2.452h3.12c.591 0 1.081.475 1.081 1.048v.95c0 .573-.49 1.048-1.08 1.048h-3.12v4.586c0 1.363.468 2.272 1.549 2.272.346 0 .651-.04.917-.139a1.9 1.9 0 0 1 .651-.138c.367 0 .651.159.896.573l.266.414zm2.018-1.74c0-2.767 2.1-4.07 4.73-4.07 1.14 0 2.284.355 2.914.81v-.376c0-1.839-.612-2.826-2.406-2.826-.98 0-1.61.139-2.222.336-.164.04-.346.098-.51.098a1.05 1.05 0 0 1-.98-.593l-.163-.336c-.042-.139-.123-.278-.123-.455 0-.356.266-.732.612-.889 1.123-.494 2.407-.83 3.73-.83 3.834 0 5.157 1.896 5.157 5.217V18.4c0 .574-.49 1.048-1.08 1.048h-.756c-.591 0-1.08-.474-1.08-1.048v-.414c-.694.95-2.08 1.601-3.834 1.601-2.284-.02-3.996-1.442-3.996-3.874zm7.644-1.305c-.59-.415-1.325-.614-2.263-.614-1.101 0-2.078.495-2.078 1.561 0 .95.794 1.482 1.854 1.482 1.386 0 2.1-.593 2.508-1.126v-1.306h-.02zm9.827-6.187c.916-.988 2.445-1.601 4.036-1.601 1.977 0 3.303.869 3.772 2.015.916-1.187 2.364-2.015 4.362-2.015 2.365 0 4.138 1.126 4.138 4.586v7.156c0 .573-.489 1.048-1.08 1.048h-1.162c-.591 0-1.081-.474-1.081-1.048v-6.346c0-1.56-.651-2.411-2.221-2.411-1.243 0-2.222.593-2.67 1.442 0 .197.021.631.021.929v6.346c0 .573-.49 1.048-1.081 1.048h-1.162c-.591 0-1.08-.475-1.08-1.048v-6.523c0-1.323-.756-2.174-2.141-2.174-1.162 0-2.12.495-2.711 1.343v7.394c0 .573-.49 1.048-1.081 1.048h-1.162c-.591 0-1.08-.474-1.08-1.048V7.866c0-.573.489-1.048 1.08-1.048h1.162c.591 0 1.081.475 1.081 1.048v.356h.06zm23.791-5.91c0 1.286-.959 2.016-1.896 2.016-1.123 0-2.079-.732-2.079-2.016 0-1.126.959-1.858 2.079-1.858.937 0 1.896.732 1.896 1.858m-1.388 4.526c.591 0 1.081.475 1.081 1.048V18.36c0 .573-.49 1.048-1.081 1.048h-1.162c-.591 0-1.081-.474-1.081-1.048V7.866c0-.573.49-1.048 1.081-1.048h1.162v.02zm13.863 3.202a5.1 5.1 0 0 0-2.284-.495c-1.854 0-3.607 1.364-3.607 3.558s1.773 3.599 3.729 3.599c1.019 0 1.753-.258 2.508-.732a1.35 1.35 0 0 1 .693-.218c.347 0 .651.14.896.415l.49.593c.143.139.203.356.203.573 0 .336-.143.712-.388.89-1.55 1.204-2.914 1.482-4.526 1.482-4.282 0-7.115-2.63-7.115-6.584 0-3.656 2.752-6.583 6.706-6.583 1.732 0 2.997.278 4.261.95.325.158.51.573.51.929 0 .159-.021.315-.122.454l-.428.732c-.224.356-.591.594-.979.594-.164-.04-.367-.058-.549-.16z"
                                        ></path>
                                    </svg>
                                </div>
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover/logo:opacity-100">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="142"
                                        height="25"
                                        fill="none"
                                        viewBox="0 0 142 25"
                                        className="h-full w-auto"
                                    >
                                        <path
                                            fill="#000"
                                            d="M25.97 24.743c2.222-.134 3.183-1.158 3.4-3.468.168-1.8.23-2.701.314-4.504.1-2.15 1.22-3.388 2.3-3.963.326-.18.323-.593 0-.793-1.127-.658-2.22-2.058-2.305-3.907a79 79 0 0 0-.311-4.423C29.132 1.193 28.317.4 26.093.264a189 189 0 0 0-19.958 0c-2.221.136-3.039.93-3.274 3.421a79 79 0 0 0-.312 4.423c-.088 1.85-1.178 3.249-2.305 3.907a.46.46 0 0 0-.178.166.44.44 0 0 0 .178.627c1.083.558 2.201 1.794 2.3 3.963.083 1.8.146 2.7.314 4.503.217 2.311 1.178 3.335 3.4 3.469a189 189 0 0 0 19.713 0m-9.909-3.997c-2.025.11-4.55-.85-5.993-2.228a1.18 1.18 0 0 1-.406-.878c-.007-.248.053-.517.24-.723l.503-.638c.255-.31.532-.453.855-.45.365.002.711.15 1.08.383 1.17.739 2.456 1.164 3.998 1.164 1.178 0 2.259-.647 2.132-1.471-.504-3.27-8.861-1.386-8.737-6.859.067-2.88 3.035-4.9 5.947-4.83 2.256.056 4.035.692 5.33 1.503.323.212.547.633.557 1.05.006.25-.053.477-.199.685l-.376.558c-.273.371-.594.557-1.003.555-.28 0-.582-.108-.905-.255-.97-.486-1.977-.742-3.198-.742-1.264 0-2.113.789-2.023 1.366.503 3.24 8.625 1.337 8.738 6.734.07 3.332-3.598 5.042-6.545 5.078zm24.052-4.6c.203-.257.427-.355.693-.355s.591.118.857.315c.917.594 1.956.93 3.2.93.959 0 1.714-.377 1.714-1.187 0-2.036-6.993-.93-6.993-5.475 0-2.452 2.079-3.836 4.75-3.836 1.897 0 3.282.515 4.321 1.187.266.159.428.495.428.83 0 .198-.042.377-.164.574l-.326.454c-.224.316-.49.455-.794.455-.224 0-.47-.098-.735-.197a5.7 5.7 0 0 0-2.547-.593c-.956 0-1.61.515-1.61 1.088 0 2.076 6.993.95 6.993 5.376 0 2.47-2.078 4.013-5.24 4.013-2.018 0-3.487-.594-4.83-1.72a.95.95 0 0 1-.327-.712c0-.197.042-.414.204-.593l.408-.553zm20.018 1.306a.8.8 0 0 1 .143.475c0 .356-.164.732-.49.889-.979.573-1.956.83-3.242.83-2.915 0-4.016-1.838-4.016-5.06v-10.2c0-.573.49-1.048 1.08-1.048h1.162c.591 0 1.081.475 1.081 1.048v2.452h3.12c.591 0 1.08.475 1.08 1.048v.95c0 .573-.489 1.048-1.08 1.048h-3.12v4.586c0 1.363.469 2.272 1.55 2.272.346 0 .65-.04.916-.139a1.9 1.9 0 0 1 .652-.138c.367 0 .651.159.896.573l.265.414zm2.018-1.74c0-2.767 2.1-4.07 4.73-4.07 1.14 0 2.284.355 2.914.81v-.376c0-1.839-.612-2.826-2.406-2.826-.98 0-1.61.139-2.222.336-.164.04-.346.098-.51.098a1.05 1.05 0 0 1-.98-.593l-.163-.336c-.042-.139-.123-.278-.123-.455 0-.356.266-.732.612-.889 1.123-.494 2.406-.83 3.73-.83 3.833 0 5.157 1.896 5.157 5.217V18.4c0 .574-.49 1.048-1.081 1.048h-.755c-.592 0-1.081-.474-1.081-1.048v-.414c-.693.95-2.079 1.601-3.834 1.601-2.304-.02-3.995-1.442-3.995-3.874zm7.646-1.305c-.59-.415-1.325-.614-2.263-.614-1.101 0-2.078.495-2.078 1.561 0 .95.794 1.482 1.854 1.482 1.386 0 2.1-.593 2.508-1.126v-1.306h-.02zm13.822 3.045a.8.8 0 0 1 .143.475c0 .356-.164.732-.49.889-.979.573-1.956.83-3.242.83-2.914 0-4.016-1.838-4.016-5.06v-10.2c0-.573.49-1.048 1.081-1.048h1.162c.59 0 1.08.475 1.08 1.048v2.452h3.12c.591 0 1.081.475 1.081 1.048v.95c0 .573-.49 1.048-1.08 1.048h-3.12v4.586c0 1.363.468 2.272 1.549 2.272.346 0 .651-.04.917-.139a1.9 1.9 0 0 1 .651-.138c.367 0 .651.159.896.573l.266.414zm2.018-1.74c0-2.767 2.1-4.07 4.73-4.07 1.14 0 2.284.355 2.914.81v-.376c0-1.839-.612-2.826-2.406-2.826-.98 0-1.61.139-2.222.336-.164.04-.346.098-.51.098a1.05 1.05 0 0 1-.98-.593l-.163-.336c-.042-.139-.123-.278-.123-.455 0-.356.266-.732.612-.889 1.123-.494 2.407-.83 3.73-.83 3.834 0 5.157 1.896 5.157 5.217V18.4c0 .574-.49 1.048-1.08 1.048h-.756c-.591 0-1.08-.474-1.08-1.048v-.414c-.694.95-2.08 1.601-3.834 1.601-2.284-.02-3.996-1.442-3.996-3.874zm7.644-1.305c-.59-.415-1.325-.614-2.263-.614-1.101 0-2.078.495-2.078 1.561 0 .95.794 1.482 1.854 1.482 1.386 0 2.1-.593 2.508-1.126v-1.306h-.02zm9.827-6.187c.916-.988 2.445-1.601 4.036-1.601 1.977 0 3.303.869 3.772 2.015.916-1.187 2.364-2.015 4.362-2.015 2.365 0 4.138 1.126 4.138 4.586v7.156c0 .573-.489 1.048-1.08 1.048h-1.162c-.591 0-1.081-.474-1.081-1.048v-6.346c0-1.56-.651-2.411-2.221-2.411-1.243 0-2.222.593-2.67 1.442 0 .197.021.631.021.929v6.346c0 .573-.49 1.048-1.081 1.048h-1.162c-.591 0-1.08-.475-1.08-1.048v-6.523c0-1.323-.756-2.174-2.141-2.174-1.162 0-2.12.495-2.711 1.343v7.394c0 .573-.49 1.048-1.081 1.048h-1.162c-.591 0-1.08-.474-1.08-1.048V7.866c0-.573.489-1.048 1.08-1.048h1.162c.591 0 1.081.475 1.081 1.048v.356h.06zm23.791-5.91c0 1.286-.959 2.016-1.896 2.016-1.123 0-2.079-.732-2.079-2.016 0-1.126.959-1.858 2.079-1.858.937 0 1.896.732 1.896 1.858m-1.388 4.526c.591 0 1.081.475 1.081 1.048V18.36c0 .573-.49 1.048-1.081 1.048h-1.162c-.591 0-1.081-.474-1.081-1.048V7.866c0-.573.49-1.048 1.081-1.048h1.162v.02zm13.863 3.202a5.1 5.1 0 0 0-2.284-.495c-1.854 0-3.607 1.364-3.607 3.558s1.773 3.599 3.729 3.599c1.019 0 1.753-.258 2.508-.732a1.35 1.35 0 0 1 .693-.218c.347 0 .651.14.896.415l.49.593c.143.139.203.356.203.573 0 .336-.143.712-.388.89-1.55 1.204-2.914 1.482-4.526 1.482-4.282 0-7.115-2.63-7.115-6.584 0-3.656 2.752-6.583 6.706-6.583 1.732 0 2.997.278 4.261.95.325.158.51.573.51.929 0 .159-.021.315-.122.454l-.428.732c-.224.356-.591.594-.979.594-.164-.04-.367-.058-.549-.16z"
                                        ></path>
                                    </svg>
                                </div>
                            </div>
                        </a>
                    </li>
                    <li className="h-21 lg:h-24 border-r">
                        <a
                            href="https://harvard.edu/"
                            target="_blank"
                            rel="noopener"
                            aria-label="Harvard"
                            className="group/logo relative flex size-full items-center justify-center px-4 sm:px-6 lg:px-8"
                        >
                            <div
                                aria-hidden="true"
                                className="relative shrink-0"
                                style={{ height: '25px' } as React.CSSProperties}
                            >
                                <div
                                    style={{ filter: 'url(#logo-wall-slate)' } as React.CSSProperties}
                                    className="h-full transition-opacity duration-0 group-hover/logo:opacity-0 group-hover/logo:delay-200"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="239"
                                        height="66"
                                        fill="none"
                                        viewBox="0 0 239 66"
                                        className="h-full w-auto"
                                    >
                                        <path
                                            fill="#1E1E1E"
                                            d="M97.66 43.8q0-.75-.99-1v-.32c.33 0 1.56.08 1.9.08.24 0 1.47-.08 1.8-.08v.33c-.57.16-.9.5-.9.99v6.16c0 1.98 1.07 3.05 3.29 3.05 1.97 0 3.45-.9 3.45-2.96V43.7q0-.74-.99-.98v-.25c.25 0 1.24.08 1.56.08s1.32-.08 1.57-.08v.33c-.74.16-.99.5-.99.99v6c0 2.71-1.56 4.28-4.93 4.28-3.13 0-4.77-1.4-4.77-3.95zm13.48 9.78c.74-.16 1-.5 1-.99v-8.55c0-.74-.42-1.07-1.08-1.23v-.33h2.39l7.4 8.72v-7.4q0-.75-.99-1v-.32c.25 0 1.23.08 1.56.08s1.32-.08 1.57-.08v.33q-1.09.25-1.07.99v10.27h-.42a4 4 0 0 1-1.64-1.23l-6.66-7.73v7.57c0 .49.25.82.99.98V54c-.25 0-1.24-.08-1.57-.08s-1.31.08-1.56.08zm58.55-2.3h.33c.17.66.5 1.23 1.07 1.56.5.41 1.4.58 2.06.58 1.48 0 2.47-.74 2.47-1.9 0-1.23-1.24-1.8-2.64-2.54-1.06-.58-3.2-1.4-3.2-3.46 0-1.89 1.48-3.12 3.78-3.12 1.56 0 2.22.4 3.29.33v2.3h-.33c-.41-1.4-1.65-1.81-3.04-1.81-1.56 0-2.06.9-2.06 1.73 0 1.23 1.24 1.89 2.63 2.55 1.56.65 3.3 1.56 3.3 3.53 0 1.9-1.49 3.2-4.12 3.2-1.56 0-2.55-.48-3.37-.57zm31.83-2.14-3.04-4.85c-.5-.82-.9-1.32-1.48-1.48v-.33c.4 0 1.56.08 1.8.08.33 0 1.48-.08 1.98-.08v.33q-.6.1-.58.57c0 .25.17.58.33.9.17.26 2.22 3.7 2.22 3.7l2.14-3.7c.25-.4.33-.73.33-.98q0-.38-.5-.4v-.42c.34 0 1.16.08 1.4.08.25 0 1.16-.08 1.48-.08v.33c-.82.33-1.31 1.07-1.8 1.89l-2.72 4.6m.17-.57v3.86c0 .42.32.9.98 1v.32c-.33 0-1.56-.08-1.89-.08s-1.48.08-1.89.08v-.33c.66-.16.99-.57.99-.99v-3.7m-56-6.41h7.07c.25 0 .58 0 .82-.16h.33l-.08 2.3h-.33c-.25-.74-.58-1.32-1.9-1.32h-3.03v4.11h2.38c.33 0 .74 0 .9-.08.5-.08.75-.41.9-.9h.34v2.88h-.33c-.16-.5-.33-.83-.9-.9-.17-.1-.58-.1-.91-.1h-2.38v4.7h3.37c1.48 0 1.89-.58 2.22-1.48h.33l-.33 2.38c-1.07-.08-1.73-.08-2.96-.08h-3.54c-.33 0-1.56.08-1.97.08v-.33c.66-.16.98-.41.98-1.07V43.8q0-.86-.98-1zm-18.1 1.4c0-.58-.32-.9-.98-1.07v-.33c.4 0 1.56.08 1.97.08.33 0 1.56-.08 1.98-.08v.33c-.66.16-1.07.41-1.07 1.07v8.63c0 .58.32.9 1.07 1.07v.33c-.42 0-1.57-.08-1.98-.08-.33 0-1.56.08-1.97.08v-.33c.74-.16 1.07-.41 1.07-1.07zm53.7 0c0-.58-.32-.9-.98-1.07v-.33c.4 0 1.64.08 1.97.08s1.56-.08 1.97-.08v.33c-.65.16-.98.41-.98 1.07v8.63c0 .58.33.9.98 1.07v.33c-.4 0-1.56-.08-1.97-.08-.33 0-1.56.08-1.97.08v-.33c.74-.16.98-.41.98-1.07zm9.87-1.32c-3.86 0-4.52-.08-5.26-.16v2.3h.33c.33-1.07.9-1.32 1.64-1.32h2.47v9.05c0 .58-.33.9-1.07 1.07v.33c.41 0 1.65-.08 1.97-.08s1.57.08 1.98.08v-.33c-.66-.17-1.07-.5-1.07-1.07v-9.05h2.38c.74 0 1.32.25 1.65 1.32h.33v-2.3c-.9.08-1.48.16-5.35.16m-31 9.95c0 .58.33.9 1.07 1.07v.33c-.41 0-1.64-.08-1.97-.08s-1.48.08-1.9.08v-.33c.66-.16 1-.41 1-1.07V43.8q0-.86-1-1v-.32c.42 0 1.57.08 1.9.08.57 0 2.13-.08 2.8-.08 2.7 0 4.19 1.15 4.19 3.04 0 1.48-1.16 2.55-2.88 2.96 0 0 .4.25.82.66.5.58 1.8 2.39 2.3 3.04.5.66 1.24 1.4 1.98 1.4v.25c-.33.08-.9.16-1.32.16-.9 0-1.64-.33-2.38-1.15-.66-.74-1.65-2.3-2.3-3.12a3 3 0 0 0-1.73-1.07c-.17 0-.33-.08-.5-.08zm0-4.6c.33.08.9.08 1.4.08 2.14 0 2.8-1.23 2.8-2.3 0-1.57-1-2.47-2.88-2.47-.41 0-.9.08-1.32.16zm-26.97-4.03c-.25-.58-.66-.99-1.32-1.07v-.33c.41 0 1.81.08 2.14.08.25 0 1.48-.08 1.9-.08v.33c-.34.08-.83.24-.83.66 0 .24.16.65.5 1.31l2.95 6.66 2.8-6.66q.4-.85.41-1.23c0-.33-.33-.58-.82-.66v-.41c.33 0 1.23.08 1.56.08.25 0 1.32-.08 1.73-.08v.33c-.66.16-1.15.57-1.48 1.48l-4.11 9.62h-.9zm10.52-30.35c-.49-1.07-1.23-1.8-2.38-2.05v-.58c.74 0 3.29.08 3.86.08.5 0 2.96-.08 3.79-.08v.58c-.66.16-1.48.49-1.48 1.23 0 .5.33 1.23.9 2.47l5.6 12.66L159 15.18c.4-.99.74-1.81.74-2.39 0-.66-.66-1.15-1.48-1.31v-.58c.74 0 2.38.08 2.96.08.49 0 2.46-.08 3.29-.08v.58c-1.32.33-2.14 1.15-2.88 2.8l-7.73 18.25h-1.73zM68.63 31.8c.99-.25 1.73-.66 1.73-1.81v-16.7c0-1.06-.66-1.56-1.73-1.8v-.66c.5 0 2.8.08 3.37.08.66 0 3.04-.08 3.54-.08v.57c-.99.25-1.73.66-1.73 1.81v7.08h12.5v-7c0-1.14-.66-1.64-1.73-1.8v-.66c.5 0 2.88.08 3.54.08.57 0 2.88-.08 3.45-.08v.57c-.98.25-1.72.66-1.72 1.81v16.7c0 1.07.65 1.56 1.72 1.8v.58c-.5 0-2.88-.08-3.45-.08-.66 0-2.96.08-3.54.08v-.5c.99-.24 1.73-.65 1.73-1.8v-7.9H73.8v7.9c0 1.15.66 1.56 1.73 1.8v.58c-.5 0-2.96-.08-3.54-.08s-2.8.08-3.37.08zm144.07 0c1.32-.25 1.98-.74 1.98-1.9V13.3c0-1.15-.74-1.65-1.97-1.81v-.66c.73 0 3.04.08 3.7.08 1.06 0 3.94-.25 6.25-.25 7.64 0 12.33 4.28 12.33 10.78 0 6.33-4.85 11.02-12.75 11.02-2.3 0-4.93-.17-6-.17-.66 0-2.8.08-3.53.08zm5.43-1.07c.83.16 2.22.25 3.37.25 6.42 0 9.79-3.87 9.79-9.3 0-5.59-3.54-9.53-9.54-9.53-1.23 0-2.8.08-3.62.24zm-92.18-.9c0 1.06.74 1.72 1.97 1.97v.57c-.74 0-3.04-.08-3.78-.08-.58 0-2.88.08-3.62.08v-.57c1.23-.25 1.9-.82 1.9-1.97V13.37c0-.99-.58-1.65-1.9-1.9v-.65c.74 0 2.96.08 3.62.08 1.07 0 4.03-.16 5.26-.16 5.18 0 8.06 2.14 8.06 5.75 0 2.88-2.14 4.77-5.43 5.6 0 0 .74.4 1.48 1.31.9 1.07 3.46 4.69 4.45 5.92.98 1.24 2.3 2.63 3.7 2.63v.5c-.66.16-1.73.24-2.55.24-1.73 0-3.13-.65-4.53-2.3-1.15-1.4-3.2-4.44-4.36-5.92a4.6 4.6 0 0 0-3.28-1.97c-.33-.09-.66-.09-1-.17zm0-8.72a24 24 0 0 0 2.71.16c4.03 0 5.27-2.3 5.27-4.36 0-2.87-1.98-4.68-5.43-4.68-.74 0-1.81.08-2.55.24zm67.93 8.72c0 1.06.74 1.72 1.97 1.97v.57c-.74 0-3.04-.08-3.7-.08-.58 0-2.88.08-3.62.08v-.57c1.23-.25 1.9-.82 1.9-1.97V13.37c0-.99-.59-1.65-1.9-1.9v-.65c.74 0 2.96.08 3.62.08 1.07 0 4.03-.16 5.18-.16 5.18 0 8.06 2.14 8.06 5.75 0 2.88-2.14 4.77-5.43 5.6 0 0 .74.4 1.48 1.31.9 1.07 3.46 4.69 4.44 5.92.99 1.24 2.3 2.63 3.7 2.63v.5c-.66.16-1.73.24-2.55.24-1.72 0-3.12-.65-4.52-2.3-1.15-1.4-3.2-4.44-4.36-5.92a4.6 4.6 0 0 0-3.29-1.97c-.33-.09-.66-.09-.99-.17zm0-8.72a24 24 0 0 0 2.7.16c4.04 0 5.27-2.3 5.27-4.36 0-2.87-1.97-4.68-5.43-4.68-.74 0-1.8.08-2.54.24zM94.7 31.79c1.4-.33 2.14-1.23 2.63-2.39l6.9-16.6c.34-.66.67-2.06.67-2.06h1.97s.33 1.4.66 2.14l7.32 16.6c.49 1.16 1.07 1.98 2.55 2.3v.58c-.83 0-3.21-.08-3.79-.08-.57 0-2.87.08-3.7.08v-.57c1.07-.25 1.4-.82 1.4-1.32 0-.4-.16-.98-.41-1.48l-1.56-3.53h-8.06l-1.4 3.62c-.16.4-.33.98-.33 1.4 0 .57.33 1.06 1.48 1.4v.57c-.74 0-2.63-.09-3.04-.09l-3.13.09zm13.73-8.06-3.45-7.98-3.2 7.98zm54.69 8.06c1.4-.33 2.13-1.23 2.63-2.39l6.9-16.6c.34-.66.66-2.06.66-2.06h1.98s.33 1.4.66 2.14l7.31 16.6c.5 1.16 1.07 1.98 2.55 2.3v.58c-.82 0-3.2-.08-3.78-.08s-2.88.08-3.7.08v-.57c1.07-.25 1.4-.82 1.4-1.32 0-.4-.17-.98-.41-1.48l-1.56-3.53h-8.06l-1.4 3.62a4 4 0 0 0-.33 1.4c0 .57.33 1.06 1.48 1.4v.57c-.74 0-2.63-.09-3.04-.09l-3.13.09v-.66zm13.65-8.06-3.46-7.98-3.2 7.98z"
                                        ></path>
                                        <path
                                            fill="#A51C30"
                                            d="M4.9 4.16H53v18.17c0 8.3-3.12 25.99-23.85 39.15 0 0-22.53-9.38-24.26-39.15z"
                                        ></path>
                                        <path
                                            fill="#000"
                                            d="M20.71 32.83a.5.5 0 0 0-.3.13c-.17.14-.27.34-.27.35-.19.26-.57.32-.93.31-.35 0-.65-.09-.65-.09h-.04c-.5.17-.72.39-.82.57l-.05.24v1.96a.3.3 0 0 1-.13.21l-.25.08c-.18.02-.35-.02-.35-.02a1.7 1.7 0 0 0-1.34.2c-.27.19-.38.4-.38.4-.27.37-.09.89-.09.89l.06.13v.01c.25.66 1.16.66 1.16.66.32.25.9.08.9.08q.25.01.33.16c.03.12.01.24.01.24v.02l.03.3v2.28c0 1.2-.03 2.35-.03 2.35 0 .4-.08.63-.08.63v.02q0 .03-.03.05l-.11.05q-.17.04-.4.04c-.31 0-.62-.04-.62-.04h-.01c-.86.09-1.12.86-1.13.86a.7.7 0 0 0-.01.47q.03.12.1.21c.14.38.55.67.55.67 0 .16 1.57.24 1.57.24q.13.06.2.17l.02.05c.04.14.04.28.04.28l-.02.16v.29a19 19 0 0 0 .1 1.77q0 .08.06.15v.01c.09.5 1.65.33 1.65.33s5.48-.13 6.96-.1q.32 0 .36.02c.16 0 .58-.08.58-.08l.57.4a1 1 0 0 0 .82.2c.42-.07.74-.36.74-.36l.83-.16 6.82-.08c.58.16.82-.09.82-.09l1.07-.08h.12c.26-.06.4-.27.46-.47l.06-.12c.09-.24.09-.48.09-.48v-1.39q.02-.16.06-.27c.15-.26.36-.31.36-.31l.99-.17.5-.24q.26-.09.34-.34l.04-.07q.1-.23.1-.48c0-.32-.1-.61-.1-.61v-.01c-.18-.36-.6-.51-.95-.57-.36-.07-.68-.05-.68-.05-.4.04-.54-.07-.61-.18s-.05-.23-.05-.23l.08-5.1q.05-.3.14-.47l.12-.2c.25.08 1.07-.16 1.07-.16a.8.8 0 0 0 .75-.58l.03-.04c.1-.23.1-.44.1-.44.05-.33-.17-.6-.4-.77a2 2 0 0 0-.45-.29h-1.17q-.05-.01-.09-.07l-.07-.15a2 2 0 0 1-.06-.5c-.01-.34.03-.69.03-.69v-.67c0-.32-.23-.54-.44-.68-.22-.14-.43-.2-.43-.2h-1.48a.4.4 0 0 0-.12-.15l-.24-.11-.31-.07c-.27-.09-.67-.09-.67-.09h-.02l-.01.01c-.52.36-1.42.5-2.18.56-.77.05-1.4 0-1.4 0l-2.58-.16-.02.02-.04.02-.1.03-.3.05-.43.05h-.04l-.01.04c-.07.22-.29.29-.29.29l-.22.08a2 2 0 0 0-.61-.3l-.44-.1v-.01h-.03l-.04-.01h-.56a56 56 0 0 0-3.01.17 5 5 0 0 1-2.15-.3c-.43-.16-.6-.33-.6-.33q-.16-.22-.35-.23m0 .14q.1-.01.25.17v.01s.2.2.65.37c.46.18 1.16.35 2.2.3l1.78-.1 1.78-.07h.02l.02.01.44.11c.23.07.5.18.6.28l.03.03.29-.1s.17-.1.29-.27c-.1.22-.32.3-.32.3l-.24.16c-.25-.24-1.07-.4-1.07-.4a51 51 0 0 0-3.62.15c-2.06.09-2.8-.65-2.8-.65-.4-.58-.82.24-.82.24-.41.58-1.64.25-1.64.25-.46.15-.66.34-.76.5l.04-.1c.07-.14.26-.33.73-.5.03.01.3.09.65.1.37 0 .8-.05 1.04-.37v-.01s.1-.2.24-.32q.11-.1.22-.1m15.45.12c.03 0 .4 0 .62.08h.01s.14.02.29.07q.11.03.2.1l.03.01c-.2-.12-.5-.17-.5-.17-.25-.08-.67-.08-.67-.08-1.07.74-3.61.58-3.61.58l-2.55-.17c-.09.08-.88.17-.9.17l.01-.02.85-.13.05-.03 2.53.16s.64.04 1.42 0a5 5 0 0 0 2.22-.57m1.3.4h1.47l.26.13-.25-.1h-1.48zm1.75.14.1.05.03.03zm.6 2.67.02.05q.06.09.17.1h1.14c.01.01.22.1.42.27a1 1 0 0 1 .33.42 2 2 0 0 0-.59-.51l-.14-.07h-1.15q-.15-.04-.2-.26m-22.13.25c-.2.39-.78.25-.78.25-1.23-.24-1.64.58-1.64.58l-.03.05.08-.18s.1-.2.35-.36c.24-.17.63-.3 1.23-.19 0 0 .2.05.4.03q.16-.02.31-.1zm22.02 8.14c.1.15.31.28.73.24 0 0 .3-.02.64.04s.7.2.85.5l.01.05c-.38-.57-1.5-.5-1.5-.5-.55.06-.7-.17-.73-.33m-22.13.39-.01.03q0 .06-.05.1l-.14.06c-.35.1-1.04 0-1.04 0-.6.06-.9.46-1 .68 0 0 .22-.7 1-.77.02 0 .3.04.61.04q.25 0 .44-.05l.17-.07zM23.3 10l-.03.03c-1.28 1.04-3.15.56-3.15.56h-.01c-1.81 0-2.4.08-2.4.08h-.02l-.02.02c-.19.23-.41.22-.62.17a1 1 0 0 1-.35-.18.3.3 0 0 0-.16-.1l-.24-.06-.3-.02c-1.81.13-2.94.02-3.6-.1a4 4 0 0 1-.7-.2l-.19-.1.01.01-.08-.04-.1-.03-.26-.02-.35-.01h-.04l-.02.04c-.07.14-.3.44-.3.46l-.08.02h-.64c-.33 0-.64-.03-.64-.03-.35 0-.55.11-.67.23-.11.11-.14.24-.14.24l-.08 1.58c.04.49-.01.69-.04.74l-.02.02-.06-.04-.04.06q-.03.06-.22.1-.18.04-.4.04h-.56a.7.7 0 0 0-.5.27q-.19.24-.24.5c-.08.36-.06.7-.06.7q.07.34.33.48.25.14.53.17c.35.04.66-.01.68-.02.44.04.6.18.66.29s.02.2.02.2v.02l.04 2.84.04 2.58a1 1 0 0 1-.12.36.3.3 0 0 1-.18.1l-.26-.02H7.7c-.93 0-1.35.31-1.53.65-.17.33-.1.65-.1.65.04.6.41.88.77.98.35.11.7.07.7.07h-.01c.44 0 .62.12.7.22s.05.2.05.2v.04l.02.1v.24l-.03.67-.07.92v.02c.09.47.36.67.6.72.24.06.42 0 .45 0l6.57.16c.94.68 1.54.7 1.9.52s.44-.5.45-.54l.12.02.43.02.8.01a185 185 0 0 0 4.33-.02l1.02-.01q.41.09.65-.02a.7.7 0 0 0 .35-.29c.15-.23.15-.5.15-.5l.08-1.96c.03-.13.17-.22.32-.28.14-.05.26-.07.27-.07.91.12 1.36-.2 1.56-.56s.15-.75.15-.75c-.04-.6-.4-.9-.73-1.03-.34-.13-.66-.1-.66-.1-.43 0-.63-.16-.73-.3a1 1 0 0 1-.1-.3c.02-.14.04-.5.05-.97a121 121 0 0 0 .03-3.96q.02-.17.12-.4.09-.15.1-.2.77.09 1.17-.07.41-.16.56-.44c.2-.34.1-.7.1-.7q.06-.47-.11-.7a1 1 0 0 0-.44-.32c-.32-.1-.64-.04-.66-.03-.56 0-.76-.16-.82-.3-.07-.13-.02-.27-.02-.27v-.01c.13-.79.09-1.33.01-1.68s-.19-.5-.19-.5v-.02h-.01a1 1 0 0 0-.35-.1l-.48-.02c-.32 0-.61.02-.61.02h-.02l-.02.01q-.08.07-.2 0a1 1 0 0 1-.28-.23c-.18-.18-.32-.4-.32-.4l-.02-.03zm23.27 0-.02.03c-1.29 1.04-3.15.56-3.15.56h-.02c-1.73 0-2.31.08-2.31.08h-.03l-.01.02c-.2.23-.42.22-.62.17a1 1 0 0 1-.35-.17.3.3 0 0 0-.17-.11l-.23-.06-.3-.02h-.01c-1.8.13-2.93.02-3.6-.1a4 4 0 0 1-.7-.2l-.18-.1v.01l-.08-.04-.1-.03-.26-.02-.34-.01h-.04l-.02.04c-.07.14-.3.44-.31.46l-.08.02h-.17a8 8 0 0 1-1.1-.03c-.4 0-.62.11-.74.23a.5.5 0 0 0-.16.24v1.66c.04.45 0 .63-.04.67l-.01.01-.06-.04-.04.06q-.04.06-.22.1l-.4.04h-.56a.8.8 0 0 0-.56.27q-.18.23-.26.5c-.1.36-.07.7-.07.7q.08.34.33.48t.53.17c.35.04.66-.01.68-.02.44.04.6.18.66.29s.03.2.03.2q-.03.1-.03.35l-.01.66a132 132 0 0 0 .03 4.43 1 1 0 0 1-.12.35.3.3 0 0 1-.19.12c-.12.02-.25-.03-.25-.03h-.03c-.92 0-1.34.31-1.52.65-.17.32-.1.65-.1.65.04.6.41.88.77.98.35.11.7.07.7.07h-.01c.4 0 .57.11.66.22s.1.2.1.2v.04l.01.1v.24l-.03.67-.07.92v.02c.09.47.36.67.6.72.23.06.42 0 .45 0l6.57.16c.94.68 1.54.7 1.9.52a1 1 0 0 0 .47-.56q.07-.08.13-.08h.01l-.01.02-.04.08.09.02.43.02.8.01a183 183 0 0 0 4.33-.02h1.03q.42.07.68-.03a.7.7 0 0 0 .34-.3c.14-.23.12-.5.12-.5v.01l.08-1.96c.03-.13.17-.22.32-.28s.27-.07.27-.07c.92.12 1.36-.2 1.56-.57.2-.35.15-.74.15-.74-.04-.6-.4-.9-.73-1.03-.34-.13-.66-.1-.66-.1-.47 0-.67-.16-.76-.3-.09-.15-.07-.29-.07-.29l.08-4.94q.02-.17.12-.4.09-.15.1-.2.77.09 1.17-.07.42-.16.56-.44c.2-.34.1-.7.1-.7q.06-.47-.11-.71a1 1 0 0 0-.44-.3c-.32-.1-.64-.05-.66-.04-.56 0-.75-.16-.82-.3s-.02-.27-.02-.27v-.01c.13-.79.09-1.33.01-1.68s-.18-.51-.18-.51h-.01l-.01-.02a1 1 0 0 0-.35-.1l-.48-.01c-.32 0-.61.02-.61.02h-.02l-.02.01q-.08.07-.2 0a1 1 0 0 1-.28-.23c-.18-.18-.32-.4-.32-.4l-.02-.03z"
                                        ></path>
                                        <path
                                            fill="#000"
                                            d="m29.07 61.72-.16-.08c-.17-.08-22.62-9.79-24.34-39.31V3.83h48.68v18.42c0 7.24-2.3 25.66-24.01 39.3zM5.14 4.4v17.85C6.8 50.2 27.18 60.24 29.07 61.06c21.3-13.57 23.6-31.66 23.6-38.81V4.4z"
                                        ></path>
                                        <path
                                            fill="#fff"
                                            d="M11.8 10.74s-.5 0-.41.33l-.16 12.5s0 .57.9.66c0 0 1.15.08 1.4 0h2.63s.5.49.5-.09c0 0 .32-10.11.16-12.25 0 0 0-.9-.74-.9 0 0-2.96.24-3.2 0zm11.42.02q-.16-.03-.56.14s.08.33-3.62.17c-.08 0-1.48 0-1.56.57l-.09 6.09-.08 4.93-.08 1.73s.25.33.41.08c0 0 1.23-.33 2.06-.16 0 0 2.46.24 3.04-.17 0 0 .41.17.5-.41 0 0 .16-10.94.07-11.1 0 0 .17-1.56.09-1.73 0 0 0-.13-.18-.14m-13.56.3c-.16 0-.4.11-.74.42l-.08 1.64s0 .9-.82.83c0 0-.9 0-1.4.4 0 0-.25.83.66.75 0 0 1.4 0 1.48.57l-.08 5.92s.33.99-.74.99c0 0-1.32-.08-1.32.74 0 0 .25.66 1.4.5 0 0 .82.16.74.9v1.48s-.08.57.74.66h6.08s.33 0 .33-.33c0 0 0-.33-.49-.33l-5.02-.17s-.82.25-.9-.98l.08-11.03v-.16c-.01-.4-.01-1.84.41-2.55 0 0-.06-.25-.33-.25m15.57.03c-.35.04-.35.47-.35.47.16.17.24.74.24.74.09 1.32 0 2.8 0 4.2-.08 4.68-.24 8.96-.24 8.96 0 .9-.5.66-.5.66h-5.42c-.58 0-.58.32-.58.32.08.5.58.33.58.33.49.09 5.92 0 5.92 0 .82.09.74-.98.74-.98.08-1.9.24-2.06.24-2.06.17-.08 1.07-.08 1.07-.08 1.48.08.83-.9.83-.9-.17-.25-1.16-.25-1.16-.25-.9.08-.82-.9-.82-.9l.08-5.68c-.16-.5.25-.74.25-.74h.9c1.24.08.9-.74.9-.74 0-.41-1.06-.58-1.06-.58-.99.17-.9-.4-.9-.4v-1.4c.16-.91-.42-.91-.42-.91a1 1 0 0 0-.3-.06m-1.16.19q-.16.01-.34.28V23.9s.32 1.06.82.98c0 0 .08-.24.08-.66l.17-11.76s-.28-1.24-.73-1.18m-13.25.12c-.74 0-.83 1.4-.83 1.4l-.08 11.67c.08.58.25.5.25.5.74-.5.66-1.32.66-1.32l.08-11.27c0-.16-.08-.98-.08-.98m.34 13.15-.12.02c-.16.04-.37.19-.54.53v.01s-.05.15-.01.3q.02.13.15.2.13.06.34 0H15l1.08.25h.01l.17-.06q.16-.04.3-.17.06-.07.1-.16a.3.3 0 0 0-.03-.2q-.09-.2-.52-.45h-3.89l-.38-.1c-.2-.05-.44-.12-.5-.15q-.02-.02-.18-.02m12.22.21c-.24 0-.56.04-.56.04-.66.41-4.52.08-4.52.08-.25 0-.58.41-.58.41-.08.74 1.15.41 1.07.41h4.6c.75.17.75-.16.75-.16 0-.25-.58-.74-.58-.74zm-6.09.93-.06.01s-.74 0-.74 1c0 0 .08.73.82.73 0 0 .66-.16.66-.9 0 0-.36-.87-.68-.84M35 10.74s-.5 0-.41.33l-.16 12.5s0 .57.9.66c0 0 1.15.08 1.4 0h2.63s.5.49.5-.17c0 0 .32-10.12.16-12.25 0 0 0-.9-.74-.9 0 0-2.96.24-3.2 0zm11.38.1q-.14 0-.44.14s.08.33-3.62.17c-.08 0-1.56-.08-1.56.57l-.08 6.09-.09 4.93-.16 1.73s.25.33.41.08c0 0 1.23-.33 2.06-.16 0 0 2.46.25 3.04-.16 0 0 .41.16.5-.42 0 0 .16-10.93.07-11.1 0 0 .17-1.56.09-1.73 0 0 0-.15-.22-.14m-13.6.22c-.16 0-.4.11-.74.42v1.56s0 .9-.82.82c0 0-.9 0-1.4.41 0 0-.25.83.66.74 0 0 1.4 0 1.48.58l-.08 5.92s.33.99-.82.99c0 0-1.32-.09-1.32.74 0 0 .25.65 1.4.49 0 0 .82.17.82.9v1.49s-.08.57.66.65h6.08s.33 0 .33-.33c0 0 0-.32-.5-.32l-4.93-.09s-.82.25-.9-.98c0 0 .08-11.02 0-11.19v.17s-.08-1.9.41-2.72c0 0-.06-.25-.33-.25m15.65.03c-.35.04-.35.47-.35.47.08.17.24.74.24.74.09 1.32 0 2.8 0 4.2-.08 4.68-.24 8.96-.24 8.96 0 .9-.5.66-.5.66h-5.42c-.58 0-.58.32-.58.32.08.5.66.33.66.25.5.08 5.92 0 5.92 0 .82.08.74-.99.74-.99.08-1.89.25-2.05.25-2.05.16-.08 1.06-.08 1.06-.08 1.4.08.75-.9.75-.9-.17-.25-1.16-.26-1.16-.26-.9.09-.82-.9-.82-.9l.08-5.67c-.16-.5.25-.74.25-.74h.9c1.24.08.91-.74.91-.74 0-.41-1.07-.58-1.07-.58-.99.16-.9-.41-.9-.41v-1.32c.16-.9-.41-.9-.41-.9a1 1 0 0 0-.31-.06m-1.16.22q-.15 0-.34.25V23.9s.32 1.06.82.98c0 0 .08-.24.08-.66l.16-11.76s-.27-1.19-.72-1.15M34 11.4c-.74 0-.83 1.4-.83 1.4l-.08 11.67c.08.58.25.5.25.5.74-.5.66-1.32.66-1.32l.08-11.27c0-.16-.08-.98-.08-.98m.47 13.14c-.15 0-.41.06-.64.5 0 0-.16.58.41.42h4.03l1.07.24s1.15-.24 0-.9H35.5s-.75-.16-.91-.25zm12.13.14c-.2 0-.43.04-.43.04-.66.4-4.53.08-4.53.08-.24 0-.57.41-.57.41-.17.74 1.07.41 1.07.41h4.6c.74.17.74-.16.74-.16 0-.25-.57-.74-.57-.74a1 1 0 0 0-.31-.04m-6.05.92-.06.02s-.74 0-.66.99c0 0 .09.74.83.74 0 0 .65-.08.65-.9 0 0-.43-.87-.76-.85M28.33 41.58s0 .9-.08 1.8c-.08.5.16 2.8 0 3.95 0 0 0 .41-.82.08 0 0-5.02.09-5.1-.08 0 0-1.4.08-1.48-.66 0 0 .16-5.34.08-5.5 0 0-.08-2.88 0-3.21 0 0 .08-2.72 0-3.05 0 0 0-.65-.08-.9 0 0 0-.41.66-.16 0 0 .24.4 1.48.24 0 0 .9.17 1.8 0 0 0 1.98-.16 2.47 0 0 0 .82-.16.99.74v2.39l.25.82.24-.16.08-.58v-2.55s.17-.5.83-.58c0 0 .98-.08 1.15 0s2.3.17 2.88.09c.57-.09.65.4 2.46-.5 0 0 .5 0 .5.33 0 0-.17 3.3 0 3.95 0 0 0 6.09-.17 6.5l.08 1.97s.09.82-1.31.9c0 0 .82.09-4.52-.08 0 0-.83-.08-1.81.41 0 0-.17-.08-.17-.57 0 0 .17-1.81 0-3.62l-.08-1.97zm8.64 5.34s.49.9.65.99c0 0 .41.5.33-.41l.08-11.27s-.08-.41 0-.99l-.49-.82s-.5-.4-.5.25v11.92zm-16.37.5s.58.57 1.48.57l5.26.08s.58.09.58.33c0 0-.08.5-.82.33l-6.42-.08-.74.08s-.49-.08.25-.99zM19.45 34.5s-.5.83-.41 1.07v13s-.08.9.66.65c0 0 6.82-.16 7.32 0 0 0 .65.09.4.42 0 0 0 .24-.4.16 0 0-3.21.33-6.17.16 0 0-1.98.09-2.06-.08 0 0-.33-.08-.33-1.15 0 0 0-1.07-.08-1.23 0 0 .08-.58-.9-.66 0 0-1.4.25-1.4-.58 0 0 .16-.57 1.56-.49 0 0 .99.16.74-.66l.08-5.75s.17-1-.57-1.07h-.82s-1.16 0-1.07-.66c0 0 .4-.66 1.56-.58 0 0 .82.17.9-.82 0 0 0-1.97.41-2.05-.08 0 .9.08.58.32m.66-.08s.24 0 .24.5l-.08 11.75s.08.74-.57 1.32c0 0-.33.41-.33-.25l.16-12s0-.9.58-1.32m9.2 13.82s.67-.5 1-.41c0 0 3.53.24 4.6.08 1.07-.17.41-.08.41-.08s.9 0 1.23-.33c0 0 .25-.09.42.16l.57.66s0 .41-.66.33c0 0-6.33 0-6.58.08.09 0-1.06.16-.98-.5m.42 1.07s.5-.25.82-.17c.33.08 4.85-.08 4.85-.08s1.98.16 2.3-.17l.5-.16s.16-.25.16-.58v-1.4l.09-.4V35.57s.16-.82-.33-1.31c0 0 0-.33.16-.25.17.08.08 0 .08 0s.66-.16.83.08c0 0 .33.9 0 1.48 0 0-.09 1.15.49 1.15 0 0 .25.25.66.09 0 0 .98.08.98.4 0 0 0 .75-.65.58l-.9.09s-.67.16-.58.82c.08.74 0 6.08 0 6.08s0 .66.98.58c0 0 1.24-.08 1.24.33 0 0 .33.74-.58.82 0 0-1.64-.08-1.48.41 0 0-.08 1.07-.16 1.32 0 0 .16.9 0 1.07 0 0-.09.49-1.16.4 0 0-6.66 0-7.73.09-.08.16-.74.08-.57-.5m-1.15-.74s.66.08.66.74c0 .65 0 .98-.33 1.07-.41.08-.83-.09-.9-.58-.17-.5 0-1.07.57-1.23"
                                        ></path>
                                        <path
                                            fill="#000"
                                            d="M16.33 15.26 16 16s-.82 3.78-1.32 4.52c0 0-.08.82-.74.17 0 0-1.56-4.77-1.64-4.94l-.5-.33s-.32-.4.25-.49h1.48s.5.41-.16.82c0 0 .08.66.9 3.05 0 0 .25.9.5.24l.82-2.8-.25-.82s-.25-.4.08-.4c0 0 .83-.09.9.24m2.22.66v4.1l-.08.34s-.42.5-.09.57c0 0-.33.25 2.47.25 0 0 1.07.16.82-1.23 0 0-.08-.5-.5.24 0 0-.07.66-1.55.41 0 0-.33-.24-.33-.57V18.3s0-.4.66-.4c0 0 .74.48.82.24 0 0 .24-.66 0-.99 0 0-.33 0-.41.08 0 0-.25.5-.9.17 0 0-.34-.66-.09-1.15 0 0-.08-.99.58-.9 0 0 .82.16.82.4 0 0 .16.5.4-.08L21 15.1s-.08-.25-.32-.17c0 0-1.32.17-1.48 0l-1.07.08s-.17.41.33.58c0 .08.08.16.08.33m23.6-.66c-.08-.33.66-.33.66-.33l.4.08c.26 0 .58.09.58.09.25.4-.16.65-.16.65l-.16.5v4.1c.08.17.4.58.4.58 0 .33-.4.25-.4.25H42.3c-.33 0-.24-.41-.24-.41.4-.16.49-.9.49-.9V16zm-5.26 3.62-.09 1.23.33.58c.25.33-.16.57-.16.57l-1.24-.16c-.24-.08 0-.5 0-.5.33-.16.33-.65.33-.65V16c0-.16-.33-.58-.33-.58-.24 0-.16-.4-.16-.4.08-.17.74-.09.74-.09h1.65c1.56.5 1.31 1.65 1.31 1.65.08 1.15-1.07 1.56-1.07 1.56l-.08.66 1.15 1.8c.17.17.17.33.17.33-.17.41-.83 0-.83 0l-1.4-2.22c-.16-.16-.32.17-.32.17m0-3.13v2.06c.74.57 1.15-.25 1.15-.25.98-.9 0-1.8-.17-2.05-.16-.25-.9 0-.9 0zm-12 23.03s.08 2.88 0 3.29v.66s.16.4.41.57c0 0 .17.58-.25.5 0 0-.98-.09-1.23 0 0 0-.57 0 0-.66 0 0 .17-.25.17-.99 0 0 0-3.29.08-3.45 0 0 .08-.41-.17-.58h-.49l-.58.58s-.16.57-.4 0v-.33l.32-.9H23s.33.24.66.32h1.8l.66-.33s.25 0 .17.41c0 0 .08.9-.41 1 0 0-.33-.1-.5-.58 0-.09-.49-.42-.49.49m8.55-1.07s-1.48-.16-1.48 1.48c0 0-.16 1.07 1.48 1.8 0 0 1.24.58 1.15 1.32 0 0-.16 1.32-1.48.66 0 0-.65-.33-.57-.66 0 0-.17-.4-.41-.32 0 0-.25.08-.17 1.4 0 0 0 .49.58 0l.33.08s1.07.82 1.97-.17c0 0 .99-.9.25-1.97 0 0-.5-.82-1.4-1.15 0 0-.82-.41-1.07-1.07 0 0 .25-1.15 1.32-.58 0 0 .4.5.65.58 0 0 .33 0 .25-.74l-.08-.58s-.08-.4-.66 0c0-.08-.5.17-.66-.08m-4.69-.82c.25.16.33.57.33.57.83 2.06 1.48 5.1 1.48 5.1.17.41.58.66.58.66.66.25 0 .41 0 .41-.25.08-1.15 0-1.15 0-.5-.08-.25-.25-.25-.25.17-.16 0-.98 0-.98 0-.33-.41-.83-.41-.83-.16-.08-.41.25-.41.25s-.41.17-.5 0c-.08-.16-.32-.33-.32-.33-.5 0-.66 1.15-.66 1.15.25 1 0 .83 0 .83-.25.33-.99.08-.99.08-.33-.08-.08-.33-.08-.33.41-.08.58-.58.58-.58.16-.24 1.48-5.34 1.48-5.34-.09-.08 0-.58.32-.41m-.65 2.63c0 .16-.33 1.31-.33 1.31l.24.42h.83c.16 0 .24-.17.24-.42 0-.16-.4-1.4-.4-1.4l-.17-.24z"
                                        ></path>
                                    </svg>
                                </div>
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover/logo:opacity-100">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="239"
                                        height="66"
                                        fill="none"
                                        viewBox="0 0 239 66"
                                        className="h-full w-auto"
                                    >
                                        <path
                                            fill="#1E1E1E"
                                            d="M97.66 43.8q0-.75-.99-1v-.32c.33 0 1.56.08 1.9.08.24 0 1.47-.08 1.8-.08v.33c-.57.16-.9.5-.9.99v6.16c0 1.98 1.07 3.05 3.29 3.05 1.97 0 3.45-.9 3.45-2.96V43.7q0-.74-.99-.98v-.25c.25 0 1.24.08 1.56.08s1.32-.08 1.57-.08v.33c-.74.16-.99.5-.99.99v6c0 2.71-1.56 4.28-4.93 4.28-3.13 0-4.77-1.4-4.77-3.95zm13.48 9.78c.74-.16 1-.5 1-.99v-8.55c0-.74-.42-1.07-1.08-1.23v-.33h2.39l7.4 8.72v-7.4q0-.75-.99-1v-.32c.25 0 1.23.08 1.56.08s1.32-.08 1.57-.08v.33q-1.09.25-1.07.99v10.27h-.42a4 4 0 0 1-1.64-1.23l-6.66-7.73v7.57c0 .49.25.82.99.98V54c-.25 0-1.24-.08-1.57-.08s-1.31.08-1.56.08zm58.55-2.3h.33c.17.66.5 1.23 1.07 1.56.5.41 1.4.58 2.06.58 1.48 0 2.47-.74 2.47-1.9 0-1.23-1.24-1.8-2.64-2.54-1.06-.58-3.2-1.4-3.2-3.46 0-1.89 1.48-3.12 3.78-3.12 1.56 0 2.22.4 3.29.33v2.3h-.33c-.41-1.4-1.65-1.81-3.04-1.81-1.56 0-2.06.9-2.06 1.73 0 1.23 1.24 1.89 2.63 2.55 1.56.65 3.3 1.56 3.3 3.53 0 1.9-1.49 3.2-4.12 3.2-1.56 0-2.55-.48-3.37-.57zm31.83-2.14-3.04-4.85c-.5-.82-.9-1.32-1.48-1.48v-.33c.4 0 1.56.08 1.8.08.33 0 1.48-.08 1.98-.08v.33q-.6.1-.58.57c0 .25.17.58.33.9.17.26 2.22 3.7 2.22 3.7l2.14-3.7c.25-.4.33-.73.33-.98q0-.38-.5-.4v-.42c.34 0 1.16.08 1.4.08.25 0 1.16-.08 1.48-.08v.33c-.82.33-1.31 1.07-1.8 1.89l-2.72 4.6m.17-.57v3.86c0 .42.32.9.98 1v.32c-.33 0-1.56-.08-1.89-.08s-1.48.08-1.89.08v-.33c.66-.16.99-.57.99-.99v-3.7m-56-6.41h7.07c.25 0 .58 0 .82-.16h.33l-.08 2.3h-.33c-.25-.74-.58-1.32-1.9-1.32h-3.03v4.11h2.38c.33 0 .74 0 .9-.08.5-.08.75-.41.9-.9h.34v2.88h-.33c-.16-.5-.33-.83-.9-.9-.17-.1-.58-.1-.91-.1h-2.38v4.7h3.37c1.48 0 1.89-.58 2.22-1.48h.33l-.33 2.38c-1.07-.08-1.73-.08-2.96-.08h-3.54c-.33 0-1.56.08-1.97.08v-.33c.66-.16.98-.41.98-1.07V43.8q0-.86-.98-1zm-18.1 1.4c0-.58-.32-.9-.98-1.07v-.33c.4 0 1.56.08 1.97.08.33 0 1.56-.08 1.98-.08v.33c-.66.16-1.07.41-1.07 1.07v8.63c0 .58.32.9 1.07 1.07v.33c-.42 0-1.57-.08-1.98-.08-.33 0-1.56.08-1.97.08v-.33c.74-.16 1.07-.41 1.07-1.07zm53.7 0c0-.58-.32-.9-.98-1.07v-.33c.4 0 1.64.08 1.97.08s1.56-.08 1.97-.08v.33c-.65.16-.98.41-.98 1.07v8.63c0 .58.33.9.98 1.07v.33c-.4 0-1.56-.08-1.97-.08-.33 0-1.56.08-1.97.08v-.33c.74-.16.98-.41.98-1.07zm9.87-1.32c-3.86 0-4.52-.08-5.26-.16v2.3h.33c.33-1.07.9-1.32 1.64-1.32h2.47v9.05c0 .58-.33.9-1.07 1.07v.33c.41 0 1.65-.08 1.97-.08s1.57.08 1.98.08v-.33c-.66-.17-1.07-.5-1.07-1.07v-9.05h2.38c.74 0 1.32.25 1.65 1.32h.33v-2.3c-.9.08-1.48.16-5.35.16m-31 9.95c0 .58.33.9 1.07 1.07v.33c-.41 0-1.64-.08-1.97-.08s-1.48.08-1.9.08v-.33c.66-.16 1-.41 1-1.07V43.8q0-.86-1-1v-.32c.42 0 1.57.08 1.9.08.57 0 2.13-.08 2.8-.08 2.7 0 4.19 1.15 4.19 3.04 0 1.48-1.16 2.55-2.88 2.96 0 0 .4.25.82.66.5.58 1.8 2.39 2.3 3.04.5.66 1.24 1.4 1.98 1.4v.25c-.33.08-.9.16-1.32.16-.9 0-1.64-.33-2.38-1.15-.66-.74-1.65-2.3-2.3-3.12a3 3 0 0 0-1.73-1.07c-.17 0-.33-.08-.5-.08zm0-4.6c.33.08.9.08 1.4.08 2.14 0 2.8-1.23 2.8-2.3 0-1.57-1-2.47-2.88-2.47-.41 0-.9.08-1.32.16zm-26.97-4.03c-.25-.58-.66-.99-1.32-1.07v-.33c.41 0 1.81.08 2.14.08.25 0 1.48-.08 1.9-.08v.33c-.34.08-.83.24-.83.66 0 .24.16.65.5 1.31l2.95 6.66 2.8-6.66q.4-.85.41-1.23c0-.33-.33-.58-.82-.66v-.41c.33 0 1.23.08 1.56.08.25 0 1.32-.08 1.73-.08v.33c-.66.16-1.15.57-1.48 1.48l-4.11 9.62h-.9zm10.52-30.35c-.49-1.07-1.23-1.8-2.38-2.05v-.58c.74 0 3.29.08 3.86.08.5 0 2.96-.08 3.79-.08v.58c-.66.16-1.48.49-1.48 1.23 0 .5.33 1.23.9 2.47l5.6 12.66L159 15.18c.4-.99.74-1.81.74-2.39 0-.66-.66-1.15-1.48-1.31v-.58c.74 0 2.38.08 2.96.08.49 0 2.46-.08 3.29-.08v.58c-1.32.33-2.14 1.15-2.88 2.8l-7.73 18.25h-1.73zM68.63 31.8c.99-.25 1.73-.66 1.73-1.81v-16.7c0-1.06-.66-1.56-1.73-1.8v-.66c.5 0 2.8.08 3.37.08.66 0 3.04-.08 3.54-.08v.57c-.99.25-1.73.66-1.73 1.81v7.08h12.5v-7c0-1.14-.66-1.64-1.73-1.8v-.66c.5 0 2.88.08 3.54.08.57 0 2.88-.08 3.45-.08v.57c-.98.25-1.72.66-1.72 1.81v16.7c0 1.07.65 1.56 1.72 1.8v.58c-.5 0-2.88-.08-3.45-.08-.66 0-2.96.08-3.54.08v-.5c.99-.24 1.73-.65 1.73-1.8v-7.9H73.8v7.9c0 1.15.66 1.56 1.73 1.8v.58c-.5 0-2.96-.08-3.54-.08s-2.8.08-3.37.08zm144.07 0c1.32-.25 1.98-.74 1.98-1.9V13.3c0-1.15-.74-1.65-1.97-1.81v-.66c.73 0 3.04.08 3.7.08 1.06 0 3.94-.25 6.25-.25 7.64 0 12.33 4.28 12.33 10.78 0 6.33-4.85 11.02-12.75 11.02-2.3 0-4.93-.17-6-.17-.66 0-2.8.08-3.53.08zm5.43-1.07c.83.16 2.22.25 3.37.25 6.42 0 9.79-3.87 9.79-9.3 0-5.59-3.54-9.53-9.54-9.53-1.23 0-2.8.08-3.62.24zm-92.18-.9c0 1.06.74 1.72 1.97 1.97v.57c-.74 0-3.04-.08-3.78-.08-.58 0-2.88.08-3.62.08v-.57c1.23-.25 1.9-.82 1.9-1.97V13.37c0-.99-.58-1.65-1.9-1.9v-.65c.74 0 2.96.08 3.62.08 1.07 0 4.03-.16 5.26-.16 5.18 0 8.06 2.14 8.06 5.75 0 2.88-2.14 4.77-5.43 5.6 0 0 .74.4 1.48 1.31.9 1.07 3.46 4.69 4.45 5.92.98 1.24 2.3 2.63 3.7 2.63v.5c-.66.16-1.73.24-2.55.24-1.73 0-3.13-.65-4.53-2.3-1.15-1.4-3.2-4.44-4.36-5.92a4.6 4.6 0 0 0-3.28-1.97c-.33-.09-.66-.09-1-.17zm0-8.72a24 24 0 0 0 2.71.16c4.03 0 5.27-2.3 5.27-4.36 0-2.87-1.98-4.68-5.43-4.68-.74 0-1.81.08-2.55.24zm67.93 8.72c0 1.06.74 1.72 1.97 1.97v.57c-.74 0-3.04-.08-3.7-.08-.58 0-2.88.08-3.62.08v-.57c1.23-.25 1.9-.82 1.9-1.97V13.37c0-.99-.59-1.65-1.9-1.9v-.65c.74 0 2.96.08 3.62.08 1.07 0 4.03-.16 5.18-.16 5.18 0 8.06 2.14 8.06 5.75 0 2.88-2.14 4.77-5.43 5.6 0 0 .74.4 1.48 1.31.9 1.07 3.46 4.69 4.44 5.92.99 1.24 2.3 2.63 3.7 2.63v.5c-.66.16-1.73.24-2.55.24-1.72 0-3.12-.65-4.52-2.3-1.15-1.4-3.2-4.44-4.36-5.92a4.6 4.6 0 0 0-3.29-1.97c-.33-.09-.66-.09-.99-.17zm0-8.72a24 24 0 0 0 2.7.16c4.04 0 5.27-2.3 5.27-4.36 0-2.87-1.97-4.68-5.43-4.68-.74 0-1.8.08-2.54.24zM94.7 31.79c1.4-.33 2.14-1.23 2.63-2.39l6.9-16.6c.34-.66.67-2.06.67-2.06h1.97s.33 1.4.66 2.14l7.32 16.6c.49 1.16 1.07 1.98 2.55 2.3v.58c-.83 0-3.21-.08-3.79-.08-.57 0-2.87.08-3.7.08v-.57c1.07-.25 1.4-.82 1.4-1.32 0-.4-.16-.98-.41-1.48l-1.56-3.53h-8.06l-1.4 3.62c-.16.4-.33.98-.33 1.4 0 .57.33 1.06 1.48 1.4v.57c-.74 0-2.63-.09-3.04-.09l-3.13.09zm13.73-8.06-3.45-7.98-3.2 7.98zm54.69 8.06c1.4-.33 2.13-1.23 2.63-2.39l6.9-16.6c.34-.66.66-2.06.66-2.06h1.98s.33 1.4.66 2.14l7.31 16.6c.5 1.16 1.07 1.98 2.55 2.3v.58c-.82 0-3.2-.08-3.78-.08s-2.88.08-3.7.08v-.57c1.07-.25 1.4-.82 1.4-1.32 0-.4-.17-.98-.41-1.48l-1.56-3.53h-8.06l-1.4 3.62a4 4 0 0 0-.33 1.4c0 .57.33 1.06 1.48 1.4v.57c-.74 0-2.63-.09-3.04-.09l-3.13.09v-.66zm13.65-8.06-3.46-7.98-3.2 7.98z"
                                        ></path>
                                        <path
                                            fill="#A51C30"
                                            d="M4.9 4.16H53v18.17c0 8.3-3.12 25.99-23.85 39.15 0 0-22.53-9.38-24.26-39.15z"
                                        ></path>
                                        <path
                                            fill="#000"
                                            d="M20.71 32.83a.5.5 0 0 0-.3.13c-.17.14-.27.34-.27.35-.19.26-.57.32-.93.31-.35 0-.65-.09-.65-.09h-.04c-.5.17-.72.39-.82.57l-.05.24v1.96a.3.3 0 0 1-.13.21l-.25.08c-.18.02-.35-.02-.35-.02a1.7 1.7 0 0 0-1.34.2c-.27.19-.38.4-.38.4-.27.37-.09.89-.09.89l.06.13v.01c.25.66 1.16.66 1.16.66.32.25.9.08.9.08q.25.01.33.16c.03.12.01.24.01.24v.02l.03.3v2.28c0 1.2-.03 2.35-.03 2.35 0 .4-.08.63-.08.63v.02q0 .03-.03.05l-.11.05q-.17.04-.4.04c-.31 0-.62-.04-.62-.04h-.01c-.86.09-1.12.86-1.13.86a.7.7 0 0 0-.01.47q.03.12.1.21c.14.38.55.67.55.67 0 .16 1.57.24 1.57.24q.13.06.2.17l.02.05c.04.14.04.28.04.28l-.02.16v.29a19 19 0 0 0 .1 1.77q0 .08.06.15v.01c.09.5 1.65.33 1.65.33s5.48-.13 6.96-.1q.32 0 .36.02c.16 0 .58-.08.58-.08l.57.4a1 1 0 0 0 .82.2c.42-.07.74-.36.74-.36l.83-.16 6.82-.08c.58.16.82-.09.82-.09l1.07-.08h.12c.26-.06.4-.27.46-.47l.06-.12c.09-.24.09-.48.09-.48v-1.39q.02-.16.06-.27c.15-.26.36-.31.36-.31l.99-.17.5-.24q.26-.09.34-.34l.04-.07q.1-.23.1-.48c0-.32-.1-.61-.1-.61v-.01c-.18-.36-.6-.51-.95-.57-.36-.07-.68-.05-.68-.05-.4.04-.54-.07-.61-.18s-.05-.23-.05-.23l.08-5.1q.05-.3.14-.47l.12-.2c.25.08 1.07-.16 1.07-.16a.8.8 0 0 0 .75-.58l.03-.04c.1-.23.1-.44.1-.44.05-.33-.17-.6-.4-.77a2 2 0 0 0-.45-.29h-1.17q-.05-.01-.09-.07l-.07-.15a2 2 0 0 1-.06-.5c-.01-.34.03-.69.03-.69v-.67c0-.32-.23-.54-.44-.68-.22-.14-.43-.2-.43-.2h-1.48a.4.4 0 0 0-.12-.15l-.24-.11-.31-.07c-.27-.09-.67-.09-.67-.09h-.02l-.01.01c-.52.36-1.42.5-2.18.56-.77.05-1.4 0-1.4 0l-2.58-.16-.02.02-.04.02-.1.03-.3.05-.43.05h-.04l-.01.04c-.07.22-.29.29-.29.29l-.22.08a2 2 0 0 0-.61-.3l-.44-.1v-.01h-.03l-.04-.01h-.56a56 56 0 0 0-3.01.17 5 5 0 0 1-2.15-.3c-.43-.16-.6-.33-.6-.33q-.16-.22-.35-.23m0 .14q.1-.01.25.17v.01s.2.2.65.37c.46.18 1.16.35 2.2.3l1.78-.1 1.78-.07h.02l.02.01.44.11c.23.07.5.18.6.28l.03.03.29-.1s.17-.1.29-.27c-.1.22-.32.3-.32.3l-.24.16c-.25-.24-1.07-.4-1.07-.4a51 51 0 0 0-3.62.15c-2.06.09-2.8-.65-2.8-.65-.4-.58-.82.24-.82.24-.41.58-1.64.25-1.64.25-.46.15-.66.34-.76.5l.04-.1c.07-.14.26-.33.73-.5.03.01.3.09.65.1.37 0 .8-.05 1.04-.37v-.01s.1-.2.24-.32q.11-.1.22-.1m15.45.12c.03 0 .4 0 .62.08h.01s.14.02.29.07q.11.03.2.1l.03.01c-.2-.12-.5-.17-.5-.17-.25-.08-.67-.08-.67-.08-1.07.74-3.61.58-3.61.58l-2.55-.17c-.09.08-.88.17-.9.17l.01-.02.85-.13.05-.03 2.53.16s.64.04 1.42 0a5 5 0 0 0 2.22-.57m1.3.4h1.47l.26.13-.25-.1h-1.48zm1.75.14.1.05.03.03zm.6 2.67.02.05q.06.09.17.1h1.14c.01.01.22.1.42.27a1 1 0 0 1 .33.42 2 2 0 0 0-.59-.51l-.14-.07h-1.15q-.15-.04-.2-.26m-22.13.25c-.2.39-.78.25-.78.25-1.23-.24-1.64.58-1.64.58l-.03.05.08-.18s.1-.2.35-.36c.24-.17.63-.3 1.23-.19 0 0 .2.05.4.03q.16-.02.31-.1zm22.02 8.14c.1.15.31.28.73.24 0 0 .3-.02.64.04s.7.2.85.5l.01.05c-.38-.57-1.5-.5-1.5-.5-.55.06-.7-.17-.73-.33m-22.13.39-.01.03q0 .06-.05.1l-.14.06c-.35.1-1.04 0-1.04 0-.6.06-.9.46-1 .68 0 0 .22-.7 1-.77.02 0 .3.04.61.04q.25 0 .44-.05l.17-.07zM23.3 10l-.03.03c-1.28 1.04-3.15.56-3.15.56h-.01c-1.81 0-2.4.08-2.4.08h-.02l-.02.02c-.19.23-.41.22-.62.17a1 1 0 0 1-.35-.18.3.3 0 0 0-.16-.1l-.24-.06-.3-.02c-1.81.13-2.94.02-3.6-.1a4 4 0 0 1-.7-.2l-.19-.1.01.01-.08-.04-.1-.03-.26-.02-.35-.01h-.04l-.02.04c-.07.14-.3.44-.3.46l-.08.02h-.64c-.33 0-.64-.03-.64-.03-.35 0-.55.11-.67.23-.11.11-.14.24-.14.24l-.08 1.58c.04.49-.01.69-.04.74l-.02.02-.06-.04-.04.06q-.03.06-.22.1-.18.04-.4.04h-.56a.7.7 0 0 0-.5.27q-.19.24-.24.5c-.08.36-.06.7-.06.7q.07.34.33.48.25.14.53.17c.35.04.66-.01.68-.02.44.04.6.18.66.29s.02.2.02.2v.02l.04 2.84.04 2.58a1 1 0 0 1-.12.36.3.3 0 0 1-.18.1l-.26-.02H7.7c-.93 0-1.35.31-1.53.65-.17.33-.1.65-.1.65.04.6.41.88.77.98.35.11.7.07.7.07h-.01c.44 0 .62.12.7.22s.05.2.05.2v.04l.02.1v.24l-.03.67-.07.92v.02c.09.47.36.67.6.72.24.06.42 0 .45 0l6.57.16c.94.68 1.54.7 1.9.52s.44-.5.45-.54l.12.02.43.02.8.01a185 185 0 0 0 4.33-.02l1.02-.01q.41.09.65-.02a.7.7 0 0 0 .35-.29c.15-.23.15-.5.15-.5l.08-1.96c.03-.13.17-.22.32-.28.14-.05.26-.07.27-.07.91.12 1.36-.2 1.56-.56s.15-.75.15-.75c-.04-.6-.4-.9-.73-1.03-.34-.13-.66-.1-.66-.1-.43 0-.63-.16-.73-.3a1 1 0 0 1-.1-.3c.02-.14.04-.5.05-.97a121 121 0 0 0 .03-3.96q.02-.17.12-.4.09-.15.1-.2.77.09 1.17-.07.41-.16.56-.44c.2-.34.1-.7.1-.7q.06-.47-.11-.7a1 1 0 0 0-.44-.32c-.32-.1-.64-.04-.66-.03-.56 0-.76-.16-.82-.3-.07-.13-.02-.27-.02-.27v-.01c.13-.79.09-1.33.01-1.68s-.19-.5-.19-.5v-.02h-.01a1 1 0 0 0-.35-.1l-.48-.02c-.32 0-.61.02-.61.02h-.02l-.02.01q-.08.07-.2 0a1 1 0 0 1-.28-.23c-.18-.18-.32-.4-.32-.4l-.02-.03zm23.27 0-.02.03c-1.29 1.04-3.15.56-3.15.56h-.02c-1.73 0-2.31.08-2.31.08h-.03l-.01.02c-.2.23-.42.22-.62.17a1 1 0 0 1-.35-.17.3.3 0 0 0-.17-.11l-.23-.06-.3-.02h-.01c-1.8.13-2.93.02-3.6-.1a4 4 0 0 1-.7-.2l-.18-.1v.01l-.08-.04-.1-.03-.26-.02-.34-.01h-.04l-.02.04c-.07.14-.3.44-.31.46l-.08.02h-.17a8 8 0 0 1-1.1-.03c-.4 0-.62.11-.74.23a.5.5 0 0 0-.16.24v1.66c.04.45 0 .63-.04.67l-.01.01-.06-.04-.04.06q-.04.06-.22.1l-.4.04h-.56a.8.8 0 0 0-.56.27q-.18.23-.26.5c-.1.36-.07.7-.07.7q.08.34.33.48t.53.17c.35.04.66-.01.68-.02.44.04.6.18.66.29s.03.2.03.2q-.03.1-.03.35l-.01.66a132 132 0 0 0 .03 4.43 1 1 0 0 1-.12.35.3.3 0 0 1-.19.12c-.12.02-.25-.03-.25-.03h-.03c-.92 0-1.34.31-1.52.65-.17.32-.1.65-.1.65.04.6.41.88.77.98.35.11.7.07.7.07h-.01c.4 0 .57.11.66.22s.1.2.1.2v.04l.01.1v.24l-.03.67-.07.92v.02c.09.47.36.67.6.72.23.06.42 0 .45 0l6.57.16c.94.68 1.54.7 1.9.52a1 1 0 0 0 .47-.56q.07-.08.13-.08h.01l-.01.02-.04.08.09.02.43.02.8.01a183 183 0 0 0 4.33-.02h1.03q.42.07.68-.03a.7.7 0 0 0 .34-.3c.14-.23.12-.5.12-.5v.01l.08-1.96c.03-.13.17-.22.32-.28s.27-.07.27-.07c.92.12 1.36-.2 1.56-.57.2-.35.15-.74.15-.74-.04-.6-.4-.9-.73-1.03-.34-.13-.66-.1-.66-.1-.47 0-.67-.16-.76-.3-.09-.15-.07-.29-.07-.29l.08-4.94q.02-.17.12-.4.09-.15.1-.2.77.09 1.17-.07.42-.16.56-.44c.2-.34.1-.7.1-.7q.06-.47-.11-.71a1 1 0 0 0-.44-.3c-.32-.1-.64-.05-.66-.04-.56 0-.75-.16-.82-.3s-.02-.27-.02-.27v-.01c.13-.79.09-1.33.01-1.68s-.18-.51-.18-.51h-.01l-.01-.02a1 1 0 0 0-.35-.1l-.48-.01c-.32 0-.61.02-.61.02h-.02l-.02.01q-.08.07-.2 0a1 1 0 0 1-.28-.23c-.18-.18-.32-.4-.32-.4l-.02-.03z"
                                        ></path>
                                        <path
                                            fill="#000"
                                            d="m29.07 61.72-.16-.08c-.17-.08-22.62-9.79-24.34-39.31V3.83h48.68v18.42c0 7.24-2.3 25.66-24.01 39.3zM5.14 4.4v17.85C6.8 50.2 27.18 60.24 29.07 61.06c21.3-13.57 23.6-31.66 23.6-38.81V4.4z"
                                        ></path>
                                        <path
                                            fill="#fff"
                                            d="M11.8 10.74s-.5 0-.41.33l-.16 12.5s0 .57.9.66c0 0 1.15.08 1.4 0h2.63s.5.49.5-.09c0 0 .32-10.11.16-12.25 0 0 0-.9-.74-.9 0 0-2.96.24-3.2 0zm11.42.02q-.16-.03-.56.14s.08.33-3.62.17c-.08 0-1.48 0-1.56.57l-.09 6.09-.08 4.93-.08 1.73s.25.33.41.08c0 0 1.23-.33 2.06-.16 0 0 2.46.24 3.04-.17 0 0 .41.17.5-.41 0 0 .16-10.94.07-11.1 0 0 .17-1.56.09-1.73 0 0 0-.13-.18-.14m-13.56.3c-.16 0-.4.11-.74.42l-.08 1.64s0 .9-.82.83c0 0-.9 0-1.4.4 0 0-.25.83.66.75 0 0 1.4 0 1.48.57l-.08 5.92s.33.99-.74.99c0 0-1.32-.08-1.32.74 0 0 .25.66 1.4.5 0 0 .82.16.74.9v1.48s-.08.57.74.66h6.08s.33 0 .33-.33c0 0 0-.33-.49-.33l-5.02-.17s-.82.25-.9-.98l.08-11.03v-.16c-.01-.4-.01-1.84.41-2.55 0 0-.06-.25-.33-.25m15.57.03c-.35.04-.35.47-.35.47.16.17.24.74.24.74.09 1.32 0 2.8 0 4.2-.08 4.68-.24 8.96-.24 8.96 0 .9-.5.66-.5.66h-5.42c-.58 0-.58.32-.58.32.08.5.58.33.58.33.49.09 5.92 0 5.92 0 .82.09.74-.98.74-.98.08-1.9.24-2.06.24-2.06.17-.08 1.07-.08 1.07-.08 1.48.08.83-.9.83-.9-.17-.25-1.16-.25-1.16-.25-.9.08-.82-.9-.82-.9l.08-5.68c-.16-.5.25-.74.25-.74h.9c1.24.08.9-.74.9-.74 0-.41-1.06-.58-1.06-.58-.99.17-.9-.4-.9-.4v-1.4c.16-.91-.42-.91-.42-.91a1 1 0 0 0-.3-.06m-1.16.19q-.16.01-.34.28V23.9s.32 1.06.82.98c0 0 .08-.24.08-.66l.17-11.76s-.28-1.24-.73-1.18m-13.25.12c-.74 0-.83 1.4-.83 1.4l-.08 11.67c.08.58.25.5.25.5.74-.5.66-1.32.66-1.32l.08-11.27c0-.16-.08-.98-.08-.98m.34 13.15-.12.02c-.16.04-.37.19-.54.53v.01s-.05.15-.01.3q.02.13.15.2.13.06.34 0H15l1.08.25h.01l.17-.06q.16-.04.3-.17.06-.07.1-.16a.3.3 0 0 0-.03-.2q-.09-.2-.52-.45h-3.89l-.38-.1c-.2-.05-.44-.12-.5-.15q-.02-.02-.18-.02m12.22.21c-.24 0-.56.04-.56.04-.66.41-4.52.08-4.52.08-.25 0-.58.41-.58.41-.08.74 1.15.41 1.07.41h4.6c.75.17.75-.16.75-.16 0-.25-.58-.74-.58-.74zm-6.09.93-.06.01s-.74 0-.74 1c0 0 .08.73.82.73 0 0 .66-.16.66-.9 0 0-.36-.87-.68-.84M35 10.74s-.5 0-.41.33l-.16 12.5s0 .57.9.66c0 0 1.15.08 1.4 0h2.63s.5.49.5-.17c0 0 .32-10.12.16-12.25 0 0 0-.9-.74-.9 0 0-2.96.24-3.2 0zm11.38.1q-.14 0-.44.14s.08.33-3.62.17c-.08 0-1.56-.08-1.56.57l-.08 6.09-.09 4.93-.16 1.73s.25.33.41.08c0 0 1.23-.33 2.06-.16 0 0 2.46.25 3.04-.16 0 0 .41.16.5-.42 0 0 .16-10.93.07-11.1 0 0 .17-1.56.09-1.73 0 0 0-.15-.22-.14m-13.6.22c-.16 0-.4.11-.74.42v1.56s0 .9-.82.82c0 0-.9 0-1.4.41 0 0-.25.83.66.74 0 0 1.4 0 1.48.58l-.08 5.92s.33.99-.82.99c0 0-1.32-.09-1.32.74 0 0 .25.65 1.4.49 0 0 .82.17.82.9v1.49s-.08.57.66.65h6.08s.33 0 .33-.33c0 0 0-.32-.5-.32l-4.93-.09s-.82.25-.9-.98c0 0 .08-11.02 0-11.19v.17s-.08-1.9.41-2.72c0 0-.06-.25-.33-.25m15.65.03c-.35.04-.35.47-.35.47.08.17.24.74.24.74.09 1.32 0 2.8 0 4.2-.08 4.68-.24 8.96-.24 8.96 0 .9-.5.66-.5.66h-5.42c-.58 0-.58.32-.58.32.08.5.66.33.66.25.5.08 5.92 0 5.92 0 .82.08.74-.99.74-.99.08-1.89.25-2.05.25-2.05.16-.08 1.06-.08 1.06-.08 1.4.08.75-.9.75-.9-.17-.25-1.16-.26-1.16-.26-.9.09-.82-.9-.82-.9l.08-5.67c-.16-.5.25-.74.25-.74h.9c1.24.08.91-.74.91-.74 0-.41-1.07-.58-1.07-.58-.99.16-.9-.41-.9-.41v-1.32c.16-.9-.41-.9-.41-.9a1 1 0 0 0-.31-.06m-1.16.22q-.15 0-.34.25V23.9s.32 1.06.82.98c0 0 .08-.24.08-.66l.16-11.76s-.27-1.19-.72-1.15M34 11.4c-.74 0-.83 1.4-.83 1.4l-.08 11.67c.08.58.25.5.25.5.74-.5.66-1.32.66-1.32l.08-11.27c0-.16-.08-.98-.08-.98m.47 13.14c-.15 0-.41.06-.64.5 0 0-.16.58.41.42h4.03l1.07.24s1.15-.24 0-.9H35.5s-.75-.16-.91-.25zm12.13.14c-.2 0-.43.04-.43.04-.66.4-4.53.08-4.53.08-.24 0-.57.41-.57.41-.17.74 1.07.41 1.07.41h4.6c.74.17.74-.16.74-.16 0-.25-.57-.74-.57-.74a1 1 0 0 0-.31-.04m-6.05.92-.06.02s-.74 0-.66.99c0 0 .09.74.83.74 0 0 .65-.08.65-.9 0 0-.43-.87-.76-.85M28.33 41.58s0 .9-.08 1.8c-.08.5.16 2.8 0 3.95 0 0 0 .41-.82.08 0 0-5.02.09-5.1-.08 0 0-1.4.08-1.48-.66 0 0 .16-5.34.08-5.5 0 0-.08-2.88 0-3.21 0 0 .08-2.72 0-3.05 0 0 0-.65-.08-.9 0 0 0-.41.66-.16 0 0 .24.4 1.48.24 0 0 .9.17 1.8 0 0 0 1.98-.16 2.47 0 0 0 .82-.16.99.74v2.39l.25.82.24-.16.08-.58v-2.55s.17-.5.83-.58c0 0 .98-.08 1.15 0s2.3.17 2.88.09c.57-.09.65.4 2.46-.5 0 0 .5 0 .5.33 0 0-.17 3.3 0 3.95 0 0 0 6.09-.17 6.5l.08 1.97s.09.82-1.31.9c0 0 .82.09-4.52-.08 0 0-.83-.08-1.81.41 0 0-.17-.08-.17-.57 0 0 .17-1.81 0-3.62l-.08-1.97zm8.64 5.34s.49.9.65.99c0 0 .41.5.33-.41l.08-11.27s-.08-.41 0-.99l-.49-.82s-.5-.4-.5.25v11.92zm-16.37.5s.58.57 1.48.57l5.26.08s.58.09.58.33c0 0-.08.5-.82.33l-6.42-.08-.74.08s-.49-.08.25-.99zM19.45 34.5s-.5.83-.41 1.07v13s-.08.9.66.65c0 0 6.82-.16 7.32 0 0 0 .65.09.4.42 0 0 0 .24-.4.16 0 0-3.21.33-6.17.16 0 0-1.98.09-2.06-.08 0 0-.33-.08-.33-1.15 0 0 0-1.07-.08-1.23 0 0 .08-.58-.9-.66 0 0-1.4.25-1.4-.58 0 0 .16-.57 1.56-.49 0 0 .99.16.74-.66l.08-5.75s.17-1-.57-1.07h-.82s-1.16 0-1.07-.66c0 0 .4-.66 1.56-.58 0 0 .82.17.9-.82 0 0 0-1.97.41-2.05-.08 0 .9.08.58.32m.66-.08s.24 0 .24.5l-.08 11.75s.08.74-.57 1.32c0 0-.33.41-.33-.25l.16-12s0-.9.58-1.32m9.2 13.82s.67-.5 1-.41c0 0 3.53.24 4.6.08 1.07-.17.41-.08.41-.08s.9 0 1.23-.33c0 0 .25-.09.42.16l.57.66s0 .41-.66.33c0 0-6.33 0-6.58.08.09 0-1.06.16-.98-.5m.42 1.07s.5-.25.82-.17c.33.08 4.85-.08 4.85-.08s1.98.16 2.3-.17l.5-.16s.16-.25.16-.58v-1.4l.09-.4V35.57s.16-.82-.33-1.31c0 0 0-.33.16-.25.17.08.08 0 .08 0s.66-.16.83.08c0 0 .33.9 0 1.48 0 0-.09 1.15.49 1.15 0 0 .25.25.66.09 0 0 .98.08.98.4 0 0 0 .75-.65.58l-.9.09s-.67.16-.58.82c.08.74 0 6.08 0 6.08s0 .66.98.58c0 0 1.24-.08 1.24.33 0 0 .33.74-.58.82 0 0-1.64-.08-1.48.41 0 0-.08 1.07-.16 1.32 0 0 .16.9 0 1.07 0 0-.09.49-1.16.4 0 0-6.66 0-7.73.09-.08.16-.74.08-.57-.5m-1.15-.74s.66.08.66.74c0 .65 0 .98-.33 1.07-.41.08-.83-.09-.9-.58-.17-.5 0-1.07.57-1.23"
                                        ></path>
                                        <path
                                            fill="#000"
                                            d="M16.33 15.26 16 16s-.82 3.78-1.32 4.52c0 0-.08.82-.74.17 0 0-1.56-4.77-1.64-4.94l-.5-.33s-.32-.4.25-.49h1.48s.5.41-.16.82c0 0 .08.66.9 3.05 0 0 .25.9.5.24l.82-2.8-.25-.82s-.25-.4.08-.4c0 0 .83-.09.9.24m2.22.66v4.1l-.08.34s-.42.5-.09.57c0 0-.33.25 2.47.25 0 0 1.07.16.82-1.23 0 0-.08-.5-.5.24 0 0-.07.66-1.55.41 0 0-.33-.24-.33-.57V18.3s0-.4.66-.4c0 0 .74.48.82.24 0 0 .24-.66 0-.99 0 0-.33 0-.41.08 0 0-.25.5-.9.17 0 0-.34-.66-.09-1.15 0 0-.08-.99.58-.9 0 0 .82.16.82.4 0 0 .16.5.4-.08L21 15.1s-.08-.25-.32-.17c0 0-1.32.17-1.48 0l-1.07.08s-.17.41.33.58c0 .08.08.16.08.33m23.6-.66c-.08-.33.66-.33.66-.33l.4.08c.26 0 .58.09.58.09.25.4-.16.65-.16.65l-.16.5v4.1c.08.17.4.58.4.58 0 .33-.4.25-.4.25H42.3c-.33 0-.24-.41-.24-.41.4-.16.49-.9.49-.9V16zm-5.26 3.62-.09 1.23.33.58c.25.33-.16.57-.16.57l-1.24-.16c-.24-.08 0-.5 0-.5.33-.16.33-.65.33-.65V16c0-.16-.33-.58-.33-.58-.24 0-.16-.4-.16-.4.08-.17.74-.09.74-.09h1.65c1.56.5 1.31 1.65 1.31 1.65.08 1.15-1.07 1.56-1.07 1.56l-.08.66 1.15 1.8c.17.17.17.33.17.33-.17.41-.83 0-.83 0l-1.4-2.22c-.16-.16-.32.17-.32.17m0-3.13v2.06c.74.57 1.15-.25 1.15-.25.98-.9 0-1.8-.17-2.05-.16-.25-.9 0-.9 0zm-12 23.03s.08 2.88 0 3.29v.66s.16.4.41.57c0 0 .17.58-.25.5 0 0-.98-.09-1.23 0 0 0-.57 0 0-.66 0 0 .17-.25.17-.99 0 0 0-3.29.08-3.45 0 0 .08-.41-.17-.58h-.49l-.58.58s-.16.57-.4 0v-.33l.32-.9H23s.33.24.66.32h1.8l.66-.33s.25 0 .17.41c0 0 .08.9-.41 1 0 0-.33-.1-.5-.58 0-.09-.49-.42-.49.49m8.55-1.07s-1.48-.16-1.48 1.48c0 0-.16 1.07 1.48 1.8 0 0 1.24.58 1.15 1.32 0 0-.16 1.32-1.48.66 0 0-.65-.33-.57-.66 0 0-.17-.4-.41-.32 0 0-.25.08-.17 1.4 0 0 0 .49.58 0l.33.08s1.07.82 1.97-.17c0 0 .99-.9.25-1.97 0 0-.5-.82-1.4-1.15 0 0-.82-.41-1.07-1.07 0 0 .25-1.15 1.32-.58 0 0 .4.5.65.58 0 0 .33 0 .25-.74l-.08-.58s-.08-.4-.66 0c0-.08-.5.17-.66-.08m-4.69-.82c.25.16.33.57.33.57.83 2.06 1.48 5.1 1.48 5.1.17.41.58.66.58.66.66.25 0 .41 0 .41-.25.08-1.15 0-1.15 0-.5-.08-.25-.25-.25-.25.17-.16 0-.98 0-.98 0-.33-.41-.83-.41-.83-.16-.08-.41.25-.41.25s-.41.17-.5 0c-.08-.16-.32-.33-.32-.33-.5 0-.66 1.15-.66 1.15.25 1 0 .83 0 .83-.25.33-.99.08-.99.08-.33-.08-.08-.33-.08-.33.41-.08.58-.58.58-.58.16-.24 1.48-5.34 1.48-5.34-.09-.08 0-.58.32-.41m-.65 2.63c0 .16-.33 1.31-.33 1.31l.24.42h.83c.16 0 .24-.17.24-.42 0-.16-.4-1.4-.4-1.4l-.17-.24z"
                                        ></path>
                                    </svg>
                                </div>
                            </div>
                        </a>
                    </li>
                    <li className="h-21 lg:h-24 max-sm:border-r-0">
                        <a
                            href="/cloud/customer-stories/how-sportmonks-handles-600m-api-requests-a-week-on-laravel-cloud"
                            aria-label="Sportmonks customer story"
                            className="group/logo relative flex size-full items-center justify-center px-4 sm:px-6 lg:px-8"
                        >
                            <svg
                                preserveAspectRatio="none"
                                overflow="visible"
                                style={{ display: 'block' } as React.CSSProperties}
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                className="absolute top-3 right-3 size-4 opacity-0 transition-opacity duration-200 ease-out group-hover/logo:opacity-100"
                            >
                                <g id="arrow-up-right">
                                    <path
                                        id="vector"
                                        d="M12.1667 10.1667V3.83333H5.83333M4 12L11.7334 4.26655"
                                        strokeWidth="1.5"
                                        strokeLinecap="square"
                                        stroke="#BCBBB5"
                                    ></path>
                                </g>
                            </svg>
                            <div
                                aria-hidden="true"
                                className="relative shrink-0"
                                style={{ height: '17px' } as React.CSSProperties}
                            >
                                <div
                                    style={{ filter: 'url(#logo-wall-slate)' } as React.CSSProperties}
                                    className="h-full transition-opacity duration-0 group-hover/logo:opacity-0 group-hover/logo:delay-200"
                                >
                                    <svg
                                        width="160px"
                                        height="20px"
                                        viewBox="0 0 160 20"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-full w-auto"
                                    >
                                        <g id="LOGO---dark">
                                            <path
                                                d="M91.7556 7.55201C91.7556 6.45963 91.3742 5.51795 90.6106 4.7272C89.8473 3.94864 88.9237 3.55948 87.8401 3.55948C86.7566 3.55948 85.8268 3.94864 85.0512 4.7272C84.2876 5.51795 83.9057 6.45963 83.9057 7.55201L83.9057 15.1228L80.4152 15.1228L80.4152 7.55201C80.4152 6.45963 80.033 5.51795 79.2694 4.7272C78.4939 3.94864 77.5706 3.55948 76.4994 3.55948C75.4154 3.55948 74.4861 3.94864 73.71 4.7272C72.9464 5.51795 72.565 6.45963 72.565 7.55201L72.565 15.1228L69.074 15.1228L69.074 7.55201C69.074 5.46822 69.8005 3.6914 71.2538 2.2223C72.6944 0.74102 74.4425 0 76.4994 0C78.79 0 80.6797 0.897798 82.1698 2.69314C83.6475 0.897798 85.5374 0 87.8401 0C89.8838 0 91.633 0.74102 93.0858 2.2223C94.5264 3.6914 95.2467 5.46822 95.2467 7.55201L95.2467 15.1228L91.7556 15.1228L91.7556 7.55201ZM7.20375 5.82377C8.45973 5.82377 9.53683 6.28243 10.4358 7.1985C11.3347 8.10264 11.7843 9.20136 11.7843 10.4944C11.7843 11.7874 11.3347 12.8862 10.4358 13.79C9.53683 14.7066 8.45973 15.1648 7.20375 15.1648L0 15.1648L0 11.6055L7.20375 11.6055C7.49909 11.6055 7.75113 11.499 7.96087 11.2854C8.18256 11.0594 8.29328 10.7958 8.29328 10.4944C8.29328 10.193 8.18256 9.92918 7.96087 9.70315C7.75113 9.49005 7.49909 9.383 7.20375 9.383L4.58106 9.383C3.31264 9.383 2.2348 8.92509 1.34854 8.00826C0.449597 7.0922 0 5.99323 0 4.71262C0 3.41957 0.449597 2.32086 1.34854 1.41697C2.2348 0.500651 3.31264 0.0422389 4.58106 0.0422389L11.3412 0.0422389L11.3412 3.60172L4.58106 3.60172C4.28523 3.60172 4.02647 3.70852 3.80503 3.92187C3.59528 4.13523 3.49103 4.39906 3.49103 4.71262C3.49103 5.014 3.59528 5.27758 3.80503 5.50361C4.02647 5.71722 4.28523 5.82377 4.58106 5.82377L7.20375 5.82377ZM149.663 5.82377C150.919 5.82377 151.996 6.28243 152.895 7.1985C153.794 8.10264 154.244 9.20136 154.244 10.4944C154.244 11.7874 153.794 12.8862 152.895 13.79C151.996 14.7066 150.919 15.1648 149.663 15.1648L142.46 15.1648L142.46 11.6055L149.663 11.6055C149.959 11.6055 150.211 11.499 150.42 11.2854C150.642 11.0594 150.753 10.7958 150.753 10.4944C150.753 10.193 150.642 9.92918 150.42 9.70315C150.211 9.49005 149.959 9.383 149.663 9.383L147.04 9.383C145.772 9.383 144.694 8.92509 143.808 8.00826C142.909 7.0922 142.46 5.99323 142.46 4.71262C142.46 3.41957 142.909 2.32086 143.808 1.41697C144.694 0.500651 145.772 0.0422389 147.04 0.0422389L153.801 0.0422389L153.801 3.60172L147.04 3.60172C146.745 3.60172 146.486 3.70852 146.264 3.92187C146.055 4.13523 145.951 4.39906 145.951 4.71262C145.951 5.014 146.055 5.27758 146.264 5.50361C146.486 5.71722 146.745 5.82377 147.04 5.82377L149.663 5.82377ZM60.7526 7.61305C60.7526 8.70542 61.1343 9.64711 61.8976 10.4379C62.6736 11.2162 63.6032 11.6056 64.687 11.6056L67.7344 11.6056L67.7344 15.1648L64.687 15.1648C62.6299 15.1648 60.882 14.424 59.4411 12.9428C57.9878 11.4737 57.2616 9.69709 57.2616 7.61305L57.2616 0.0422643L65.7703 0.0422643L65.7703 3.60175L60.7526 3.60175L60.7526 7.61305ZM116.249 15.1649L112.758 15.1649L112.758 7.59407C112.758 5.51029 113.484 3.73346 114.937 2.26436C116.378 0.783335 118.126 0.042315 120.183 0.042315C122.227 0.042315 123.969 0.783335 125.41 2.26436C126.863 3.73346 127.589 5.51029 127.589 7.59407L127.589 15.1649L124.099 15.1649L124.099 7.59407C124.099 6.50195 123.717 5.56001 122.953 4.76927C122.178 3.99095 121.254 3.60154 120.183 3.60154C119.099 3.60154 118.17 3.99095 117.394 4.76927C116.63 5.56001 116.249 6.50195 116.249 7.59407L116.249 15.1649ZM132.402 15.1649L128.911 15.1649L128.911 0.042315L132.402 0.042315L132.402 5.7863C133.867 5.67315 135.104 5.07065 136.114 3.97827C137.124 2.86103 137.629 1.54896 137.629 0.042315L141.12 0.042315C141.12 3.21873 139.851 5.73607 137.315 7.59407C139.851 9.46476 141.12 11.9887 141.12 15.1649L137.629 15.1649C137.629 13.6582 137.124 12.3464 136.114 11.2289C135.104 10.1365 133.867 9.53401 132.402 9.42087L132.402 15.1649ZM45.4491 7.59415C45.4491 5.51036 46.1756 3.73354 47.6289 2.26444C49.0697 0.783157 50.8176 0.0423911 52.8745 0.0423911L55.9222 0.0423911L55.9222 3.60162L52.8745 3.60162C51.7907 3.60162 50.8614 3.99078 50.0854 4.76934C49.3218 5.56008 48.9403 6.50177 48.9403 7.59415L48.9403 15.1649L45.4491 15.1649L45.4491 7.59415ZM13.1178 8.04601L13.1178 20L16.6088 19.9893L16.6088 14.016C17.8028 14.7819 19.1145 15.165 20.5432 15.165C22.5869 15.165 24.3296 14.4242 25.7704 12.9427C27.2232 11.4736 27.9495 9.69726 27.9495 7.61322C27.9495 5.51625 27.2232 3.73359 25.7704 2.26449C24.3296 0.783208 22.5869 0.0424418 20.5432 0.0424418C18.4863 0.0424418 16.7382 0.783208 15.2976 2.26449C13.844 3.73359 13.1178 5.51625 13.1178 7.61322C13.1178 7.73854 13.124 7.88315 13.1362 8.04601L13.1178 8.04601ZM29.2835 7.5942C29.2835 9.69092 30.0098 11.4736 31.463 12.9427C32.9039 14.4242 34.6518 15.165 36.7089 15.165C38.7526 15.165 40.4953 14.4242 41.9361 12.9427C43.3889 11.4736 44.1152 9.69092 44.1152 7.5942C44.1152 5.51016 43.3889 3.73359 41.9361 2.26449C40.4953 0.783208 38.7526 0.0424418 36.7089 0.0424418C34.6518 0.0424418 32.9039 0.783208 31.463 2.26449C30.0098 3.73359 29.2835 5.51016 29.2835 7.5942ZM96.5862 7.5942C96.5862 9.69092 97.3127 11.4736 98.766 12.9427C100.207 14.4242 101.955 15.165 104.012 15.165C106.056 15.165 107.798 14.4242 109.239 12.9427C110.692 11.4736 111.418 9.69092 111.418 7.5942C111.418 5.51016 110.692 3.73359 109.239 2.26449C107.798 0.783208 106.056 0.0424418 104.012 0.0424418C101.955 0.0424418 100.207 0.783208 98.766 2.26449C97.3127 3.73359 96.5862 5.51016 96.5862 7.5942ZM16.6088 7.61322C16.6088 6.50816 16.9905 5.56013 17.7538 4.76939C18.5298 3.99083 19.4594 3.60167 20.5432 3.60167C21.6146 3.60167 22.5379 3.99083 23.3134 4.76939C24.0768 5.56013 24.4587 6.50816 24.4587 7.61322C24.4587 8.70535 24.0768 9.64678 23.3134 10.4378C22.5379 11.2166 21.6146 11.6055 20.5432 11.6055C19.4594 11.6055 18.5298 11.2166 17.7538 10.4378C16.9905 9.64678 16.6088 8.70535 16.6088 7.61322ZM32.7745 7.5942C32.7745 6.50182 33.1562 5.56013 33.9195 4.76939C34.6956 3.99083 35.6251 3.60167 36.7089 3.60167C37.7803 3.60167 38.7036 3.99083 39.4792 4.76939C40.2425 5.56013 40.6244 6.50182 40.6244 7.5942C40.6244 8.699 40.2425 9.64678 39.4792 10.4378C38.7036 11.2166 37.7803 11.6055 36.7089 11.6055C35.6251 11.6055 34.6956 11.2166 33.9195 10.4378C33.1562 9.64678 32.7745 8.699 32.7745 7.5942ZM100.077 7.5942C100.077 6.50182 100.459 5.56013 101.222 4.76939C101.998 3.99083 102.928 3.60167 104.012 3.60167C105.083 3.60167 106.007 3.99083 106.782 4.76939C107.545 5.56013 107.927 6.50182 107.927 7.5942C107.927 8.699 107.545 9.64678 106.782 10.4378C106.007 11.2166 105.083 11.6055 104.012 11.6055C102.928 11.6055 101.998 11.2166 101.222 10.4378C100.459 9.64678 100.077 8.699 100.077 7.5942Z"
                                                transform="matrix(1 0 0 1 -1.4420438E-14 -1.11758394E-13)"
                                                id="Combined-Shape"
                                                fill="#010019"
                                                fillOpacity="1"
                                                fillRule="evenodd"
                                                stroke="none"
                                            ></path>
                                            <path
                                                d="M3.62539 1.84836C3.62539 2.86895 2.81377 3.69673 1.81282 3.69673C0.811613 3.69673 0 2.86895 0 1.84836C0 0.827527 0.811613 0 1.81282 0C2.81377 0 3.62539 0.827527 3.62539 1.84836"
                                                transform="translate(155.60832 11.468226)"
                                                id="Fill-23"
                                                fill="black"
                                                fillRule="evenodd"
                                                stroke="none"
                                            ></path>
                                        </g>
                                    </svg>
                                </div>
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover/logo:opacity-100">
                                    <svg
                                        width="160px"
                                        height="20px"
                                        viewBox="0 0 160 20"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-full w-auto"
                                    >
                                        <g id="LOGO---dark">
                                            <path
                                                d="M91.7556 7.55201C91.7556 6.45963 91.3742 5.51795 90.6106 4.7272C89.8473 3.94864 88.9237 3.55948 87.8401 3.55948C86.7566 3.55948 85.8268 3.94864 85.0512 4.7272C84.2876 5.51795 83.9057 6.45963 83.9057 7.55201L83.9057 15.1228L80.4152 15.1228L80.4152 7.55201C80.4152 6.45963 80.033 5.51795 79.2694 4.7272C78.4939 3.94864 77.5706 3.55948 76.4994 3.55948C75.4154 3.55948 74.4861 3.94864 73.71 4.7272C72.9464 5.51795 72.565 6.45963 72.565 7.55201L72.565 15.1228L69.074 15.1228L69.074 7.55201C69.074 5.46822 69.8005 3.6914 71.2538 2.2223C72.6944 0.74102 74.4425 0 76.4994 0C78.79 0 80.6797 0.897798 82.1698 2.69314C83.6475 0.897798 85.5374 0 87.8401 0C89.8838 0 91.633 0.74102 93.0858 2.2223C94.5264 3.6914 95.2467 5.46822 95.2467 7.55201L95.2467 15.1228L91.7556 15.1228L91.7556 7.55201ZM7.20375 5.82377C8.45973 5.82377 9.53683 6.28243 10.4358 7.1985C11.3347 8.10264 11.7843 9.20136 11.7843 10.4944C11.7843 11.7874 11.3347 12.8862 10.4358 13.79C9.53683 14.7066 8.45973 15.1648 7.20375 15.1648L0 15.1648L0 11.6055L7.20375 11.6055C7.49909 11.6055 7.75113 11.499 7.96087 11.2854C8.18256 11.0594 8.29328 10.7958 8.29328 10.4944C8.29328 10.193 8.18256 9.92918 7.96087 9.70315C7.75113 9.49005 7.49909 9.383 7.20375 9.383L4.58106 9.383C3.31264 9.383 2.2348 8.92509 1.34854 8.00826C0.449597 7.0922 0 5.99323 0 4.71262C0 3.41957 0.449597 2.32086 1.34854 1.41697C2.2348 0.500651 3.31264 0.0422389 4.58106 0.0422389L11.3412 0.0422389L11.3412 3.60172L4.58106 3.60172C4.28523 3.60172 4.02647 3.70852 3.80503 3.92187C3.59528 4.13523 3.49103 4.39906 3.49103 4.71262C3.49103 5.014 3.59528 5.27758 3.80503 5.50361C4.02647 5.71722 4.28523 5.82377 4.58106 5.82377L7.20375 5.82377ZM149.663 5.82377C150.919 5.82377 151.996 6.28243 152.895 7.1985C153.794 8.10264 154.244 9.20136 154.244 10.4944C154.244 11.7874 153.794 12.8862 152.895 13.79C151.996 14.7066 150.919 15.1648 149.663 15.1648L142.46 15.1648L142.46 11.6055L149.663 11.6055C149.959 11.6055 150.211 11.499 150.42 11.2854C150.642 11.0594 150.753 10.7958 150.753 10.4944C150.753 10.193 150.642 9.92918 150.42 9.70315C150.211 9.49005 149.959 9.383 149.663 9.383L147.04 9.383C145.772 9.383 144.694 8.92509 143.808 8.00826C142.909 7.0922 142.46 5.99323 142.46 4.71262C142.46 3.41957 142.909 2.32086 143.808 1.41697C144.694 0.500651 145.772 0.0422389 147.04 0.0422389L153.801 0.0422389L153.801 3.60172L147.04 3.60172C146.745 3.60172 146.486 3.70852 146.264 3.92187C146.055 4.13523 145.951 4.39906 145.951 4.71262C145.951 5.014 146.055 5.27758 146.264 5.50361C146.486 5.71722 146.745 5.82377 147.04 5.82377L149.663 5.82377ZM60.7526 7.61305C60.7526 8.70542 61.1343 9.64711 61.8976 10.4379C62.6736 11.2162 63.6032 11.6056 64.687 11.6056L67.7344 11.6056L67.7344 15.1648L64.687 15.1648C62.6299 15.1648 60.882 14.424 59.4411 12.9428C57.9878 11.4737 57.2616 9.69709 57.2616 7.61305L57.2616 0.0422643L65.7703 0.0422643L65.7703 3.60175L60.7526 3.60175L60.7526 7.61305ZM116.249 15.1649L112.758 15.1649L112.758 7.59407C112.758 5.51029 113.484 3.73346 114.937 2.26436C116.378 0.783335 118.126 0.042315 120.183 0.042315C122.227 0.042315 123.969 0.783335 125.41 2.26436C126.863 3.73346 127.589 5.51029 127.589 7.59407L127.589 15.1649L124.099 15.1649L124.099 7.59407C124.099 6.50195 123.717 5.56001 122.953 4.76927C122.178 3.99095 121.254 3.60154 120.183 3.60154C119.099 3.60154 118.17 3.99095 117.394 4.76927C116.63 5.56001 116.249 6.50195 116.249 7.59407L116.249 15.1649ZM132.402 15.1649L128.911 15.1649L128.911 0.042315L132.402 0.042315L132.402 5.7863C133.867 5.67315 135.104 5.07065 136.114 3.97827C137.124 2.86103 137.629 1.54896 137.629 0.042315L141.12 0.042315C141.12 3.21873 139.851 5.73607 137.315 7.59407C139.851 9.46476 141.12 11.9887 141.12 15.1649L137.629 15.1649C137.629 13.6582 137.124 12.3464 136.114 11.2289C135.104 10.1365 133.867 9.53401 132.402 9.42087L132.402 15.1649ZM45.4491 7.59415C45.4491 5.51036 46.1756 3.73354 47.6289 2.26444C49.0697 0.783157 50.8176 0.0423911 52.8745 0.0423911L55.9222 0.0423911L55.9222 3.60162L52.8745 3.60162C51.7907 3.60162 50.8614 3.99078 50.0854 4.76934C49.3218 5.56008 48.9403 6.50177 48.9403 7.59415L48.9403 15.1649L45.4491 15.1649L45.4491 7.59415ZM13.1178 8.04601L13.1178 20L16.6088 19.9893L16.6088 14.016C17.8028 14.7819 19.1145 15.165 20.5432 15.165C22.5869 15.165 24.3296 14.4242 25.7704 12.9427C27.2232 11.4736 27.9495 9.69726 27.9495 7.61322C27.9495 5.51625 27.2232 3.73359 25.7704 2.26449C24.3296 0.783208 22.5869 0.0424418 20.5432 0.0424418C18.4863 0.0424418 16.7382 0.783208 15.2976 2.26449C13.844 3.73359 13.1178 5.51625 13.1178 7.61322C13.1178 7.73854 13.124 7.88315 13.1362 8.04601L13.1178 8.04601ZM29.2835 7.5942C29.2835 9.69092 30.0098 11.4736 31.463 12.9427C32.9039 14.4242 34.6518 15.165 36.7089 15.165C38.7526 15.165 40.4953 14.4242 41.9361 12.9427C43.3889 11.4736 44.1152 9.69092 44.1152 7.5942C44.1152 5.51016 43.3889 3.73359 41.9361 2.26449C40.4953 0.783208 38.7526 0.0424418 36.7089 0.0424418C34.6518 0.0424418 32.9039 0.783208 31.463 2.26449C30.0098 3.73359 29.2835 5.51016 29.2835 7.5942ZM96.5862 7.5942C96.5862 9.69092 97.3127 11.4736 98.766 12.9427C100.207 14.4242 101.955 15.165 104.012 15.165C106.056 15.165 107.798 14.4242 109.239 12.9427C110.692 11.4736 111.418 9.69092 111.418 7.5942C111.418 5.51016 110.692 3.73359 109.239 2.26449C107.798 0.783208 106.056 0.0424418 104.012 0.0424418C101.955 0.0424418 100.207 0.783208 98.766 2.26449C97.3127 3.73359 96.5862 5.51016 96.5862 7.5942ZM16.6088 7.61322C16.6088 6.50816 16.9905 5.56013 17.7538 4.76939C18.5298 3.99083 19.4594 3.60167 20.5432 3.60167C21.6146 3.60167 22.5379 3.99083 23.3134 4.76939C24.0768 5.56013 24.4587 6.50816 24.4587 7.61322C24.4587 8.70535 24.0768 9.64678 23.3134 10.4378C22.5379 11.2166 21.6146 11.6055 20.5432 11.6055C19.4594 11.6055 18.5298 11.2166 17.7538 10.4378C16.9905 9.64678 16.6088 8.70535 16.6088 7.61322ZM32.7745 7.5942C32.7745 6.50182 33.1562 5.56013 33.9195 4.76939C34.6956 3.99083 35.6251 3.60167 36.7089 3.60167C37.7803 3.60167 38.7036 3.99083 39.4792 4.76939C40.2425 5.56013 40.6244 6.50182 40.6244 7.5942C40.6244 8.699 40.2425 9.64678 39.4792 10.4378C38.7036 11.2166 37.7803 11.6055 36.7089 11.6055C35.6251 11.6055 34.6956 11.2166 33.9195 10.4378C33.1562 9.64678 32.7745 8.699 32.7745 7.5942ZM100.077 7.5942C100.077 6.50182 100.459 5.56013 101.222 4.76939C101.998 3.99083 102.928 3.60167 104.012 3.60167C105.083 3.60167 106.007 3.99083 106.782 4.76939C107.545 5.56013 107.927 6.50182 107.927 7.5942C107.927 8.699 107.545 9.64678 106.782 10.4378C106.007 11.2166 105.083 11.6055 104.012 11.6055C102.928 11.6055 101.998 11.2166 101.222 10.4378C100.459 9.64678 100.077 8.699 100.077 7.5942Z"
                                                transform="matrix(1 0 0 1 -1.4420438E-14 -1.11758394E-13)"
                                                id="Combined-Shape"
                                                fill="#010019"
                                                fillOpacity="1"
                                                fillRule="evenodd"
                                                stroke="none"
                                            ></path>
                                            <path
                                                d="M3.62539 1.84836C3.62539 2.86895 2.81377 3.69673 1.81282 3.69673C0.811613 3.69673 0 2.86895 0 1.84836C0 0.827527 0.811613 0 1.81282 0C2.81377 0 3.62539 0.827527 3.62539 1.84836"
                                                transform="translate(155.60832 11.468226)"
                                                id="Fill-23"
                                                fill="black"
                                                fillRule="evenodd"
                                                stroke="none"
                                            ></path>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                        </a>
                    </li>
                </ul>
            </div>
        </section>
    );
}
