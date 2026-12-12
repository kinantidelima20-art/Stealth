import { useEffect, useRef } from 'react';

import { ComputeSizesCycle } from './ComputeSizes';

const AUTOSCALE_DIFFS = [
    {
        i: 2,
        tag: 'path',
        attr: 'd',
        on: 'M329 290C299.884 273.723 289.923 244.886 288.026 228.938C287.696 226.166 286.205 223.611 283.781 222.226L265.312 211.667C260.288 208.795 259.881 201.704 264.544 198.276L302.561 170.333C307.224 166.906 306.818 159.814 301.794 156.942L287.909 149.005C283.521 146.496 282.53 140.597 285.858 136.793L289.511 132.617C292.838 128.812 291.847 122.913 287.459 120.405L266.132 108.213C264.08 107.04 261.613 106.834 259.395 107.652L221.537 121.605C219.319 122.423 216.852 122.217 214.8 121.044L188.395 105.95C186.244 104.721 183.645 104.557 181.357 105.507L126.014 128.489C123.746 129.431 121.17 129.279 119.029 128.076L91.149 112.417C89.614 111.558 87.842 111.221 86.099 111.458C67.35 113.964 30.738 116.934 15 111.086',
        off: 'M382.81 259.25C354.01 242.79 323.80 225.53 308.90 217.01C306.31 215.53 303.32 213.83 300.90 212.44L282.43 201.89C277.40 199.02 270.99 195.35 270.33 194.97L264.88 191.86C264.22 191.48 257.81 187.82 252.78 184.95L238.90 177.01C234.51 174.50 228.85 171.27 227.19 170.32L225.36 169.28C223.69 168.32 218.03 165.09 213.65 162.58L192.31 150.39C190.26 149.22 188.85 148.41 188.46 148.19L181.74 144.35C181.34 144.12 179.93 143.32 177.88 142.14L151.47 127.05C149.32 125.82 147.87 125.00 147.56 124.82L140.00 120.50C139.69 120.32 138.27 119.51 136.14 118.30L108.50 102.50C106.98 101.63 105.80 100.96 105.14 100.58C97.96 96.47 82.25 87.50 69.26 80.08',
    },
    {
        i: 3,
        tag: 'path',
        attr: 'd',
        on: 'M91.149 104.417L119.029 120.075C121.17 121.278 123.746 121.43 126.014 120.488L181.357 97.506C183.645 96.556 186.244 96.72 188.395 97.949L214.8 113.044C216.852 114.217 219.319 114.423 221.537 113.605L259.395 99.651C261.613 98.833 264.08 99.039 266.132 100.212L287.459 112.404C291.384 114.648 292.591 119.605 290.421 123.349C292.057 126.193 291.862 129.928 289.511 132.616L285.858 136.793C285.514 137.185 285.209 137.609 284.948 138.06C285.655 139.288 286.677 140.304 287.909 141.004L301.794 148.942C305.808 151.237 306.875 156.227 304.761 159.888C306.688 163.243 306.016 167.794 302.561 170.333L264.544 198.276C263.649 198.93 262.9 199.762 262.344 200.721C263.052 201.951 264.077 202.968 265.312 203.667L283.781 214.225C286.205 215.611 287.696 218.165 288.026 220.938C289.884 236.556 299.476 264.536 327.219 280.974C328.307 281.619 329 282.783 329 284.048C329 286.714 326.139 288.375 323.914 286.907C298.706 270.274 289.808 243.919 288.026 228.938C287.696 226.165 286.205 223.611 283.781 222.225L265.312 211.667C261.297 209.372 260.231 204.382 262.344 200.721C260.417 197.365 261.089 192.815 264.544 190.276L302.561 162.333C303.456 161.679 304.205 160.847 304.761 159.888C304.053 158.658 303.029 157.641 301.794 156.942L287.909 149.004C283.984 146.761 282.777 141.804 284.948 138.06C283.311 135.215 283.506 131.481 285.858 128.792L289.511 124.616C289.855 124.224 290.16 123.8 290.421 123.349C289.713 122.121 288.691 121.105 287.459 120.404L266.132 108.212C264.08 107.039 261.613 106.833 259.395 107.651L221.537 121.605C219.319 122.423 216.852 122.217 214.8 121.044L188.395 105.949C186.244 104.72 183.645 104.556 181.357 105.506L126.014 128.488C123.746 129.43 121.17 129.278 119.029 128.075L91.149 112.417C89.615 111.557 87.842 111.22 86.099 111.457C68.272 113.841 34.295 116.642 17.469 111.885C15.96 111.459 15 110.046 15 108.479C15 105.865 17.625 104.004 20.18 104.557C37.727 108.357 69.183 105.719 86.1 103.457C87.843 103.22 89.615 103.557 91.149 104.417',
        off: 'M108.50 94.50L136.14 110.30C138.27 111.51 139.69 112.32 140.00 112.50L147.56 116.82C147.87 117.00 149.31 117.82 151.47 119.05L177.88 134.14C179.93 135.32 181.34 136.12 181.74 136.35L188.45 140.19C188.85 140.41 190.26 141.22 192.31 142.39L213.65 154.58C217.57 156.83 222.51 159.65 224.70 160.90C228.01 162.79 231.18 164.60 232.36 165.28L234.19 166.32C234.36 166.42 234.57 166.54 234.84 166.69C236.27 167.51 237.67 168.31 238.90 169.01L252.78 176.95C256.80 179.24 261.70 182.04 263.85 183.27C267.74 185.50 271.39 187.58 271.88 187.86L277.33 190.97C277.45 191.04 277.80 191.25 278.37 191.57C279.80 192.38 281.20 193.18 282.43 193.89L300.90 204.44C303.32 205.83 306.30 207.53 308.90 209.01C323.49 217.35 352.77 234.08 381.02 250.23C382.13 250.86 383.50 251.64 384.60 252.27C379.94 257.61 379.96 257.62 377.56 256.25C350.41 240.73 322.90 225.01 308.90 217.01C306.30 215.53 303.32 213.83 300.90 212.44L282.43 201.89C278.41 199.59 273.51 196.79 271.37 195.57C267.47 193.34 263.82 191.25 263.33 190.97L257.88 187.86C257.76 187.79 257.41 187.59 256.85 187.27C255.41 186.45 254.01 185.65 252.78 184.95L238.90 177.01C234.97 174.77 230.03 171.95 227.84 170.69C224.53 168.80 221.36 166.99 220.18 166.32L218.36 165.28C218.19 165.18 217.97 165.05 217.70 164.90C216.27 164.09 214.87 163.29 213.65 162.58L192.31 150.39C190.26 149.22 188.85 148.41 188.45 148.19L181.74 144.35C181.34 144.12 179.93 143.32 177.88 142.14L151.47 127.05C149.31 125.82 147.87 125.00 147.56 124.82L140.00 120.50C139.69 120.32 138.27 119.51 136.14 118.30L108.50 102.50C106.98 101.63 105.80 100.96 105.14 100.58C98.31 96.68 83.77 88.37 71.20 81.18C70.07 80.54 68.35 79.56 66.98 78.78C64.69 77.47 64.38 77.29 66.14 78.29C78.24 85.21 91.66 92.88 98.14 96.58C98.80 96.96 99.98 97.63 101.50 98.50',
    },
    {
        i: 13,
        tag: 'g',
        attr: 'class',
        on: '[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity opacity-0',
        off: '[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity',
    },
    {
        i: 21,
        tag: 'path',
        attr: 'd',
        on: 'M126 173 v12 L206.85000000000002 138.8 L206.85000000000002 126.8 Z',
        off: 'M126 173 v12 L185.85000000000002 150.8 L185.85000000000002 138.8 Z',
    },
    {
        i: 23,
        tag: 'path',
        attr: 'd',
        on: 'M98 157 L126 173 L206.85000000000002 126.8 M126 173 v12',
        off: 'M98 157 L126 173 L185.85000000000002 138.8 M126 173 v12',
    },
    {
        i: 24,
        tag: 'path',
        attr: 'd',
        on: 'M126 173 L98 157 L178.85000000000002 110.8 L206.85000000000002 126.8 Z',
        off: 'M126 173 L98 157 L157.85000000000002 122.8 L185.85000000000002 138.8 Z',
    },
    {
        i: 25,
        tag: 'path',
        attr: 'd',
        on: 'M102.03112887414927 157 L178.85000000000002 113.10350221379959 L202.81887112585076 126.8 L126 170.6964977862004 Z',
        off: 'M102.03112887414927 157 L157.85000000000002 125.10350221379959 L181.81887112585076 138.8 L126 170.6964977862004 Z',
    },
    {
        i: 26,
        tag: 'path',
        attr: 'd',
        on: 'M101.02334665561196 157 L178.85000000000002 112.52762666034968 L203.82665334438806 126.8 L126 171.2723733396503 Z',
        off: 'M101.02334665561196 157 L157.85000000000002 124.52762666034968 L182.82665334438806 138.8 L126 171.2723733396503 Z',
    },
    {
        i: 27,
        tag: 'path',
        attr: 'd',
        on: 'M98 157 L126 173 L206.85000000000002 126.8',
        off: 'M98 157 L126 173 L185.85000000000002 138.8',
    },
    {
        i: 28,
        tag: 'path',
        attr: 'd',
        on: 'M126 185 L98 169 L98 157 L178.85000000000002 110.8 L206.85000000000002 126.8 L206.85000000000002 138.8 Z',
        off: 'M126 185 L98 169 L98 157 L157.85000000000002 122.8 L185.85000000000002 138.8 L185.85000000000002 150.8 Z',
    },
    {
        i: 29,
        tag: 'g',
        attr: 'class',
        on: '[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity opacity-0',
        off: '[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity',
    },
    {
        i: 37,
        tag: 'path',
        attr: 'd',
        on: 'M161 193 v12 L272.65 141.2 L272.65 129.2 Z',
        off: 'M161 193 v12 L220.85000000000002 170.8 L220.85000000000002 158.8 Z',
    },
    {
        i: 39,
        tag: 'path',
        attr: 'd',
        on: 'M133 177 L161 193 L272.65 129.2 M161 193 v12',
        off: 'M133 177 L161 193 L220.85000000000002 158.8 M161 193 v12',
    },
    {
        i: 40,
        tag: 'path',
        attr: 'd',
        on: 'M161 193 L133 177 L244.64999999999998 113.2 L272.65 129.2 Z',
        off: 'M161 193 L133 177 L192.85000000000002 142.8 L220.85000000000002 158.8 Z',
    },
    {
        i: 41,
        tag: 'path',
        attr: 'd',
        on: 'M137.03112887414926 177 L244.64999999999998 115.50350221379959 L268.6188711258507 129.2 L161 190.6964977862004 Z',
        off: 'M137.03112887414926 177 L192.85000000000002 145.1035022137996 L216.81887112585076 158.8 L161 190.6964977862004 Z',
    },
    {
        i: 42,
        tag: 'path',
        attr: 'd',
        on: 'M136.02334665561196 177 L244.64999999999998 114.92762666034969 L269.62665334438805 129.2 L161 191.2723733396503 Z',
        off: 'M136.02334665561196 177 L192.85000000000002 144.5276266603497 L217.82665334438806 158.8 L161 191.2723733396503 Z',
    },
    {
        i: 43,
        tag: 'path',
        attr: 'd',
        on: 'M133 177 L161 193 L272.65 129.2',
        off: 'M133 177 L161 193 L220.85000000000002 158.8',
    },
    {
        i: 44,
        tag: 'path',
        attr: 'd',
        on: 'M161 205 L133 189 L133 177 L244.64999999999998 113.2 L272.65 129.2 L272.65 141.2 Z',
        off: 'M161 205 L133 189 L133 177 L192.85000000000002 142.8 L220.85000000000002 158.8 L220.85000000000002 170.8 Z',
    },
    {
        i: 45,
        tag: 'g',
        attr: 'class',
        on: '[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity opacity-0',
        off: '[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity',
    },
    {
        i: 53,
        tag: 'path',
        attr: 'd',
        on: 'M196 213 v12 L286.65 173.2 L286.65 161.2 Z',
        off: 'M196 213 v12 L255.85000000000002 190.8 L255.85000000000002 178.8 Z',
    },
    {
        i: 55,
        tag: 'path',
        attr: 'd',
        on: 'M168 197 L196 213 L286.65 161.2 M196 213 v12',
        off: 'M168 197 L196 213 L255.85000000000002 178.8 M196 213 v12',
    },
    {
        i: 56,
        tag: 'path',
        attr: 'd',
        on: 'M196 213 L168 197 L258.65 145.2 L286.65 161.2 Z',
        off: 'M196 213 L168 197 L227.85000000000002 162.8 L255.85000000000002 178.8 Z',
    },
    {
        i: 57,
        tag: 'path',
        attr: 'd',
        on: 'M172.03112887414926 197 L258.65 147.50350221379958 L282.6188711258507 161.2 L196 210.6964977862004 Z',
        off: 'M172.03112887414926 197 L227.85000000000002 165.1035022137996 L251.81887112585076 178.8 L196 210.6964977862004 Z',
    },
    {
        i: 58,
        tag: 'path',
        attr: 'd',
        on: 'M171.02334665561196 197 L258.65 146.9276266603497 L283.62665334438805 161.2 L196 211.2723733396503 Z',
        off: 'M171.02334665561196 197 L227.85000000000002 164.5276266603497 L252.82665334438806 178.8 L196 211.2723733396503 Z',
    },
    {
        i: 59,
        tag: 'path',
        attr: 'd',
        on: 'M168 197 L196 213 L286.65 161.2',
        off: 'M168 197 L196 213 L255.85000000000002 178.8',
    },
    {
        i: 60,
        tag: 'path',
        attr: 'd',
        on: 'M196 225 L168 209 L168 197 L258.65 145.2 L286.65 161.2 L286.65 173.2 Z',
        off: 'M196 225 L168 209 L168 197 L227.85000000000002 162.8 L255.85000000000002 178.8 L255.85000000000002 190.8 Z',
    },
    {
        i: 70,
        tag: 'path',
        attr: 'd',
        on: 'M329 282C299.884 265.723 289.923 236.886 288.026 220.938C287.696 218.166 286.205 215.611 283.781 214.226L265.312 203.667C260.288 200.795 259.881 193.704 264.544 190.276L302.561 162.333C307.224 158.906 306.818 151.814 301.794 148.942L287.909 141.005C283.521 138.496 282.53 132.597 285.858 128.793L289.511 124.617C292.838 120.812 291.847 114.913 287.459 112.405L266.132 100.213C264.08 99.04 261.613 98.834 259.395 99.652L221.537 113.605C219.319 114.423 216.852 114.217 214.8 113.044L188.395 97.95C186.244 96.721 183.645 96.557 181.357 97.507L126.014 120.489C123.746 121.431 121.17 121.279 119.029 120.076L91.149 104.417C89.614 103.558 87.842 103.221 86.099 103.458C67.35 105.964 30.738 108.934 15 103.086',
        off: 'M382.81 251.25C354.01 234.79 323.80 217.53 308.90 209.01C306.31 207.53 303.32 205.83 300.90 204.44L282.43 193.89C277.40 191.02 270.99 187.35 270.33 186.97L264.88 183.86C264.22 183.48 257.81 179.82 252.78 176.95L238.90 169.01C234.51 166.50 228.85 163.27 227.19 162.32L225.36 161.28C223.69 160.32 218.03 157.09 213.65 154.58L192.31 142.39C190.26 141.22 188.85 140.41 188.46 140.19L181.74 136.35C181.34 136.12 179.93 135.32 177.88 134.14L151.47 119.05C149.32 117.82 147.87 117.00 147.56 116.82L140.00 112.50C139.69 112.32 138.27 111.51 136.14 110.30L108.50 94.50C106.98 93.63 105.80 92.96 105.14 92.58C97.96 88.47 82.25 79.50 69.26 72.08',
    },
    { i: 70, tag: 'path', attr: 'stroke', on: '#0057ff', off: '#E5484D' },
    { i: 76, tag: 'path', attr: 'fill', on: '#0057FF', off: '#d9d9e0' },
    { i: 77, tag: 'path', attr: 'fill', on: '#0132A8', off: '#b9bbc6' },
    { i: 78, tag: 'path', attr: 'stroke', on: '#061E76', off: '#8b8d98' },
    {
        i: 79,
        tag: 'g',
        attr: 'class',
        on: 'origin-center transition-transform duration-150 ease-out [transform-box:fill-box] group-hover:scale-105 translate-x-[13px] translate-y-[7px]',
        off: 'origin-center transition-transform duration-150 ease-out [transform-box:fill-box] group-hover:scale-105',
    },
] as Array<{ i: number; tag: string; attr: string; on: string | null; off: string | null }>;
const QUEUE_PATTERNS: Array<[boolean, boolean]> = [
    [false, false],
    [true, false],
    [true, true],
    [true, true],
    [true, false],
    [true, true],
    [true, false],
];

