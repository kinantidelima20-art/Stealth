import { useEffect, useId, useRef, useState } from 'react';

const HEIGHTS = [10, 26, 46, 72];
const LABELS = ['Flex 512 MiB', 'Flex 2 GiB', 'Pro 8 GiB', 'Pro 32 GiB'];
const TIERS = [9, 18, 27, 36, 45, 54, 63];
const CX = 171;
const CY = 176;
const HW = 84;
const HD = 48;
const GRID_LINES = [
    'M36.6 147.2 L221.4 252.8',
    'M120.6 252.8 L305.4 147.2',
    'M221.4 99.2 L36.6 204.8',
    'M120.6 99.2 L305.4 204.8',
];
const GUIDE =
    'M171 56 L255 104 L171 152 L87 104 Z M87 176 L171 128 L255 176 M87 176 L171 224 L255 176 M87 104V176 M255 104V176 M171 152V224 M171 56V128';

export function ComputeSizesCycle() {
    const svgRef = useRef<SVGSVGElement>(null);
    const rawId = useId().replace(/:/g, '');
    const [reduced] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    );
    const [index, setIndex] = useState(reduced ? HEIGHTS.length - 1 : 0);
    const [height, setHeight] = useState(HEIGHTS[reduced ? HEIGHTS.length - 1 : 0]);
    const stateRef = useRef({ inView: false, index: 0, from: HEIGHTS[0], to: HEIGHTS[0], startedAt: 0, raf: 0 });

    useEffect(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const state = stateRef.current;
        const tick = (now: number) => {
            const progress = Math.min(1, (now - state.startedAt) / 500);
            const value = state.from + (state.to - state.from) * progress;
            setHeight(value);
            if (progress < 1) state.raf = requestAnimationFrame(tick);
        };
        const advance = () => {
            state.index = (state.index + 1) % HEIGHTS.length;
            setIndex(state.index);
            state.from = state.to;
            state.to = HEIGHTS[state.index];
            state.startedAt = performance.now();
            cancelAnimationFrame(state.raf);
            state.raf = requestAnimationFrame(tick);
        };
        let interval = 0;
        let startTimeout = 0;
        const io = new IntersectionObserver(
            ([entry]) => {
                state.inView = entry.isIntersecting;
                if (entry.isIntersecting && !reduced && !interval && !startTimeout) {
                    startTimeout = window.setTimeout(() => {
                        startTimeout = 0;
                        interval = window.setInterval(advance, 1600);
                    }, 50);
                } else if (!entry.isIntersecting) {
                    if (interval) {
                        window.clearInterval(interval);
                        interval = 0;
                    }
                    if (startTimeout) {
                        window.clearTimeout(startTimeout);
                        startTimeout = 0;
                    }
                }
            },
            { threshold: 0.75 },
        );
        io.observe(svg.parentElement ?? svg);
        return () => {
            io.disconnect();
            if (interval) window.clearInterval(interval);
            if (startTimeout) window.clearTimeout(startTimeout);
            cancelAnimationFrame(state.raf);
        };
    }, []);

    const a = CY - height;
    const leftFace = `M${CX - HW} ${a} L${CX} ${a + HD} L${CX} ${CY + HD} L${CX - HW} ${CY} Z`;
    const rightFace = `M${CX} ${a + HD} L${CX + HW} ${a} L${CX + HW} ${CY} L${CX} ${CY + HD} Z`;
    const topFace = `M${CX} ${a - HD} L${CX + HW} ${a} L${CX} ${a + HD} L${CX - HW} ${a} Z`;

    return (
        <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 343 253"
            height="253"
            aria-hidden="true"
            className="max-h-full w-auto shrink-0 font-mono"
        >
            {GRID_LINES.map((d, i) => (
                <path key={d} stroke={`url(#${rawId}-${i})`} strokeDasharray="2.11 2.11" d={d} />
            ))}
            <defs>
                {GRID_LINES.map((_, i) => (
                    <linearGradient key={i} id={`${rawId}-${i}`} x1="0" x2="1" y1="0" y2="0">
                        <stop stopColor="#f9f9fb" />
                        <stop offset="0.05" stopColor="#b9bbc6" />
                        <stop offset="0.95" stopColor="#b9bbc6" />
                        <stop offset="1" stopColor="#f9f9fb" />
                    </linearGradient>
                ))}
            </defs>
            <path fill="#f9f9fb" stroke="#cdced6" strokeLinejoin="round" d={leftFace} />
            <path fill="#e8e8ec" stroke="#cdced6" strokeLinejoin="round" d={rightFace} />
            {TIERS.map((tier) => (
                <path
                    key={tier}
                    stroke="#cdced6"
                    strokeOpacity="0.55"
                    strokeWidth="0.75"
                    style={{ opacity: height > tier + 1 ? 1 : 0 }}
                    d={`M${CX - HW} ${CY - tier} L${CX} ${CY - tier + HD} L${CX + HW} ${CY - tier}`}
                />
            ))}
            <path fill="#fcfcfd" className="stroke-cloud" strokeLinejoin="round" d={topFace} />
            <path stroke="#b9bbc6" strokeDasharray="2.11 2.11" strokeLinejoin="round" d={GUIDE} />
            <g>
                <rect fill="#fcfcfd" height="27" stroke="#cdced6" width="118" x="112.5" y="14.5" />
                <rect className="fill-cloud" height="8" width="6" x="122" y="24" />
                <text fill="#1c2024" fontSize="10" fontWeight="500" x="136" y="31.5">
                    {LABELS[index].toUpperCase()}
                </text>
            </g>
        </svg>
    );
}