export function ScaleSection() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const cleanups: Array<() => void> = [];
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const observeOnce = (el: Element, threshold: number, fn: () => void, repeat = false) => {
            const io = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        fn();
                        if (!repeat) io.disconnect();
                    }
                },
                { threshold },
            );
            io.observe(el);
            cleanups.push(() => io.disconnect());
            return io;
        };

        // --- Expected traffic: reveal tags/lines + mask sweep (click replays) ---
        const expectedSvg = [...root.querySelectorAll('svg')].find((s) => s.textContent.includes('Predicted Traffic'));
        if (expectedSvg) {
            const groups = [...expectedSvg.querySelectorAll('g')].filter((g) =>
                (g.getAttribute('class') || '').includes('opacity-0'),
            );
            const maskRect = expectedSvg.querySelector<SVGRectElement>('mask rect');
            const gradients = [...expectedSvg.querySelectorAll('linearGradient')];
            const reveal = () => {
                groups.forEach((g) => g.classList.remove('opacity-0', 'translate-y-2'));
                maskRect?.classList.remove('-translate-x-[400px]');
                gradients.forEach((g) => {
                    const c = g.getAttribute('class') || '';
                    if (c.includes('text-[#FFEFEF]'))
                        g.setAttribute('class', c.replace('text-[#FFEFEF]', 'text-[#c7e1ff]'));
                });
            };
            const reset = () => {
                groups.forEach((g) => {
                    g.classList.add('opacity-0');
                    if ((g.getAttribute('class') || '').includes('transition-[opacity,translate]'))
                        g.classList.add('translate-y-2');
                });
                maskRect?.classList.add('-translate-x-[400px]');
                gradients.forEach((g) => {
                    const c = g.getAttribute('class') || '';
                    if (c.includes('text-[#c7e1ff]'))
                        g.setAttribute('class', c.replace('text-[#c7e1ff]', 'text-[#FFEFEF]'));
                });
            };
            if (reduced) {
                reveal();
            } else {
                observeOnce(expectedSvg.closest('div[class*="group/illustration"]') ?? expectedSvg, 0.75, () => {
                    reveal();
                });
                const card =
                    expectedSvg.closest<HTMLElement>('div[class*="group/illustration"]') ?? expectedSvg.parentElement;
                const onCardClick = () => {
                    reset();
                    requestAnimationFrame(() => requestAnimationFrame(reveal));
                };
                card?.addEventListener('click', onCardClick);
                if (card) cleanups.push(() => card.removeEventListener('click', onCardClick));
            }
        }

        // --- Autoscaling toggle (auto every 5s in view; click toggles) ---
        const autoSvg = [...root.querySelectorAll('svg')].find((s) => s.textContent.includes('Autoscaling'));
        if (autoSvg) {
            const els = [...autoSvg.querySelectorAll('path,rect,circle,g')];
            let on = false;
            let clicks = 0;
            let timeout = 0;
            let interval = 0;
            const shadowGradient = [...autoSvg.querySelectorAll('linearGradient')].find((g) =>
                (g.getAttribute('class') || '').includes('text-[#'),
            );
            const apply = (toOn: boolean) => {
                on = toOn;
                if (shadowGradient) {
                    const c = shadowGradient.getAttribute('class') || '';
                    shadowGradient.setAttribute(
                        'class',
                        toOn
                            ? c.replace('text-[#FFEFEF]', 'text-[#c7e1ff]')
                            : c.replace('text-[#c7e1ff]', 'text-[#FFEFEF]'),
                    );
                }
                for (const d of AUTOSCALE_DIFFS) {
                    const el = els[d.i];
                    if (!el || el.tagName.toLowerCase() !== d.tag.toLowerCase()) continue;
                    const value = toOn ? d.on : d.off;
                    if (value === null) el.removeAttribute(d.attr);
                    else el.setAttribute(d.attr, value);
                }
            };
            const stopTimers = () => {
                window.clearTimeout(timeout);
                if (interval) window.clearInterval(interval);
                interval = 0;
            };
            const startTimers = () => {
                stopTimers();
                timeout = window.setTimeout(
                    () => {
                        apply(!on);
                        interval = window.setInterval(() => apply(!on), 5000);
                    },
                    clicks === 0 ? 1000 : 5000,
                );
            };
            const toggleGroup = autoSvg.querySelector<SVGGElement>('g[class~="group"]');
            const onToggleClick = () => {
                clicks += 1;
                stopTimers();
                apply(!on);
                startTimers();
            };
            toggleGroup?.addEventListener('click', onToggleClick);
            cleanups.push(() => toggleGroup?.removeEventListener('click', onToggleClick));
            const io = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) startTimers();
                    else stopTimers();
                },
                { threshold: 0.75 },
            );
            io.observe(autoSvg.parentElement ?? autoSvg);
            cleanups.push(() => io.disconnect());
            cleanups.push(stopTimers);
        }

        // --- Queue worker slabs (pattern cycle 1500ms in view) ---
        const queueSvg = [...root.querySelectorAll('svg')].find(
            (s) => s.getAttribute('viewBox') === '0 0 343 253' && s !== autoSvg && !s.textContent.includes('FLEX'),
        );
        if (queueSvg) {
            const slabs = [...queueSvg.children]
                .filter((el) => el.tagName.toLowerCase() === 'g')
                .slice(-2) as SVGGElement[];
            let patternIdx = 0;
            const rafs = [0, 0];
            const animateNumber = (textEl: SVGTextElement, toOn: boolean, slabIdx: number) => {
                const tspan = textEl.querySelector('tspan');
                if (!tspan) return;
                const from = Number.parseInt(tspan.textContent.replace('ms', ''), 10) || 0;
                const to = toOn ? Math.floor(Math.random() * 600) + 200 : 0;
                const start = performance.now();
                const duration = toOn ? 500 : 200;
                cancelAnimationFrame(rafs[slabIdx]);
                const step = (now: number) => {
                    const progress = Math.min(1, (now - start) / duration);
                    tspan.textContent = `${Math.round(from + (to - from) * progress)}ms`;
                    if (progress < 1) rafs[slabIdx] = requestAnimationFrame(step);
                };
                rafs[slabIdx] = requestAnimationFrame(step);
            };
            const applyPattern = (idx: number) => {
                const pattern = QUEUE_PATTERNS[idx % QUEUE_PATTERNS.length];
                slabs.forEach((slab, si) => {
                    const onState = pattern[si];
                    const layer2 = slab.children[1] as SVGGElement | undefined;
                    const layer3 = slab.children[2] as SVGGElement | undefined;
                    layer2?.classList.toggle('motion-safe:translate-y-[16px]', !onState);
                    layer3?.classList.toggle('motion-safe:translate-y-[32px]', !onState);
                    const iconGroup = layer3?.children[layer3.children.length - 1] as SVGGElement | undefined;
                    if (iconGroup) {
                        iconGroup.classList.toggle('text-[#0057ff]', onState);
                        iconGroup.classList.toggle('text-[#80838D]', !onState);
                        const textEl = iconGroup.querySelector('text') as SVGTextElement | null;
                        if (textEl) {
                            textEl.classList.toggle('opacity-0', !onState);
                            textEl.classList.toggle('delay-300', !onState);
                            animateNumber(textEl, onState, si);
                        }
                    }
                });
            };
            let interval = 0;
            let firstTimeout = 0;
            const io = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting && !interval && !firstTimeout) {
                        firstTimeout = window.setTimeout(() => {
                            firstTimeout = 0;
                            interval = window.setInterval(() => {
                                patternIdx = (patternIdx + 1) % QUEUE_PATTERNS.length;
                                applyPattern(patternIdx);
                            }, 1500);
                        }, 250);
                    } else if (!entry.isIntersecting) {
                        if (interval) {
                            window.clearInterval(interval);
                            interval = 0;
                        }
                        if (firstTimeout) {
                            window.clearTimeout(firstTimeout);
                            firstTimeout = 0;
                        }
                    }
                },
                { threshold: 0.75 },
            );
            io.observe(queueSvg.parentElement ?? queueSvg);
            cleanups.push(() => io.disconnect());
            cleanups.push(() => {
                if (interval) window.clearInterval(interval);
                if (firstTimeout) window.clearTimeout(firstTimeout);
                rafs.forEach((id) => cancelAnimationFrame(id));
            });
        }

        return () => {
            cleanups.forEach((fn) => fn());
        };
    }, []);

    return (
        <section
            ref={rootRef}
            id="scale"
            aria-labelledby="scale-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-0 lg:pb-0"
        >
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 max-w-none">
                    <h2
                        id="scale-title"
                        className="text-xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink block"
                    >
                        <span className="block text-2xl/[1.3] tracking-[-0.02em] text-balance">
                            {'Scale from zero to enterprise.'}
                        </span>{' '}
                        <span className="mt-4 block max-w-[44rem] text-[17px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:text-current">
                            <strong className="font-medium text-ink">
                                {"You don't have to choose between cost-effective and production-ready."}
                            </strong>
                            {" Your apps scale to zero when they're quiet and scale up the moment traffic hits."}
                        </span>
                    </h2>
                </div>
            </div>
            <ul
                role="list"
                className="grid grid-cols-1 border-t md:grid-cols-2 max-md:[&>*+*]:border-t md:[&>*:nth-child(2n)]:border-l md:[&>*:nth-child(n+3)]:border-t border-rule lg:[--feature-cell-pt:2.5rem] lg:[&>li]:pb-10 [--feature-art-aspect:2/1] [--feature-art-min-height:15rem] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
            >
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem) pb-10 lg:pb-16"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>
                            {'Apps, databases, and cache '}
                            <a href="/cloud/autoscaling">{'automatically scale'}</a>
                        </strong>{' '}
                        {'with traffic, sleep when idle, and wake in a median of 500 ms.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div
                            className="pointer-events-none flex size-full items-center justify-center select-none"
                            aria-hidden="true"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 426 280"
                                height="280"
                                className="max-h-full w-auto shrink-0 font-mono"
                            >
                                <g clipPath="url(#_R_1397f_-a)">
                                    <path
                                        stroke="url(#_R_n397f_)"
                                        strokeDasharray="2.11 2.11"
                                        d="M273 269 7 117"
                                    ></path>
                                    <defs>
                                        <linearGradient id="_R_n397f_" x1="0" x2="1" y1="0" y2="0">
                                            <stop stopColor="#f9f9fb"></stop>
                                            <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                            <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#f9f9fb"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path
                                        stroke="#d9d9e0"
                                        mask="url(#_R_1397f_-f)"
                                        className="transition-[d] duration-0 ease-in-out motion-safe:duration-500"
                                        d="M382.81 259.25C354.01 242.79 323.80 225.53 308.90 217.01C306.31 215.53 303.32 213.83 300.90 212.44L282.43 201.89C277.40 199.02 270.99 195.35 270.33 194.97L264.88 191.86C264.22 191.48 257.81 187.82 252.78 184.95L238.90 177.01C234.51 174.50 228.85 171.27 227.19 170.32L225.36 169.28C223.69 168.32 218.03 165.09 213.65 162.58L192.31 150.39C190.26 149.22 188.85 148.41 188.46 148.19L181.74 144.35C181.34 144.12 179.93 143.32 177.88 142.14L151.47 127.05C149.32 125.82 147.87 125.00 147.56 124.82L140.00 120.50C139.69 120.32 138.27 119.51 136.14 118.30L108.50 102.50C106.98 101.63 105.80 100.96 105.14 100.58C97.96 96.47 82.25 87.50 69.26 80.08"
                                    ></path>
                                    <path
                                        fill="url(#_R_1397f_-d)"
                                        mask="url(#_R_1397f_-f)"
                                        className="transition-[d] duration-0 ease-in-out motion-safe:duration-500"
                                        d="M108.50 94.50L136.14 110.30C138.27 111.51 139.69 112.32 140.00 112.50L147.56 116.82C147.87 117.00 149.31 117.82 151.47 119.05L177.88 134.14C179.93 135.32 181.34 136.12 181.74 136.35L188.45 140.19C188.85 140.41 190.26 141.22 192.31 142.39L213.65 154.58C217.57 156.83 222.51 159.65 224.70 160.90C228.01 162.79 231.18 164.60 232.36 165.28L234.19 166.32C234.36 166.42 234.57 166.54 234.84 166.69C236.27 167.51 237.67 168.31 238.90 169.01L252.78 176.95C256.80 179.24 261.70 182.04 263.85 183.27C267.74 185.50 271.39 187.58 271.88 187.86L277.33 190.97C277.45 191.04 277.80 191.25 278.37 191.57C279.80 192.38 281.20 193.18 282.43 193.89L300.90 204.44C303.32 205.83 306.30 207.53 308.90 209.01C323.49 217.35 352.77 234.08 381.02 250.23C382.13 250.86 383.50 251.64 384.60 252.27C379.94 257.61 379.96 257.62 377.56 256.25C350.41 240.73 322.90 225.01 308.90 217.01C306.30 215.53 303.32 213.83 300.90 212.44L282.43 201.89C278.41 199.59 273.51 196.79 271.37 195.57C267.47 193.34 263.82 191.25 263.33 190.97L257.88 187.86C257.76 187.79 257.41 187.59 256.85 187.27C255.41 186.45 254.01 185.65 252.78 184.95L238.90 177.01C234.97 174.77 230.03 171.95 227.84 170.69C224.53 168.80 221.36 166.99 220.18 166.32L218.36 165.28C218.19 165.18 217.97 165.05 217.70 164.90C216.27 164.09 214.87 163.29 213.65 162.58L192.31 150.39C190.26 149.22 188.85 148.41 188.45 148.19L181.74 144.35C181.34 144.12 179.93 143.32 177.88 142.14L151.47 127.05C149.31 125.82 147.87 125.00 147.56 124.82L140.00 120.50C139.69 120.32 138.27 119.51 136.14 118.30L108.50 102.50C106.98 101.63 105.80 100.96 105.14 100.58C98.31 96.68 83.77 88.37 71.20 81.18C70.07 80.54 68.35 79.56 66.98 78.78C64.69 77.47 64.38 77.29 66.14 78.29C78.24 85.21 91.66 92.88 98.14 96.58C98.80 96.96 99.98 97.63 101.50 98.50"
                                    ></path>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500">
                                        <path fill="#e8e8ec" d="M91 153 v12 L126 145 L126 133 Z"></path>
                                        <path fill="#fcfcfd" d="M91 165 L91 153 L63 137 L63 149 Z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M63 137 L91 153 L126 133 M91 153 v12"
                                        ></path>
                                        <path fill="#fcfcfd" d="M91 153 L63 137 L98 117 L126 133 Z"></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="4"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M67.03112887414927 137 L98 119.30350221379959 L121.96887112585073 133 L91 150.6964977862004 Z"
                                        ></path>
                                        <path
                                            stroke="#fcfcfd"
                                            strokeWidth="3"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M66.02334665561196 137 L98 118.72762666034969 L122.97665334438804 133 L91 151.2723733396503 Z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M63 137 L91 153 L126 133"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M91 165 L63 149 L63 137 L98 117 L126 133 L126 145 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity">
                                        <path fill="#f9c6c6" d="M185.5 139 v12 L206.5 139 L206.5 127 Z"></path>
                                        <path fill="#ffe5e5" d="M185.5 151 L185.5 139 L157.5 123 L157.5 135 Z"></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M157.5 123 L185.5 139 L206.5 127 M185.5 139 v12"
                                        ></path>
                                        <path fill="#ffe5e5" d="M185.5 139 L157.5 123 L178.5 111 L206.5 127 Z"></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M157.5 123 L185.5 139 L206.5 127"
                                        ></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M185.5 151 L157.5 135 L157.5 123 L178.5 111 L206.5 127 L206.5 139 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500">
                                        <path
                                            fill="#e8e8ec"
                                            d="M126 173 v12 L185.85000000000002 150.8 L185.85000000000002 138.8 Z"
                                        ></path>
                                        <path fill="#fcfcfd" d="M126 185 L126 173 L98 157 L98 169 Z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M98 157 L126 173 L185.85000000000002 138.8 M126 173 v12"
                                        ></path>
                                        <path
                                            fill="#fcfcfd"
                                            d="M126 173 L98 157 L157.85000000000002 122.8 L185.85000000000002 138.8 Z"
                                        ></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="4"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M102.03112887414927 157 L157.85000000000002 125.10350221379959 L181.81887112585076 138.8 L126 170.6964977862004 Z"
                                        ></path>
                                        <path
                                            stroke="#fcfcfd"
                                            strokeWidth="3"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M101.02334665561196 157 L157.85000000000002 124.52762666034968 L182.82665334438806 138.8 L126 171.2723733396503 Z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M98 157 L126 173 L185.85000000000002 138.8"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M126 185 L98 169 L98 157 L157.85000000000002 122.8 L185.85000000000002 138.8 L185.85000000000002 150.8 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity">
                                        <path fill="#f9c6c6" d="M220.5 159 v12 L272.3 141.4 L272.3 129.4 Z"></path>
                                        <path fill="#ffe5e5" d="M220.5 171 L220.5 159 L192.5 143 L192.5 155 Z"></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M192.5 143 L220.5 159 L272.3 129.4 M220.5 159 v12"
                                        ></path>
                                        <path
                                            fill="#ffe5e5"
                                            d="M220.5 159 L192.5 143 L244.3 113.4 L272.3 129.4 Z"
                                        ></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M192.5 143 L220.5 159 L272.3 129.4"
                                        ></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M220.5 171 L192.5 155 L192.5 143 L244.3 113.4 L272.3 129.4 L272.3 141.4 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500">
                                        <path
                                            fill="#e8e8ec"
                                            d="M161 193 v12 L220.85000000000002 170.8 L220.85000000000002 158.8 Z"
                                        ></path>
                                        <path fill="#fcfcfd" d="M161 205 L161 193 L133 177 L133 189 Z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M133 177 L161 193 L220.85000000000002 158.8 M161 193 v12"
                                        ></path>
                                        <path
                                            fill="#fcfcfd"
                                            d="M161 193 L133 177 L192.85000000000002 142.8 L220.85000000000002 158.8 Z"
                                        ></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="4"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M137.03112887414926 177 L192.85000000000002 145.1035022137996 L216.81887112585076 158.8 L161 190.6964977862004 Z"
                                        ></path>
                                        <path
                                            stroke="#fcfcfd"
                                            strokeWidth="3"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M136.02334665561196 177 L192.85000000000002 144.5276266603497 L217.82665334438806 158.8 L161 191.2723733396503 Z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M133 177 L161 193 L220.85000000000002 158.8"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M161 205 L133 189 L133 177 L192.85000000000002 142.8 L220.85000000000002 158.8 L220.85000000000002 170.8 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500 transition-opacity">
                                        <path fill="#f9c6c6" d="M255.5 179 v12 L286.3 173.4 L286.3 161.4 Z"></path>
                                        <path fill="#ffe5e5" d="M255.5 191 L255.5 179 L227.5 163 L227.5 175 Z"></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M227.5 163 L255.5 179 L286.3 161.4 M255.5 179 v12"
                                        ></path>
                                        <path
                                            fill="#ffe5e5"
                                            d="M255.5 179 L227.5 163 L258.3 145.4 L286.3 161.4 Z"
                                        ></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M227.5 163 L255.5 179 L286.3 161.4"
                                        ></path>
                                        <path
                                            stroke="#e5484d"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M255.5 191 L227.5 175 L227.5 163 L258.3 145.4 L286.3 161.4 L286.3 173.4 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500">
                                        <path
                                            fill="#e8e8ec"
                                            d="M196 213 v12 L255.85000000000002 190.8 L255.85000000000002 178.8 Z"
                                        ></path>
                                        <path fill="#fcfcfd" d="M196 225 L196 213 L168 197 L168 209 Z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M168 197 L196 213 L255.85000000000002 178.8 M196 213 v12"
                                        ></path>
                                        <path
                                            fill="#fcfcfd"
                                            d="M196 213 L168 197 L227.85000000000002 162.8 L255.85000000000002 178.8 Z"
                                        ></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="4"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M172.03112887414926 197 L227.85000000000002 165.1035022137996 L251.81887112585076 178.8 L196 210.6964977862004 Z"
                                        ></path>
                                        <path
                                            stroke="#fcfcfd"
                                            strokeWidth="3"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M171.02334665561196 197 L227.85000000000002 164.5276266603497 L252.82665334438806 178.8 L196 211.2723733396503 Z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M168 197 L196 213 L255.85000000000002 178.8"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M196 225 L168 209 L168 197 L227.85000000000002 162.8 L255.85000000000002 178.8 L255.85000000000002 190.8 Z"
                                        ></path>
                                    </g>
                                    <g className="[&_path]:transition-[d] [&_path]:duration-0 [&_path]:ease-in-out motion-safe:[&_path]:duration-500">
                                        <path fill="#e8e8ec" d="M231 233 v12 L246.4 236.2 L246.4 224.2 Z"></path>
                                        <path fill="#fcfcfd" d="M231 245 L231 233 L203 217 L203 229 Z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M203 217 L231 233 L246.4 224.2 M231 233 v12"
                                        ></path>
                                        <path fill="#fcfcfd" d="M231 233 L203 217 L218.4 208.2 L246.4 224.2 Z"></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="4"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M207.03112887414926 217 L218.4 210.50350221379958 L242.36887112585072 224.2 L231 230.6964977862004 Z"
                                        ></path>
                                        <path
                                            stroke="#fcfcfd"
                                            strokeWidth="3"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M206.02334665561196 217 L218.4 209.9276266603497 L243.37665334438805 224.2 L231 231.2723733396503 Z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M203 217 L231 233 L246.4 224.2"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            fill="none"
                                            d="M231 245 L203 229 L203 217 L218.4 208.2 L246.4 224.2 L246.4 236.2 Z"
                                        ></path>
                                    </g>
                                    <path
                                        stroke="#E5484D"
                                        mask="url(#_R_1397f_-f)"
                                        className="transition-[stroke,d] duration-0 ease-in-out motion-safe:duration-500"
                                        d="M382.81 251.25C354.01 234.79 323.80 217.53 308.90 209.01C306.31 207.53 303.32 205.83 300.90 204.44L282.43 193.89C277.40 191.02 270.99 187.35 270.33 186.97L264.88 183.86C264.22 183.48 257.81 179.82 252.78 176.95L238.90 169.01C234.51 166.50 228.85 163.27 227.19 162.32L225.36 161.28C223.69 160.32 218.03 157.09 213.65 154.58L192.31 142.39C190.26 141.22 188.85 140.41 188.46 140.19L181.74 136.35C181.34 136.12 179.93 135.32 177.88 134.14L151.47 119.05C149.32 117.82 147.87 117.00 147.56 116.82L140.00 112.50C139.69 112.32 138.27 111.51 136.14 110.30L108.50 94.50C106.98 93.63 105.80 92.96 105.14 92.58C97.96 88.47 82.25 79.50 69.26 72.08"
                                    ></path>
                                    <g className="group" pointer-events="all">
                                        <path fill="#e8e8ec" d="m378 103-14 8v32l14-8z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            d="m364 143 7-4 3.5-2 3.5-2v-32L245 27l-14 8v32zM231 35l133 76m14-8-3.5 2-3.5 2-7 4m0 0v32"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            d="m245 27-14 8v32l133 76 14-8v-32z"
                                        ></path>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#60646c"
                                            font-size="12"
                                            letter-spacing="0"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                            transform="matrix(.86603 .5 0 1 240 47.902)"
                                        >
                                            <tspan x="0" y="12.647">
                                                {'Autoscaling'}
                                            </tspan>
                                        </text>
                                        <g className="*:transition-colors *:duration-150 *:ease-out">
                                            <path
                                                fill="#d9d9e0"
                                                d="m348 124.25-19.5-11.5 10-6 13 8 1 3c.167 1.167.3 3.8-.5 5s-3 1.5-4 1.5"
                                            ></path>
                                            <path
                                                fill="#b9bbc6"
                                                d="m325.5 110.25 2.5 2.5 10.5-6-6-3.5-7.5 4.5zm6.5-7-7 4v-1l.5-1.5 1.5-2 3-.5z"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M325 107.768v-1.625c0-3.072 3.318-4.997 5.985-3.473l1.348.77M353 119.999v.358c0 3.071-3.318 4.997-5.985 3.473l-18.992-10.853a6 6 0 0 1-3.023-5.209m0 0 7.333-4.328m-4.31 9.537 10.561-5.965m8.431 16.818 5.985-3.831m-14.416-12.987 11.393 6.51a6 6 0 0 1 3.023 5.21v1.267m-14.416-12.987-6.251-3.572"
                                            ></path>
                                        </g>
                                        <g className="origin-center transition-transform duration-150 ease-out [transform-box:fill-box] group-hover:scale-105">
                                            <circle
                                                cx="8"
                                                cy="8"
                                                r="8"
                                                fill="#fcfcfd"
                                                stroke="#b9bbc6"
                                                transform="matrix(.86603 .5 0 1 323 99)"
                                            ></circle>
                                            <path
                                                fill="#f9f9fb"
                                                stroke="#b9bbc6"
                                                d="M325.029 102.516c1.353-.781 3.126-.538 4.899.485l3.464-2c-1.773-1.023-3.546-1.266-4.899-.485z"
                                            ></path>
                                            <path
                                                fill="#e8e8ec"
                                                stroke="#b9bbc6"
                                                d="M336.856 115c0-4.418-3.102-9.791-6.928-12l3.464-2c3.826 2.209 6.928 7.582 6.928 12z"
                                            ></path>
                                            <path
                                                fill="#f9f9fb"
                                                stroke="#b9bbc6"
                                                d="M334.828 119.485c1.353-.781 2.029-2.438 2.029-4.485l3.464-2c0 2.047-.676 3.704-2.029 4.485z"
                                            ></path>
                                        </g>
                                    </g>
                                </g>
                                <defs>
                                    <linearGradient
                                        id="_R_1397f_-c"
                                        x1="210.5"
                                        x2="204"
                                        y1="153"
                                        y2="164.5"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop stopColor="#ffefef"></stop>
                                        <stop offset="1" stopColor="#fcfcfd" stopOpacity="0"></stop>
                                    </linearGradient>
                                    <linearGradient
                                        id="_R_1397f_-d"
                                        x1="292.5"
                                        x2="223"
                                        y1="118.5"
                                        y2="238.5"
                                        gradientUnits="userSpaceOnUse"
                                        className="transition-colors duration-500 ease-in-out text-[#FFEFEF]"
                                    >
                                        <stop stopColor="currentColor"></stop>
                                        <stop offset="1" stopColor="#fcfcfd" stopOpacity="0"></stop>
                                    </linearGradient>
                                    <linearGradient
                                        id="_R_1397f_-e"
                                        x1="15"
                                        y1="52"
                                        x2="372"
                                        y2="256"
                                        gradientUnits="userSpaceOnUse"
                                    >
                                        <stop offset="0.13" stopColor="#fff" stopOpacity="0"></stop>
                                        <stop offset="0.19" stopColor="#fff"></stop>
                                        <stop offset="0.8" stopColor="#fff"></stop>
                                        <stop offset="0.92" stopColor="#fff" stopOpacity="0"></stop>
                                    </linearGradient>
                                    <mask
                                        id="_R_1397f_-f"
                                        maskUnits="userSpaceOnUse"
                                        x="0"
                                        y="0"
                                        width="426"
                                        height="280"
                                    >
                                        <rect width="426" height="280" fill="url(#_R_1397f_-e)"></rect>
                                    </mask>
                                    <clipPath id="_R_1397f_-a">
                                        <path fill="#fff" d="M0 0h426v280H0z"></path>
                                    </clipPath>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem) pb-10 lg:pb-16"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>
                            <a href="/cloud/managed-queues">{'Managed worker queues'}</a>
                            {' that automatically scale'}
                        </strong>{' '}
                        {
                            'based on demand and cost nothing when idle. Works with Laravel queues, Sidekiq, Celery, Bull, and more.'
                        }
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div
                            className="pointer-events-none flex size-full items-center justify-center select-none"
                            aria-hidden="true"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 343 253"
                                height="253"
                                className="max-h-full w-auto shrink-0 font-mono"
                            >
                                <path stroke="url(#_R_3597f_)" strokeDasharray="2.11 2.11" d="m133 197 126-72"></path>
                                <defs>
                                    <linearGradient id="_R_3597f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_5597f_)" strokeDasharray="2.11 2.11" d="M343 197 84 49"></path>
                                <defs>
                                    <linearGradient id="_R_5597f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_7597f_)" strokeDasharray="2.11 2.11" d="m84 169 126-72"></path>
                                <defs>
                                    <linearGradient id="_R_7597f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_9597f_)" strokeDasharray="2.11 2.11" d="M266 249 0 97"></path>
                                <defs>
                                    <linearGradient id="_R_9597f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_b597f_)" strokeDasharray="2.11 2.11" d="m203 253 140-80"></path>
                                <defs>
                                    <linearGradient id="_R_b597f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <g transform="translate(-133 -76)">
                                    <g>
                                        <path fill="#e8e8ec" d="m322 184.998-84 48v-16l84-47.889z"></path>
                                        <path fill="#f9f9fb" d="m154 184.998 84 48v-16l-84-47.889z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="m238 217-84-48 84-48 84 48zm0 0v16"
                                        ></path>
                                    </g>
                                    <g className="transition-transform duration-500 ease-in-out motion-safe:translate-y-[16px]">
                                        <path fill="#e8e8ec" d="m322 168.998-84 48v-16l84-47.889z"></path>
                                        <path fill="#f9f9fb" d="m154 168.998 84 48v-16l-84-47.889z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="m238 217-84-48v-16l84-48 84 48v16z"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="M154 169v-16m84-48 84 48v16"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="m238 201-84-48 84-48 84 48zm0 0v16"
                                        ></path>
                                    </g>
                                    <g className="transition-transform duration-500 ease-in-out motion-safe:translate-y-[32px]">
                                        <path
                                            fill="#000"
                                            d="M288.707 145.707a1 1 0 0 0 0-1.414l-6.364-6.364a.999.999 0 1 0-1.414 1.414l5.657 5.657-5.657 5.657a.999.999 0 1 0 1.414 1.414zM188 145v1h100v-2H188z"
                                        ></path>
                                        <path fill="#e8e8ec" d="m322 152.998-84 48v-16l84-47.889z"></path>
                                        <path fill="#f9f9fb" d="m154 152.998 84 48v-16l-84-47.889z"></path>
                                        <path fill="#fcfcfd" d="m238 185-84-48 84-48 84 48z"></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="6"
                                            d="M234.527 94.44a7 7 0 0 1 6.946 0l66.883 38.219c3.359 1.92 3.359 6.762 0 8.682l-66.883 38.22a7 7 0 0 1-6.946 0l-66.883-38.22c-3.359-1.92-3.359-6.762 0-8.682z"
                                        ></path>
                                        <path
                                            stroke="#f9f9fb"
                                            strokeWidth="5"
                                            d="M234.279 94.006a7.5 7.5 0 0 1 7.442 0l66.883 38.219c3.695 2.111 3.695 7.439 0 9.55l-66.883 38.219a7.5 7.5 0 0 1-7.442 0l-66.883-38.219c-3.695-2.111-3.695-7.439 0-9.55z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            d="m238 185-84-48 84-48 84 48zm0 0v16"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            d="m238 201-84-48v-16l84-48 84 48v16z"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            strokeLinecap="square"
                                            d="m154 153v-16l84-48 84 48v16"
                                        ></path>
                                        <g className="transition-colors duration-500 ease-in-out text-[#80838D]">
                                            <rect
                                                width="30.35"
                                                height="20.595"
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2.5"
                                                rx="2"
                                                transform="matrix(.86603 .5 -.86603 .5 234 124)"
                                            ></rect>
                                            <path
                                                fill="currentColor"
                                                d="m226.165 128.523-1.083-.625-2.165 1.25 1.082.625 1.083-.625zm3.467 4.502 1.082.625 2.165-1.25-1.082-.625-1.083.625zm-4.55-3.877-1.083.625 5.633 3.252 1.082-.625 1.083-.625-5.632-3.252zm13.733 2.711v-.883h-3.062v.883zm-9.04 3.452h-1.531v1.768h1.531zm7.509.884v.884c.846 0 1.531-.396 1.531-.884zm0-4.336h-1.531v4.336h3.062v-4.336zm0 4.336v-.884h-7.509v1.768h7.509zm7.185 2.899-1.082-.625-2.165 1.25 1.082.625 1.083-.625zm5.814 5.856 1.083.625 2.165-1.25-1.083-.625-1.082.625zm-6.896-5.231-1.083.625 7.979 4.606 1.083-.625 1.082-.625-7.979-4.606z"
                                            ></path>
                                            <circle
                                                cx="3.252"
                                                cy="3.252"
                                                r="3.252"
                                                fill="currentColor"
                                                transform="matrix(.86603 .5 -.86603 .5 295.631 134)"
                                            ></circle>
                                            <text
                                                xmlSpace="preserve"
                                                fill="#60646c"
                                                font-size="13"
                                                letter-spacing="0"
                                                text-anchor="end"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                transform="matrix(.86603 .5 -.86603 .5 236.123 158)"
                                                className="transition-opacity duration-300 ease-in-out opacity-0 delay-300"
                                            >
                                                <tspan x="14" y="11.05">
                                                    {'0ms'}
                                                </tspan>
                                            </text>
                                        </g>
                                    </g>
                                    <path
                                        stroke="#8b8d98"
                                        strokeLinecap="square"
                                        strokeLinejoin="round"
                                        d="M322 169v16L238 233 154 185v-16"
                                    ></path>
                                </g>
                                <g>
                                    <g>
                                        <path fill="#e8e8ec" d="m322 184.998-84 48v-16l84-47.889z"></path>
                                        <path fill="#f9f9fb" d="m154 184.998 84 48v-16l-84-47.889z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="m238 217-84-48 84-48 84 48zm0 0v16"
                                        ></path>
                                    </g>
                                    <g className="transition-transform duration-500 ease-in-out motion-safe:translate-y-[16px]">
                                        <path fill="#e8e8ec" d="m322 168.998-84 48v-16l84-47.889z"></path>
                                        <path fill="#f9f9fb" d="m154 168.998 84 48v-16l-84-47.889z"></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="m238 217-84-48v-16l84-48 84 48v16z"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="M154 169v-16m84-48 84 48v16"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinecap="square"
                                            strokeLinejoin="round"
                                            d="m238 201-84-48 84-48 84 48zm0 0v16"
                                        ></path>
                                    </g>
                                    <g className="transition-transform duration-500 ease-in-out motion-safe:translate-y-[32px]">
                                        <path
                                            fill="#000"
                                            d="M288.707 145.707a1 1 0 0 0 0-1.414l-6.364-6.364a.999.999 0 1 0-1.414 1.414l5.657 5.657-5.657 5.657a.999.999 0 1 0 1.414 1.414zM188 145v1h100v-2H188z"
                                        ></path>
                                        <path fill="#e8e8ec" d="m322 152.998-84 48v-16l84-47.889z"></path>
                                        <path fill="#f9f9fb" d="m154 152.998 84 48v-16l-84-47.889z"></path>
                                        <path fill="#fcfcfd" d="m238 185-84-48 84-48 84 48z"></path>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="6"
                                            d="M234.527 94.44a7 7 0 0 1 6.946 0l66.883 38.219c3.359 1.92 3.359 6.762 0 8.682l-66.883 38.22a7 7 0 0 1-6.946 0l-66.883-38.22c-3.359-1.92-3.359-6.762 0-8.682z"
                                        ></path>
                                        <path
                                            stroke="#f9f9fb"
                                            strokeWidth="5"
                                            d="M234.279 94.006a7.5 7.5 0 0 1 7.442 0l66.883 38.219c3.695 2.111 3.695 7.439 0 9.55l-66.883 38.219a7.5 7.5 0 0 1-7.442 0l-66.883-38.219c-3.695-2.111-3.695-7.439 0-9.55z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            d="m238 185-84-48 84-48 84 48zm0 0v16"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            d="m238 201-84-48v-16l84-48 84 48v16z"
                                        ></path>
                                        <path
                                            stroke="#8b8d98"
                                            strokeLinejoin="round"
                                            strokeLinecap="square"
                                            d="m154 153v-16l84-48 84 48v16"
                                        ></path>
                                        <g className="transition-colors duration-500 ease-in-out text-[#80838D]">
                                            <rect
                                                width="30.35"
                                                height="20.595"
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2.5"
                                                rx="2"
                                                transform="matrix(.86603 .5 -.86603 .5 234 124)"
                                            ></rect>
                                            <path
                                                fill="currentColor"
                                                d="m226.165 128.523-1.083-.625-2.165 1.25 1.082.625 1.083-.625zm3.467 4.502 1.082.625 2.165-1.25-1.082-.625-1.083.625zm-4.55-3.877-1.083.625 5.633 3.252 1.082-.625 1.083-.625-5.632-3.252zm13.733 2.711v-.883h-3.062v.883zm-9.04 3.452h-1.531v1.768h1.531zm7.509.884v.884c.846 0 1.531-.396 1.531-.884zm0-4.336h-1.531v4.336h3.062v-4.336zm0 4.336v-.884h-7.509v1.768h7.509zm7.185 2.899-1.082-.625-2.165 1.25 1.082.625 1.083-.625zm5.814 5.856 1.083.625 2.165-1.25-1.083-.625-1.082.625zm-6.896-5.231-1.083.625 7.979 4.606 1.083-.625 1.082-.625-7.979-4.606z"
                                            ></path>
                                            <circle
                                                cx="3.252"
                                                cy="3.252"
                                                r="3.252"
                                                fill="currentColor"
                                                transform="matrix(.86603 .5 -.86603 .5 295.631 134)"
                                            ></circle>
                                            <text
                                                xmlSpace="preserve"
                                                fill="#60646c"
                                                font-size="13"
                                                letter-spacing="0"
                                                text-anchor="end"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                transform="matrix(.86603 .5 -.86603 .5 236.123 158)"
                                                className="transition-opacity duration-300 ease-in-out opacity-0 delay-300"
                                            >
                                                <tspan x="14" y="11.05">
                                                    {'0ms'}
                                                </tspan>
                                            </text>
                                        </g>
                                    </g>
                                    <path
                                        stroke="#8b8d98"
                                        strokeLinecap="square"
                                        strokeLinejoin="round"
                                        d="M322 169v16L238 233 154 185v-16"
                                    ></path>
                                </g>
                            </svg>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem) pb-10 lg:pb-16"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Scale for expected traffic.'}</strong>{' '}
                        <a href="https://laravel.com/cloud/docs/compute#scheduled-autoscaling" target="_blank">
                            {'Pre-warm capacity'}
                        </a>{' '}
                        {'ahead of a sale, launch, or nightly batch.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div
                            className="group/illustration relative size-full"
                            style={
                                {
                                    '--duration': '2000ms',
                                    '--scale-delay': '250ms',
                                    '--predicted-delay': '1000ms',
                                } as React.CSSProperties
                            }
                            aria-hidden="true"
                        >
                            <div className="relative flex size-full items-center justify-center mask-x-from-[calc(100%-var(--padding-x))] px-(--padding-x)">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 322 233"
                                    height="233"
                                    className="pointer-events-none max-h-full w-auto shrink-0 overflow-visible font-mono select-none max-sm:-translate-y-3 max-sm:scale-95"
                                >
                                    <g transform="translate(-.4 0)">
                                        <path
                                            stroke="url(#_R_2n797f_)"
                                            strokeDasharray="2.11 2.11"
                                            d="m343.166 129-161-92"
                                        ></path>
                                        <defs>
                                            <linearGradient id="_R_2n797f_" x1="0" x2="1" y1="0" y2="0">
                                                <stop stopColor="#f9f9fb"></stop>
                                                <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                                <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                                <stop offset="1" stopColor="#f9f9fb"></stop>
                                            </linearGradient>
                                        </defs>
                                        <path
                                            stroke="url(#_R_4n797f_)"
                                            strokeDasharray="2.11 2.11"
                                            d="m-20.834 177 252-144"
                                        ></path>
                                        <defs>
                                            <linearGradient id="_R_4n797f_" x1="0" x2="1" y1="0" y2="0">
                                                <stop stopColor="#f9f9fb"></stop>
                                                <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                                <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                                <stop offset="1" stopColor="#f9f9fb"></stop>
                                            </linearGradient>
                                        </defs>
                                        <path
                                            stroke="url(#_R_6n797f_)"
                                            strokeDasharray="2.11 2.11"
                                            d="m140.166 245-161-92"
                                        ></path>
                                        <defs>
                                            <linearGradient id="_R_6n797f_" x1="0" x2="1" y1="0" y2="0">
                                                <stop stopColor="#f9f9fb"></stop>
                                                <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                                <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                                <stop offset="1" stopColor="#f9f9fb"></stop>
                                            </linearGradient>
                                        </defs>
                                        <path
                                            stroke="url(#_R_8n797f_)"
                                            strokeDasharray="2.11 2.11"
                                            d="m98.666 245 244.5-140"
                                        ></path>
                                        <defs>
                                            <linearGradient id="_R_8n797f_" x1="0" x2="1" y1="0" y2="0">
                                                <stop stopColor="#f9f9fb"></stop>
                                                <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                                <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                                <stop offset="1" stopColor="#f9f9fb"></stop>
                                            </linearGradient>
                                        </defs>
                                    </g>
                                    <g>
                                        <path fill="#f0f0f3" d="M119 217v16l197-112.5 6-3.5v-16z"></path>
                                        <path fill="#f9f9fb" d="M119 217v16.046L6 168.5 0 165v-16z"></path>
                                        <path
                                            fill="#fcfcfd"
                                            d="M113.046 213.598 6.078 152.473c-2.688-1.536-2.688-5.41 0-6.946L197.046 36.402a12 12 0 0 1 11.908 0l106.968 61.125c2.688 1.536 2.688 5.41 0 6.946L124.954 213.598a12 12 0 0 1-11.908 0"
                                        ></path>
                                        <mask
                                            id="_R_1797f_-b"
                                            width="302"
                                            height="182"
                                            x="10"
                                            y="34"
                                            maskUnits="userSpaceOnUse"
                                            style={{ maskType: 'alpha' } as React.CSSProperties}
                                        >
                                            <path
                                                fill="#11181c"
                                                d="m114.039 214.165-98.845-56.483c-6.718-3.839-6.718-13.525 0-17.364L198.04 35.835a10 10 0 0 1 9.922 0l98.845 56.483c6.718 3.838 6.718 13.525 0 17.364L123.961 214.165a10 10 0 0 1-9.922 0"
                                            ></path>
                                        </mask>
                                        <g mask="url(#_R_1797f_-b)">
                                            <path
                                                fill="url(#_R_1797f_-lines)"
                                                d="M-47.945-167-332.001-3l692.82 400 284.056-164z"
                                            ></path>
                                            <g mask="url(#_R_1797f_-reveal)">
                                                <path
                                                    fill="url(#_R_1797f_-c)"
                                                    d="m139.884 149-112.15 64.75 69.282 40L379.773 90.5l-69.282-40L181.453 125l-44.167-25.5-41.57 24z"
                                                ></path>
                                                <path
                                                    fill="url(#_R_1797f_-d)"
                                                    fillOpacity="0.5"
                                                    d="m81.873 211.226-.516 2.322c-.115.518-.715.957-1.56 1.143l-14.019 3.071a2.9 2.9 0 0 0-.99.402l-6.698 4.516a2.8 2.8 0 0 1-.783.35l-5.4 1.529c-1.509.427-1.842 1.584-.654 2.27L98.314 254c.957.552 2.508.552 3.465 0l278.86-161c.956-.552.956-1.448 0-2l-51.901-29.965c-.771-.445-1.958-.542-2.913-.238l-2.735.869c-.729.232-1.204.661-1.262 1.14l-.466 3.847-.344 2.837c-.11.909-1.693 1.594-3.267 1.529-2.783-.115-6.136-.117-6.594-.382-.601-.347-4.572.936-5.998 1.223-.224.045-.454.082-.671.138l-5.018 1.282a5 5 0 0 1-1.219.135c-1.615-.002-4.618.167-6.243.266-.71.044-1.345.267-1.745.609l-2.54 2.168a1.2 1.2 0 0 0-.376.524l-1.238 3.697a1 1 0 0 1-.165.304l-1.914 2.497c-.368.48-1.164.802-2.069.839l-4.912.198c-.977.04-1.82.411-2.142.945l-1.572 2.603a.9.9 0 0 0-.131.367l-.515 4.249a.8.8 0 0 0 .035.353l1.515 4.774c.204.643-.383 1.283-1.418 1.548l-4.163 1.064-5.063 1.294c-.557.142-1.002.399-1.249.721l-2.056 2.682a1.7 1.7 0 0 1-.508.428l-3.557 2.053a3 3 0 0 1-.926.336l-5.812 1.17-5.87.902c-.571.088-1.067.292-1.398.575l-2.815 2.403a1.4 1.4 0 0 0-.211.22l-2.351 3.066a1.7 1.7 0 0 1-.508.428l-3.631 2.096a3 3 0 0 1-.74.293l-5.002 1.278a4 4 0 0 1-1.066.121l-8.041-.141a4 4 0 0 1-.439-.03l-7.209-.892c-1.673-.207-3.189.615-2.935 1.592l.589 2.274c.212.816-.826 1.563-2.251 1.62l-5.35.216-6.879-.12c-1.137-.019-2.148.415-2.441 1.05l-.965 2.092c-.208.453-.792.817-1.558.972l-5.255 1.06a4.23 4.23 0 0 1-2.164-.138c-2.038-.712-6.803-2.27-11.403-2.993-4.034-.635-8.364-1.26-11.767-2.39-5.565-1.847-9.923-2.165-13.914-3.904-5.364-2.338-11.997-7.154-14.816-5.526-2.216 1.279 1.715 4.29 4.517 6.574 1.957 1.595 2.336 4.465 5.455 6.34 3.635 2.184 9.27 6.698 13.361 8.815 6.765 3.501 11.432 4.53 11.511 7.706.04 1.596-.114 2.807.244 3.932a.8.8 0 0 1 .041.368c-.186 1.28-1.166 4.067-.537 4.43.316.182.108 1.19-.06 2.271-.183 1.17-2.603 3.038-4.621 3.188l-2.633.195-7.819.315a4 4 0 0 1-.35 0l-8.182-.348a3.9 3.9 0 0 0-1.596.253 312 312 0 0 1-3.692 1.438c-.448.172-.786.423-.963.716l-1.63 2.698c-.199.329-.602.605-1.131.773l-3.317 1.055c-.839.266-1.331.791-1.261 1.342l.384 3.01c.099.781-.919 1.46-2.272 1.515l-5.542.224-6.171.688c-.638.072-1.201.286-1.565.597l-2.882 2.461-3.082 2.631c-.241.206-.384.445-.414.693l-.43 3.55c-.053.433-.448.829-1.072 1.073l-2.997 1.17c-.696.271-1.102.73-1.076 1.214l.205 3.928c.014.253-.09.503-.302.725l-2.49 2.61a1.07 1.07 0 0 0-.284.502l-.737 3.32c-.11.491-.655.913-1.438 1.113l-3.318.848c-.83.212-1.388.672-1.452 1.194l-.437 3.611a.8.8 0 0 0 .02.308l1.053 4.059c.22.845-.9 1.609-2.38 1.623l-3.495.036c-1.217.012-2.233.537-2.388 1.234"
                                                    style={{ mixBlendMode: 'screen' } as React.CSSProperties}
                                                ></path>
                                                <path
                                                    fill="#71a8ff"
                                                    d="m81.263 213.969-1.215-.09zm.744-3.35-1.215-.09zm1.194-.617-.022-.707zm5.951-.06-.021-.707zm1.19-.811-1.211.104zm-1.28-4.933-1.21.104zm-.01-.155-1.222-.049zm.499-4.113-1.222-.049zm.726-.597.495.647zm4.623-1.181-.496-.647zm.719-.557 1.215.09zm.855-3.848-1.215-.09zm.142-.251-1.073-.341zm2.763-2.898-1.073-.341zm.151-.362-1.224.021zm-.236-4.51 1.224-.021zm.538-.607-.686-.586zm4.05-1.581-.686-.586zm.536-.537-1.222-.049zm.495-4.082 1.222.049zm.207-.347 1.015.396zm3.266-2.788 1.015.396zm3.167-2.704-1.015-.396zm.782-.298-.233-.694zm6.669-.744-.085-.706-.074.003-.073.009zm6.768-.274.085.706zm1.136-.757-1.221.052zm-.532-4.17-1.221.052zm.631-.672.591.62zm4.416-1.404.591.62zm.566-.386-1.157-.233zm1.92-3.18-1.156-.233zm.481-.357-.676-.59zm4.399-1.715-.701-.58zm.797-.127-.09.705zm8.707.37-.09.705zm.176 0-.086-.705zm7.906-.319.085.705.036-.001.035-.003zm5.107-.379-.156-.701zm1.995-1.567-1.225-.007zm.762-8.231-1.222-.049zm-.024-.184 1.201-.138zm-.274-4.023 1.225-.011zm18.649-14.369.405.668zm6.438-1.299-.404-.668zm.78-.486-1.184-.182zm1.381-2.996 1.184.182zm1.221-.525.037-.706zm7.849.137-.037.707.061.001.061-.002zm6.672-.269.085.705zm1.126-.81 1.211-.105zm-1.048-4.041 1.211-.105zm1.468-.796.256-.691zm9.046 1.119-.256.691zm.22.015-.037.707zm8.431.148.037-.707zm.532-.061.496.647zm5.466-1.396.495.646zm4.578-2.643 1.119.286zm2.487-3.245 1.12.286zm.106-.11-1.015-.396zm3.132-2.675 1.015.396zm.7-.287-.315-.683zm6.312-.97.315.683.044-.007.044-.008zm6.077-1.224-.403-.667zm7.598-6.055.496.646zm5.496-1.405.496.647zm5.046-1.29.495.647zm.709-.774-1.205.128zm-1.717-5.41-1.205.128zm-.017-.176-1.222-.05zm.537-4.432-1.222-.05zm.065-.184-1.156-.233zm1.892-3.132-1.157-.233zm1.071-.472-.086-.706zm6.452-.261-.085-.706zm1.035-.42 1.12.287zm2.27-2.96 1.119.287h.001zm.082-.151-1.202-.135zm1.312-3.918 1.202.134zm.187-.262 1.015.396zm2.996-2.557 1.014.396zm.872-.305.133.703zm7.121-.298.041-.707zm.607-.063-.496-.647zm5.473-1.4-.495-.646zm.336-.063.333.68h.001zm14.303-.79-.15.701zm1.621-.723 1.221.05zm.451-3.726 1.222.05zm.513-4.231-1.222-.05zm.631-.57.59.62h.001zm5.522-.949c.592-.188.808-.618.482-.96s-1.071-.467-1.664-.279l.591.62zm-67.831 44.335 1.12.286zm2.341-3.053 1.12.286zm-92.944 24.863.321-.683zm11.919 3.176.647-.6zm-23.686-5.566.611-.613zm-13.914-3.904-.738.564zm-4.844 7.388-.883.49zm-5.455-6.34 1-.408zm18.816 15.155-.817.526zm-86.944 80.869.435.661zm14.997-3.286.434.661zM48.29 224.795c-.608.172-.858.596-.56.946.297.351 1.03.496 1.638.324l-.54-.635zm9.243-1.829.54.635zm.391-.175.93.46zm7.065-4.764.93.46zm239.962-146.13.332.681h.001zM81.263 213.97l1.215.09.744-3.35-1.215-.09-1.215-.09-.744 3.35zm1.938-3.967.021.707 5.951-.06-.021-.707-.021-.707-5.952.06zm7.141-.871 1.211-.105-1.279-4.933-1.211.105-1.212.104 1.28 4.933zm-1.29-5.088 1.222.05.498-4.113-1.221-.05-1.222-.049-.498 4.113zm1.225-4.71.495.647 4.623-1.182-.495-.646-.496-.647-4.623 1.182zm5.342-1.738 1.215.09.854-3.848-1.214-.09-1.215-.09-.855 3.848zm.997-4.099 1.072.341 2.764-2.897-1.073-.342-1.073-.341-2.763 2.898zm2.915-3.26 1.224-.021-.237-4.51-1.224.021-1.224.021.236 4.51zm.301-5.117.686.586 4.05-1.582-.686-.585-.686-.586-4.05 1.581zm4.586-2.118 1.222.05.495-4.083-1.222-.049-1.222-.049-.495 4.082zm.702-4.429 1.015.396 3.266-2.788-1.015-.396-1.014-.397-3.267 2.789zm3.266-2.788 1.015.396 3.166-2.704-1.014-.396-1.015-.396-3.166 2.703zm3.949-3.002.232.694 6.67-.744-.233-.694-.232-.694-6.67.744zm6.669-.744.086.705 6.767-.273-.085-.706-.085-.705-6.768.273zm7.904-1.031 1.221-.052-.531-4.17-1.222.052-1.221.052.532 4.17zm.099-4.842.591.62 4.416-1.404-.591-.62-.591-.619-4.416 1.404zm4.982-1.79 1.156.233 1.92-3.18-1.156-.233-1.156-.233-1.921 3.18zm2.401-3.537.676.589a303 303 0 0 0 4.424-1.724l-.701-.58-.701-.58c-1.485.598-3.56 1.394-4.374 1.705zm5.196-1.842-.09.705 8.707.37.09-.705.09-.705-8.707-.371zm8.883.37.085.705 7.906-.319-.085-.705-.086-.706-7.906.32zm7.906-.319.156.701 5.107-.378-.156-.702-.156-.701-5.107.378zm7.102-1.946 1.225.007c.012-.684.171-1.498.283-2.241.053-.357.097-.707.092-.992a1.5 1.5 0 0 0-.06-.433c-.034-.108-.125-.354-.462-.549l-.866.5-.866.5c-.223-.128-.234-.255-.215-.197a.8.8 0 0 1 .02.191c.003.211-.03.501-.084.858-.102.684-.278 1.593-.292 2.349zm.212-3.708.866-.5c.212.122.202.233.176.137a1.1 1.1 0 0 1-.024-.316c.008-.305.076-.712.175-1.173.187-.873.501-1.984.578-2.622l-1.221-.049-1.222-.049c-.072.595-.355 1.56-.566 2.547-.101.469-.183.938-.193 1.323-.006.191.005.387.054.564.039.139.138.423.511.638zm.526-4.707 1.201-.138c-.368-1.066-.207-2.165-.25-3.896l-1.225.011-1.224.01c.038 1.549-.129 2.916.297 4.152zm18.375-18.392.405.668 6.437-1.3-.404-.667-.404-.668-6.438 1.3zm7.218-1.785 1.183.182 1.382-2.996-1.184-.182-1.183-.182-1.382 2.996zm2.602-3.521-.037.707 7.849.137.037-.707.037-.706-7.849-.137zm7.849.137.085.706 6.672-.27-.085-.705-.086-.705-6.671.269zm7.798-1.079 1.211-.105-1.048-4.041-1.211.105-1.211.105 1.047 4.041zm.42-4.837-.257.691 9.047 1.119.256-.691.257-.691-9.047-1.119zm9.266 1.134-.037.707 8.431.147.037-.706.037-.707-8.431-.147zm8.963.087.496.647 5.465-1.397-.495-.646-.496-.647-5.465 1.397zm5.836-1.543.866.5 3.954-2.283-.866-.5-.866-.5-3.954 2.283zm4.208-2.496 1.119.286 2.488-3.245-1.12-.286-1.12-.286-2.487 3.244zm2.593-3.355 1.014.396 3.133-2.675-1.015-.396-1.014-.396-3.133 2.675zm3.832-2.962.315.683 6.312-.97-.315-.683-.315-.683-6.312.97zm6.312-.97.403.668 6.077-1.224-.403-.668-.403-.667-6.078 1.223zm6.54-1.391.866.5 3.917-2.262-.867-.5-.866-.5-3.916 2.262zm7.135-5.888.496.646 5.496-1.404-.496-.647-.496-.647-5.496 1.405zm5.496-1.405.496.647 5.045-1.29-.495-.647-.496-.646-5.046 1.29zm5.755-2.064 1.204-.127-1.717-5.41-1.204.127-1.205.128 1.717 5.41zm-1.734-5.586 1.221.05.537-4.433-1.221-.05-1.222-.049-.537 4.432zm.602-4.616 1.156.233 1.892-3.132-1.156-.233-1.157-.233-1.891 3.132zm2.963-3.604.085.705 6.453-.26-.086-.706-.085-.706-6.453.261zm7.487-.68 1.12.286 2.269-2.96-1.119-.286-1.12-.287-2.27 2.96zm2.352-3.112 1.203.134 1.311-3.918-1.202-.134-1.203-.134-1.311 3.917zm1.499-4.18 1.015.396 2.995-2.557-1.014-.396-1.015-.396-2.995 2.557zm3.868-2.862.133.703c1.506-.096 5.368-.325 6.946-.294l.042-.707.041-.707c-1.796-.034-5.87.212-7.296.302zm7.728-.361.496.646 5.473-1.399-.496-.646-.495-.647-5.474 1.399zm5.809-1.463.334.68c.421-.069 1.015-.221 1.577-.37.609-.161 1.255-.338 1.9-.503a21 21 0 0 1 1.643-.368c.218-.036.335-.045.373-.046.099-.002-.222.026-.523-.148l.866-.5.866-.5c-.459-.265-1.051-.271-1.312-.265a7 7 0 0 0-.946.1 25 25 0 0 0-1.956.434c-.664.169-1.365.36-1.931.51q-.92.245-1.225.296zm6.17-1.255-.866.5c.316.183.734.254.934.285.263.041.564.07.867.093.612.046 1.38.076 2.181.102 1.649.052 3.47.087 4.867.186l.15-.701.149-.702c-1.505-.107-3.476-.146-5.031-.195a50 50 0 0 1-1.999-.092 7 7 0 0 1-.544-.056c-.174-.027-.022-.024.158.08zm9.754-.258 1.221.05.452-3.727-1.222-.05-1.222-.049-.451 3.727zm.451-3.726 1.222.05.513-4.232-1.222-.05-1.222-.048-.513 4.23zm1.144-4.801.591.62 4.931-1.569-.591-.62-.591-.619-4.931 1.568zm-62.309 43.386 1.12.286 2.341-3.053-1.12-.286-1.12-.286-2.341 3.052zm-90.603 21.81-.322.682c4.865.765 9.984 2.516 11.594 3.094l.647-.6.647-.6c-1.633-.587-7.01-2.435-12.245-3.259zm-11.767-2.39-.61.613c3.571 1.186 8.087 1.835 12.055 2.459l.322-.682.321-.683c-4.099-.644-8.244-1.246-11.477-2.32zm-28.73-9.43.866.5c.198-.115.526-.208 1.422.003.914.215 2.053.675 3.38 1.316 1.312.632 2.701 1.386 4.137 2.149 1.418.753 2.879 1.515 4.273 2.122l.738-.564.738-.564c-1.288-.562-2.668-1.279-4.09-2.035-1.405-.746-2.856-1.533-4.225-2.194-1.354-.652-2.738-1.237-4.027-1.54-1.308-.308-2.867-.393-4.078.307zm14.816 5.526-.738.564c2.138.932 4.36 1.475 6.649 2.004 2.306.533 4.7 1.055 7.393 1.949l.61-.613.611-.613c-2.873-.953-5.441-1.513-7.703-2.036-2.279-.527-4.231-1.012-6.084-1.819zm-4.844 7.388.884-.49c-1.37-.823-2.174-1.887-2.897-3.028-.683-1.079-1.34-2.332-2.442-3.23l-1 .408-.999.409c.855.697 1.366 1.675 2.141 2.899.736 1.162 1.681 2.47 3.43 3.522zm-5.455-6.34 1-.408c-1.43-1.166-3.044-2.437-4.049-3.577-.502-.57-.799-1.05-.875-1.426-.072-.358.064-.543.273-.663l-.866-.5-.866-.5c-.899.519-1.102 1.19-.974 1.827.126.621.572 1.276 1.125 1.904 1.108 1.256 2.86 2.633 4.233 3.752zm30.327 22.861 1.225-.011c-.046-1.85-1.477-3.071-3.637-4.237-1.055-.569-2.32-1.146-3.695-1.777-1.389-.638-2.924-1.348-4.586-2.208l-.818.527-.817.526c1.72.891 3.305 1.622 4.696 2.262 1.405.645 2.58 1.181 3.547 1.703 1.885 1.018 2.828 1.899 2.861 3.225zm-11.511-7.706.818-.527c-1.964-1.016-4.338-2.631-6.724-4.305-2.348-1.647-4.711-3.355-6.571-4.473l-.884.49-.883.49c1.775 1.066 4.046 2.707 6.447 4.392 2.364 1.658 4.853 3.359 6.98 4.459zm-86.944 80.869.435.661 14.996-3.286-.434-.661-.435-.661-14.996 3.286zM48.83 225.43l.54.635 8.704-2.464-.54-.635-.539-.635-8.704 2.464zm9.095-2.639.93.46 7.066-4.764-.93-.46-.93-.46-7.066 4.764zm-.39.175.539.635c.299-.085.565-.204.782-.35l-.93-.46-.931-.46zM275.172 85.022l1.156.233-.085-.705-.086-.706c-.977.04-1.819.411-2.142.945zm-1.957 3.316 1.221.05-1.156-.234-1.156-.233a.9.9 0 0 0-.131.367zm-.52 4.609 1.204-.128-1.221-.05-1.222-.049a.8.8 0 0 0 .034.354zm1.008 6.183.495.647c1.036-.265 1.623-.905 1.418-1.548l-1.204.127-1.205.128zm-10.542 2.695-.496-.647c-.557.142-1.002.399-1.248.721l1.12.286 1.12.286zm-3.219 3.626.867.5c.213-.123.385-.268.507-.427l-1.12-.286-1.12-.287zm-4.379 2.429.403.668c.348-.07.665-.185.926-.335l-.866-.5-.866-.5zm-13.089 2.481 1.015.396-.315-.683-.315-.683c-.571.088-1.068.292-1.399.574zm-3.238 2.785 1.12.286-1.014-.396-1.015-.396a1.5 1.5 0 0 0-.211.22zm-2.741 3.458.866.5c.213-.123.385-.268.507-.427l-1.119-.286-1.12-.287zm-4.324 2.43.495.646c.276-.07.528-.17.741-.293l-.866-.5-.866-.5zm-5.998 1.457-.037.706a4 4 0 0 0 1.065-.12l-.496-.647-.495-.646zm-8.651-.163-.256.691q.216.027.439.031l.037-.707.037-.706zm-10.514-.323 1.211-.105.257-.691.256-.691c-1.673-.207-3.189.615-2.935 1.592zm-.078 4.851.085.705c1.426-.057 2.463-.804 2.252-1.62l-1.211.105-1.212.105zm-45.449 33.812.156.702a3.95 3.95 0 0 0 2.222-.89c.461-.383.833-.893.842-1.372l-1.225-.007-1.225-.007c-.001.109-.122.345-.404.58-.131.108-.265.19-.38.242-.121.054-.17.053-.142.051zm-13.189.698-.09.705q.175.007.351 0l-.085-.705-.086-.705zm-9.504-.243.701.58.006-.002.09-.705.09-.706a3.9 3.9 0 0 0-1.588.253zm-73.303 58.703-.434-.661a2.9 2.9 0 0 0-.992.402l.93.46.93.46zm68.423-56.631 1.156.233.001-.001-.676-.589-.676-.59c-.448.172-.785.422-.961.714zm-2.486 3.566.591.62c.529-.169.932-.444 1.131-.773l-1.156-.233-1.157-.233zm-5.047 2.076 1.222-.052-.591-.62-.591-.619c-.839.267-1.332.791-1.261 1.343zm-.604 4.927.085.706c1.353-.055 2.372-.734 2.272-1.515l-1.221.052-1.221.052zm-14.219 1.316 1.014.396-.232-.694-.233-.694c-.638.071-1.2.285-1.564.596zm-6.64 5.839 1.222.049-1.015-.396-1.015-.396c-.241.206-.384.445-.414.694zM321.875 62.422l1.221.05-.59-.62-.591-.62c-.729.232-1.204.661-1.262 1.14zM103.882 183.538l.686.585c.624-.243 1.019-.639 1.072-1.072l-1.222-.05-1.222-.049zm-4.588 2.188 1.224-.021-.686-.586-.686-.586c-.695.272-1.101.73-1.076 1.214zM319.29 71.102l-.15.701c1.376.098 2.881-.459 2.992-1.375l-1.221-.05-1.222-.049q0 .002-.006.009a.2.2 0 0 1-.048.03.44.44 0 0 1-.196.032zM99.38 190.598l1.072.342c.211-.222.316-.473.303-.725l-1.224.021-1.225.021zm-2.906 3.149 1.214.09-1.072-.341-1.073-.341a1.07 1.07 0 0 0-.284.502zm94.715-68.234 1.184.182.037-.707.037-.706c-1.137-.02-2.149.415-2.441 1.049zm113.462-53.557.496.646.027-.005.11-.019-.332-.68-.332-.68c-.089.014-.274.042-.464.091zm.301-.058.333.68.035-.005-.333-.681-.333-.68-.035.005zM94.9 198.152l.495.646c.784-.2 1.33-.622 1.439-1.113l-1.215-.09-1.215-.09zm94.128-69.157.404.667c.767-.154 1.35-.518 1.559-.971l-1.183-.182-1.184-.182zm109.543-55.577-.042.707c.363.007.759-.025 1.145-.124l-.496-.646-.496-.647c.004-.001-.015.005-.07.004zM89.551 199.93l1.221.05-.495-.647-.496-.646c-.83.212-1.389.671-1.452 1.194zm93.039-69.636-.404-.667-.009.001-.017-.004-.647.6-.647.6c.632.228 1.413.282 2.129.138zm107.988-56.273 1.014.396h-.001l-.008.002-.133-.703-.134-.703c-.717.045-1.354.271-1.753.612zM89.063 204.198l1.211-.105-1.222-.05-1.222-.049a.8.8 0 0 0 .022.308zM287.395 76.84l1.202.134-1.015-.396-1.014-.396a1.2 1.2 0 0 0-.376.524zM89.152 209.942l.021.707c1.48-.014 2.6-.778 2.38-1.623l-1.211.105-1.211.104zM286.001 80.91l1.12.286q.112-.148.165-.304l-1.203-.134-1.202-.134zM82.007 210.619l1.215.09-.021-.707-.022-.707c-1.216.012-2.232.538-2.387 1.234zm82.232-61.749 1.221.049a.8.8 0 0 0-.044-.371l-1.201.138-1.201.139c.004.012.001.009.003-.004zm118.457-64.581.086.705c.905-.036 1.701-.359 2.069-.838l-1.12-.286-1.12-.287zM81.263 213.969l-1.215-.09.435.661.434.661c.846-.185 1.446-.624 1.56-1.142z"
                                                ></path>
                                                <path
                                                    fill="#0057ff"
                                                    d="M27.518 213.125c-.359.207-.359.543 0 .75.358.207.94.207 1.299 0l-.65-.375zM139.885 149l.649.375c.359-.207.359-.543 0-.75zm-44.168-25.5-.65-.375c-.358.207-.358.543 0 .75zm41.569-24 .65-.375c-.359-.207-.94-.207-1.299 0zm44.168 25.5-.65.375c.359.207.941.207 1.299 0zm129.687-74.125c.359-.207.359-.543 0-.75s-.94-.207-1.299 0l.65.375zM28.167 213.5l.65.375 111.717-64.5-.649-.375-.65-.375-111.717 64.5zM139.885 149l.649-.375-44.167-25.5-.65.375-.65.375 44.168 25.5zm-44.168-25.5.65.375 41.569-24-.65-.375-.649-.375-41.57 24zm41.569-24-.649.375 44.167 25.5.65-.375.649-.375-44.167-25.5zm44.168 25.5.649.375 129.038-74.5-.649-.375-.65-.375-129.038 74.5z"
                                                ></path>
                                            </g>
                                        </g>
                                        <path
                                            stroke="#e0e1e6"
                                            strokeWidth="8"
                                            d="M199.031 39.875a8 8 0 0 1 7.938 0L307.86 97.527c2.687 1.536 2.687 5.41 0 6.946L122.969 210.125a8 8 0 0 1-7.938 0L14.14 152.473c-2.687-1.536-2.687-5.41 0-6.946z"
                                        ></path>
                                        <path
                                            stroke="#f9f9fb"
                                            strokeWidth="7"
                                            d="M198.783 39.441a8.5 8.5 0 0 1 8.434 0l100.891 57.652c3.023 1.727 3.023 6.087 0 7.814L123.217 210.559a8.5 8.5 0 0 1-8.434 0L13.892 152.907c-3.023-1.727-3.023-6.087 0-7.814z"
                                        ></path>
                                        <path
                                            stroke="#cdced6"
                                            strokeLinejoin="round"
                                            d="M119 217 0 149 203 33l119 68zm0 0v16"
                                        ></path>
                                        <path
                                            fill="#8b8d98"
                                            d="m6.115 168.472.249-.434-.002-.001zM119 233l-.248.434a.5.5 0 0 0 .496 0zm196.876-112.429.248.434.004-.002zM322 117l.252.432.248-.145V117zm0-16h.5v-.29l-.252-.144zM203 33l.248-.434-.248-.142-.248.142zM0 149l-.248-.434-.252.144v.29zm0 16h-.5v.291l.253.144zm6.115 3.472-.248.434 112.885 64.528L119 233l.248-.434L6.364 168.038zM119 233l.248.434 196.876-112.429-.248-.434-.248-.434-196.876 112.429zm196.876-112.429.252.432 6.124-3.571L322 117l-.252-.432-6.124 3.571zM322 117h.5v-16h-1v16zm0-16 .248-.434-119-68L203 33l-.248.434 119 68zM203 33l-.248-.434-203 116L0 149l.248.434 203-116zM0 149h-.5v16h1v-16zm0 16-.247.435 6.116 3.472.246-.435.247-.435-6.115-3.472z"
                                        ></path>
                                        <g className="transition-opacity delay-(--scale-delay) duration-500 ease-in-out opacity-0">
                                            <path stroke="url(#_R_1797f_-e)" strokeWidth="1.5" d="M110 119.5v47"></path>
                                        </g>
                                        <g className="transition-[opacity,translate] delay-(--scale-delay) duration-500 ease-in-out translate-y-2 opacity-0">
                                            <path fill="#fcfcfd" d="m88 83 7-4 42 24v24l-7 4-42-24z"></path>
                                            <path d="M130 131V107L137 103V127L130 131Z" fill="#e8e8ec"></path>
                                            <path
                                                stroke="#b9bbc6"
                                                strokeLinejoin="round"
                                                d="m130 131 7-4v-24L95 79l-7 4v24zM88 83l42 24m7-4-7 4m0 0v24"
                                            ></path>
                                            <text
                                                xmlSpace="preserve"
                                                fill="#60646c"
                                                font-size="11"
                                                letter-spacing="0"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                transform="matrix(.86603 .5 0 1 95 93)"
                                            >
                                                <tspan x="0" y="9.35">
                                                    {'Scale'}
                                                </tspan>
                                            </text>
                                        </g>
                                        <g className="transition-opacity delay-(--predicted-delay) duration-500 ease-in-out opacity-0">
                                            <path stroke="url(#_R_1797f_-f)" strokeWidth="1.5" d="M166 69.5V127"></path>
                                        </g>
                                        <g className="transition-[opacity,translate] delay-(--predicted-delay) duration-500 ease-in-out translate-y-2 opacity-0">
                                            <path fill="#fcfcfd" d="m110 13 7-4 120 70v24l-7 4-120-70z"></path>
                                            <path d="M230 107V83L237 79V103L230 107Z" fill="#e8e8ec"></path>
                                            <path
                                                stroke="#b9bbc6"
                                                strokeLinejoin="round"
                                                d="m230 107 7-4V79L117 9l-7 4v24zM110 13l120 70m7-4-7 4m0 0v24"
                                            ></path>
                                            <text
                                                xmlSpace="preserve"
                                                fill="#60646c"
                                                font-size="11"
                                                letter-spacing="0"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                transform="matrix(.86603 .5 0 1 121 25)"
                                            >
                                                <tspan x="0" y="9.35">
                                                    {'Predicted Traffic'}
                                                </tspan>
                                            </text>
                                        </g>
                                    </g>
                                    <defs>
                                        <linearGradient
                                            id="_R_1797f_-c"
                                            x1="124.945"
                                            x2="181.67"
                                            y1="106.625"
                                            y2="204.875"
                                            gradientUnits="userSpaceOnUse"
                                        >
                                            <stop stopColor="#c7e1ff"></stop>
                                            <stop offset="1" stopColor="#fcfcfd" stopOpacity="0"></stop>
                                        </linearGradient>
                                        <linearGradient
                                            id="_R_1797f_-d"
                                            x1="140.217"
                                            x2="218.793"
                                            y1="120.692"
                                            y2="240.686"
                                            gradientUnits="userSpaceOnUse"
                                        >
                                            <stop stopColor="#c7e1ff"></stop>
                                            <stop offset="1" stopColor="#fcfcfd" stopOpacity="0"></stop>
                                        </linearGradient>
                                        <linearGradient
                                            id="_R_1797f_-e"
                                            x1="22877500"
                                            x2="22877500"
                                            y1="119.415"
                                            y2="159.908"
                                            gradientUnits="userSpaceOnUse"
                                        >
                                            <stop stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#0057ff"></stop>
                                        </linearGradient>
                                        <linearGradient
                                            id="_R_1797f_-f"
                                            x1="166.03"
                                            x2="166.03"
                                            y1="72.73"
                                            y2="137.808"
                                            gradientUnits="userSpaceOnUse"
                                        >
                                            <stop stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#71a8ff"></stop>
                                        </linearGradient>
                                        <mask id="_R_1797f_-reveal" maskUnits="userSpaceOnUse">
                                            <rect
                                                fill="#fff"
                                                x="-243"
                                                y="41"
                                                width="400"
                                                height="170"
                                                transform="skewX(60)"
                                                className="transition-transform duration-(--duration) ease-linear -translate-x-[400px]"
                                            ></rect>
                                        </mask>
                                        <pattern
                                            id="_R_1797f_-lines"
                                            x="-3"
                                            y="-1"
                                            width="7"
                                            height="7"
                                            patternTransform="rotate(-60)"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <line x1="0" y1="0" x2="0" y2="7" stroke="#D9D9E0" strokeWidth="1"></line>
                                        </pattern>
                                    </defs>
                                </svg>
                            </div>
                            <div className="absolute top-2 right-2 opacity-0 transition-opacity delay-(--duration)">
                                <div className="flex size-6 items-center justify-center rounded-md text-[#9AA2A8] opacity-0 transition-[opacity,scale] duration-150 ease-out group-hover/illustration:opacity-100 group-active/illustration:scale-90">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 16 16"
                                        className="size-4"
                                    >
                                        <path
                                            fill="currentColor"
                                            d="M4.23 4.667A5.1 5.1 0 0 1 8 3a5 5 0 0 1 4.961 5.626.5.5 0 0 0 .993.123Q13.999 8.381 14 8a6 6 0 0 0-6-6c-1.68 0-3.23.692-4.333 1.807V2.5a.5.5 0 0 0-1 0v2.333c0 .46.373.834.833.834h2.333a.5.5 0 1 0 0-1zM3.039 7.374a.5.5 0 0 0-.993-.123Q2.001 7.619 2 8a6 6 0 0 0 6 6 6.1 6.1 0 0 0 4.341-1.815V13.5a.5.5 0 0 0 1 0v-2.333a.833.833 0 0 0-.833-.834h-2.333a.5.5 0 1 0 0 1h1.595A5.1 5.1 0 0 1 8 13a5 5 0 0 1-4.961-5.626"
                                        ></path>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem) pb-10 lg:pb-16"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Grow into bigger compute.'}</strong>
                        {' Step up from Flex 512 MiB to'}{' '}
                        <a href="https://laravel.com/cloud/docs/compute" target="_blank">
                            {'Pro 32 GiB'}
                        </a>{' '}
                        {'instances as you grow, with no migration.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div
                            className="pointer-events-none flex size-full items-center justify-center select-none"
                            aria-hidden="true"
                        >
                            <ComputeSizesCycle />
                        </div>
                    </div>
                </li>
            </ul>
        </section>
    );
}
