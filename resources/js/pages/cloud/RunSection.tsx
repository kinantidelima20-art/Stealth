import { useEffect, useRef } from 'react';

const LOG_ENTRIES = [
    { level: 'info', message: 'Cache cleared for application settings.' },
    { level: 'notice', message: 'Login throttled after repeated attempts.' },
    { level: 'info', message: '[Deploy: 163] Inertia SSR starting...' },
    { level: 'info', message: '[Deploy: 163] App cluster starting...' },
    { level: 'info', message: '[Deploy: 162] App cluster shutdown drain, still accepting requests...' },
    {
        level: 'notice',
        message: 'User session invalidated due to concurrent login from a new device; previous session tokens revoked.',
    },
    { level: 'info', message: 'Avatar upload completed successfully.' },
    { level: 'warning', message: 'Attempt to write to /var/log/app.log failed due to permissions.' },
    { level: 'info', message: 'Password reset link issued.' },
    {
        level: 'error',
        message:
            'Uncaught exception during order placement; transaction rolled back and checkout session marked as failed.',
    },
    { level: 'info', message: 'Processing jobs from the [default] queue.' },
] as const;
const LOG_BADGES: Record<string, string> = {
    info: '<span class="text-[#005CEC]">[INFO]</span>',
    warning:
        '<span class="inline-flex h-5 items-center rounded-sm px-2 bg-[#FEFBE9] text-[#AB6400] shadow-[inset_0px_0px_1px_0px_rgba(255,186,24,0.35)]">WARNING</span>',
    error: '<span class="inline-flex h-5 items-center rounded-sm px-2 bg-[#FFF7F7] text-[#CE2C31] shadow-[inset_0px_0px_1px_0px_rgba(206,44,49,0.2)]">ERROR</span>',
    notice: '<span class="text-[#8B8D98]">[NOTICE]</span>',
};
const LOG_INTERVAL = 1500;
const K = (t: string) => `<span class="text-[#8B8D98]">${t}</span>`;
const Q = (t: string) => `<span class="text-[#005CEC]">${t}</span>`;
const J = (t: string) => `<span class="text-[#60646C]">${t}</span>`;
const Y = (t: string) => `<span class="text-[#208368]">${t}</span>`;
const TERMINAL_GROUPS: string[][] = [
    [`${K('Detected Git repository:')} taylorotwell/laravel-website`],
    [`${K('?')} ${J('Select a region:')}`, `${K('›')} Ohio (${Q('us-east-2')})`],
    [`${K('?')} ${J('Application name:')}`, `${K('›')} laravel-website`],
    [`${K('?')} ${J('Sync your local .env variables?')}`, `${K('›')} Yes (${Q('12 variables')})`],
    [`${K('?')} ${J('Create a database?')}`, `${K('›')} Yes — Serverless Postgres`],
    [`${K('?')} ${J('Create a cache?')}`, `${K('›')} Yes — Redis`],
    [`${K('?')} ${J('Enable the scheduler?')}`, `${K('›')} Yes`],
    [`${K('?')} ${J('Enable Octane?')}`, `${K('›')} No`],
    [`${K('?')} ${J('Enable WebSockets?')}`, `${K('›')} No`],
    [`${Y('✔')} ${J('Created application')} "laravel-website"`],
    [`${Y('✔')} ${J('Created')} "production" ${J('environment')}`],
    [`${Y('✔')} ${J('Provisioned database cluster')}`],
    [`${Y('✔')} ${J('Provisioned cache')}`],
    [`${Y('✔')} ${J('Pushed environment variables')}`],
    [`${Y('✔')} ${J('Deployment started...')}`],
    [`  ${J('Building')}${K('..........')} ${Y('done')}`],
    [`  ${J('Migrating')}${K('.........')} ${Y('done')}`],
    [`  ${J('Releasing')}${K('.........')} ${Y('done')}`],
    [`${Y('✔')} Deployment successful 🚀`],
];

export function RunSection() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const cleanups: Array<() => void> = [];
        const on = (el: Element, ev: string, fn: (e: Event) => void) => {
            el.addEventListener(ev, fn as EventListener);
            cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
        };
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // --- Cycling log entries (original: 1500ms tick while in view) ---
        const mountTime = Date.now() + 2400;
        const container = [...root.querySelectorAll<HTMLElement>('div')].find((d) => d.className.includes('w-[700px]'));
        const rows = container ? ([...container.children] as HTMLElement[]) : [];
        const renderLogs = (a: number) => {
            rows.forEach((row, t) => {
                const slot = (t + a) % LOG_ENTRIES.length;
                const cycle = Math.floor((t + a) / LOG_ENTRIES.length);
                const entry = LOG_ENTRIES[t];
                const time = mountTime + (cycle * LOG_ENTRIES.length - t) * LOG_INTERVAL;
                row.style.setProperty('--y', String(slot));
                row.className = [
                    'absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))]',
                    slot > 0
                        ? 'duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]'
                        : 'transition-opacity',
                    slot > LOG_ENTRIES.length - 2 ? 'opacity-0' : '',
                ]
                    .filter(Boolean)
                    .join(' ');
                const inner = row.firstElementChild as HTMLElement | null;
                const tsSpan = inner?.querySelector<HTMLElement>('span[class~="w-[19ch]"]');
                if (tsSpan) tsSpan.textContent = new Date(time).toISOString().replace('T', ' ').split('.')[0];
                const levelDiv = inner?.children[1] as HTMLElement | undefined;
                if (levelDiv) levelDiv.innerHTML = LOG_BADGES[entry.level] ?? '';
                const msgDiv = inner?.children[2] as HTMLElement | undefined;
                if (msgDiv) msgDiv.textContent = entry.message;
            });
        };
        renderLogs(0);

        // --- Streaming metric charts (original: 122-point random walk, 300ms tick, g slides -100/120 per tick) ---
        type ChartCfg = {
            baseline: number;
            variance: number;
            riseFrom?: number;
            holdTicks?: number;
            label: string;
            format: (v: number) => string;
        };
        const CHART_CFGS: Record<string, ChartCfg> = {
            '#009869': { baseline: 0.55, variance: 0.1, label: 'MEM', format: (v) => `${Math.round(v * 100)}%` },
            '#006cff': {
                baseline: 0.9,
                riseFrom: 0.3,
                variance: 0.05,
                label: 'CPU',
                format: (v) => `${Math.round(v * 100)}%`,
            },
            '#9ca3af': {
                baseline: 0.95,
                riseFrom: 0.5,
                variance: 0.05,
                holdTicks: 24,
                label: 'Total',
                format: (v) => `${(v * 10).toFixed(1)} GB`,
            },
        };
        const clampChart = (v: number) => Math.min(0.96, Math.max(0.04, v));
        const trailingSame = (e: number[]) => {
            const t = e[e.length - 1];
            let n = 0;
            while (n < e.length && e[e.length - 1 - n] === t) n += 1;
            return n;
        };
        const nextChartPoint = (e: number[], cfg: ChartCfg, baseline: number) => {
            const n = e[e.length - 1];
            const i = cfg.holdTicks ?? 1;
            if (i > 1 && trailingSame(e) < i) return n;
            const s = (baseline - n) * Math.min(1, 0.09 * i);
            const c = (Math.random() - 0.5) * cfg.variance;
            return clampChart(n + s + c);
        };
        const rampBaseline = (cfg: ChartCfg, t: number) =>
            cfg.riseFrom === undefined
                ? cfg.baseline
                : cfg.riseFrom + (cfg.baseline - cfg.riseFrom) * Math.min(1, Math.max(0, (t / 121 - 0.35) / 0.4));
        const genChartSeries = (cfg: ChartCfg) => {
            const pts = [cfg.riseFrom ?? cfg.baseline];
            while (pts.length < 122) pts.push(nextChartPoint(pts, cfg, rampBaseline(cfg, pts.length)));
            return pts;
        };
        const chartPathD = (pts: number[]) =>
            pts
                .map((v, t) => `${t === 0 ? 'M' : 'L'}${(t * (100 / 120)).toFixed(2)},${((1 - v) * 100).toFixed(2)}`)
                .join(' ');
        const chartSvgs = [...root.querySelectorAll<SVGSVGElement>('svg[viewBox="0 0 100 100"]')];
        chartSvgs.forEach((svg) => {
            const g = svg.querySelector<SVGGElement>('g');
            if (!g) return;
            const paths = [...g.querySelectorAll<SVGPathElement>('path')].filter(
                (p) => CHART_CFGS[p.getAttribute('stroke') ?? ''],
            );
            if (!paths.length) return;
            let card: Element | null = svg;
            const valueSpans = new Map<string, HTMLElement>();
            while (card && valueSpans.size === 0) {
                const labelSpan = [...card.querySelectorAll<HTMLElement>('span')].find((s) =>
                    paths.some((p) => CHART_CFGS[p.getAttribute('stroke') ?? ''].label === s.textContent),
                );
                if (labelSpan) {
                    paths.forEach((p) => {
                        const cfg = CHART_CFGS[p.getAttribute('stroke') ?? ''];
                        const ls = [...card!.querySelectorAll<HTMLElement>('span')].find(
                            (s) => s.textContent === cfg.label,
                        );
                        const vs = ls?.parentElement?.nextElementSibling as HTMLElement | undefined;
                        if (vs) valueSpans.set(p.getAttribute('stroke') ?? '', vs);
                    });
                } else card = card.parentElement;
            }
            const states = paths.map((p) => {
                const cfg = CHART_CFGS[p.getAttribute('stroke') ?? ''];
                const pts = genChartSeries(cfg);
                p.setAttribute('d', chartPathD(pts));
                const vs = valueSpans.get(p.getAttribute('stroke') ?? '');
                if (vs) vs.textContent = cfg.format(pts[pts.length - 1]);
                return { path: p, cfg, pts };
            });
            if (reduced) return;
            let interval = 0;
            let raf = 0;
            const stopSlide = () => {
                cancelAnimationFrame(raf);
                raf = 0;
            };
            const cio = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        g.removeAttribute('transform');
                        g.style.transformBox = 'fill-box';
                        g.style.transformOrigin = '50% 50%';
                        g.style.transform = 'none';
                        if (!interval) {
                            interval = window.setInterval(() => {
                                states.forEach((st) => {
                                    st.pts = [...st.pts.slice(1), nextChartPoint(st.pts, st.cfg, st.cfg.baseline)];
                                    st.path.setAttribute('d', chartPathD(st.pts));
                                    const vs = valueSpans.get(st.path.getAttribute('stroke') ?? '');
                                    if (vs) vs.textContent = st.cfg.format(st.pts[st.pts.length - 1]);
                                });
                                stopSlide();
                                const startedAt = performance.now();
                                const slide = (now: number) => {
                                    const progress = Math.min(1, (now - startedAt) / 300);
                                    g.style.transform = `translateX(${-0.8333333333333334 * progress}px)`;
                                    if (progress < 1) raf = requestAnimationFrame(slide);
                                };
                                raf = requestAnimationFrame(slide);
                            }, 300);
                        }
                    } else {
                        if (interval) window.clearInterval(interval);
                        interval = 0;
                        stopSlide();
                        g.style.transform = '';
                        g.setAttribute('transform', 'translate(-0.8333333333333334 0)');
                    }
                },
                { threshold: 0 },
            );
            cio.observe(svg.closest('div[class*="flex flex-col"]') ?? svg);
            cleanups.push(() => {
                cio.disconnect();
                if (interval) window.clearInterval(interval);
                stopSlide();
            });
        });

        // --- Terminal typing (plays once in view; click replays like the original) ---
        const promptSpan = [...root.querySelectorAll<HTMLElement>('span')].find(
            (s) => s.children.length === 0 && s.textContent === '$',
        );
        const termBody = promptSpan?.closest<HTMLElement>('div[class*="flex w-max flex-col"]');
        const termCard = termBody?.closest<HTMLElement>('div[class*="size-full"]');
        const startTerminal = () => {
            if (!termBody) return;
            termCard?.style.setProperty('--prompt-delay', '0.8s');
            termBody.querySelectorAll('[data-terminal-line]').forEach((el) => el.remove());
            const charSpans = termBody.querySelectorAll<HTMLElement>('span[class*="w-0"]');
            charSpans.forEach((s) => s.classList.remove('w-auto'));
            const cursor = termBody.querySelector<HTMLElement>('span[class*="bg-[#005CEC]"]');
            cursor?.classList.remove('opacity-0');
            void termBody.offsetWidth;
            if (reduced) {
                charSpans.forEach((s) => s.classList.add('w-auto'));
            } else {
                charSpans.forEach((s) => s.classList.add('w-auto'));
            }
            cursor?.classList.add('opacity-0');
            let acc = 0;
            TERMINAL_GROUPS.forEach((group) => {
                group.forEach((html, gi) => {
                    acc += gi === 0 ? 0.1 : 0.5;
                    const line = document.createElement('span');
                    line.setAttribute('data-terminal-line', '');
                    line.innerHTML = html;
                    line.style.opacity = '0';
                    termBody.appendChild(line);
                    // WAAPI with delay+fill both: a CSS transition set in the same frame as insertion never starts (no before-change style).
                    line.animate([{ opacity: 0 }, { opacity: 1 }], {
                        duration: 300,
                        delay: (0.9 + acc) * 1000,
                        easing: 'ease',
                        fill: 'both',
                    });
                });
            });
        };
        if (termCard) on(termCard, 'click', startTerminal);

        // --- Security rows reveal (staggered, click replays) ---
        const securityCard = [...root.querySelectorAll<HTMLElement>('div')].find((d) =>
            d.textContent.includes('DDoS protection & WAF'),
        );
        const revealSecurity = () => {
            securityCard?.querySelectorAll('.opacity-0').forEach((el) => {
                el.classList.remove('opacity-0', 'translate-y-1');
            });
        };
        const resetSecurity = () => {
            securityCard?.querySelectorAll('span').forEach((el) => {
                if (el.className.includes('delay-')) el.classList.add('opacity-0', 'translate-y-1');
            });
        };
        if (securityCard) {
            on(securityCard, 'click', () => {
                resetSecurity();
                requestAnimationFrame(() => requestAnimationFrame(revealSecurity));
            });
        }

        let tick = 0;
        let interval = 0;
        let firstTimeout = 0;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (!interval && !firstTimeout) {
                        firstTimeout = window.setTimeout(() => {
                            firstTimeout = 0;
                            tick += 1;
                            renderLogs(tick);
                            interval = window.setInterval(() => {
                                tick += 1;
                                renderLogs(tick);
                            }, LOG_INTERVAL);
                        }, LOG_INTERVAL + 65);
                    }
                } else {
                    if (interval) window.clearInterval(interval);
                    interval = 0;
                    if (firstTimeout) window.clearTimeout(firstTimeout);
                    firstTimeout = 0;
                }
            },
            { threshold: 0 },
        );
        io.observe(container?.parentElement ?? root);
        cleanups.push(() => io.disconnect());
        if (termCard) {
            const tio = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        window.setTimeout(startTerminal, 500);
                        tio.disconnect();
                    }
                },
                { threshold: 0.5 },
            );
            tio.observe(termCard);
            cleanups.push(() => tio.disconnect());
        }
        if (securityCard) {
            const sio = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        revealSecurity();
                        sio.disconnect();
                    }
                },
                { threshold: 0.5 },
            );
            sio.observe(securityCard);
            cleanups.push(() => sio.disconnect());
        }

        // --- Alert stack cycle (original: step every 5s while in view) ---
        const alertWrap = [...root.querySelectorAll<HTMLElement>('div')].find((d) =>
            d.className.includes('relative mt-4 h-16'),
        );
        const alertCards = alertWrap
            ? ([...alertWrap.children].filter((c) => c instanceof HTMLElement) as HTMLElement[])
            : [];
        if (alertWrap && alertCards.length) {
            let alertStep = 0;
            const applyAlerts = () => {
                const len = alertCards.length;
                const o = ((alertStep % len) + len) % len;
                const prevO = (((alertStep - 1) % len) + len) % len;
                alertCards.forEach((card, t) => {
                    const i = (o - t + len) % len;
                    const prevI = (prevO - t + len) % len;
                    card.style.zIndex = String(len - i);
                    card.getAnimations().forEach((a) => a.cancel());
                    card.animate(
                        [
                            { transform: `translateY(${prevI * -12}px) scale(${1 - prevI * 0.08})` },
                            { transform: `translateY(${i * -12}px) scale(${1 - i * 0.08})` },
                        ],
                        { duration: reduced ? 0 : 500, easing: 'ease-in-out', fill: 'both' },
                    );
                    card.firstElementChild?.classList.toggle('opacity-0', i !== 0);
                });
            };
            let alertInterval = 0;
            let alertInView = false;
            const alertStart = () => {
                if (alertInterval || document.hidden) return;
                alertInterval = window.setInterval(() => {
                    alertStep += 1;
                    applyAlerts();
                }, 5000);
            };
            const alertStop = () => {
                if (alertInterval) window.clearInterval(alertInterval);
                alertInterval = 0;
            };
            const alertIo = new IntersectionObserver(
                ([entry]) => {
                    alertInView = entry.isIntersecting;
                    if (alertInView) alertStart();
                    else alertStop();
                },
                { threshold: 0 },
            );
            alertIo.observe(alertWrap);
            const onAlertVis = () => {
                if (document.hidden) alertStop();
                else if (alertInView) alertStart();
            };
            document.addEventListener('visibilitychange', onAlertVis);
            cleanups.push(() => {
                alertIo.disconnect();
                document.removeEventListener('visibilitychange', onAlertVis);
                alertStop();
                alertCards.forEach((c) => c.getAnimations().forEach((a) => a.cancel()));
            });
        }

        return () => {
            cleanups.forEach((fn) => fn());
            if (interval) window.clearInterval(interval);
            if (firstTimeout) window.clearTimeout(firstTimeout);
        };
    }, []);

    return (
        <section
            ref={rootRef}
            id="run"
            aria-labelledby="run-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-0 lg:pb-0"
        >
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 max-w-none">
                    <h2
                        id="run-title"
                        className="text-xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink block"
                    >
                        <span className="block text-2xl/[1.3] tracking-[-0.02em] text-balance">
                            {'Full visibility without the setup.'}
                        </span>{' '}
                        <span className="mt-4 block max-w-[44rem] text-[17px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:text-current">
                            {"Problems don't wait for business hours. Laravel Cloud catches them before your users do."}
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
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem)"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Catch issues before they become fire alarms.'}</strong>
                        {' Per-app resource, deployment, and billing alerts, sent by email or Slack.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) max-sm:mb-6"
                    >
                        <div
                            className="size-full mask-x-from-[calc(100%-var(--padding-x))] mask-b-from-[calc(100%-2rem)] px-(--padding-x) pt-6 select-none"
                            aria-hidden="true"
                        >
                            <div className="relative mt-4 h-16 w-full">
                                <div
                                    className="absolute top-0 left-1/2 flex h-16 w-full max-w-[340px] -translate-x-1/2 items-center gap-3.5 rounded-lg bg-white p-3 [font-feature-settings:normal] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]"
                                    style={{ zIndex: '3', opacity: '1', transform: 'none' } as React.CSSProperties}
                                >
                                    <div className="flex min-w-0 items-center gap-3.5 transition-opacity duration-500 ease-in-out">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[rgba(0,0,45,0.09)]">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                className="size-6"
                                            >
                                                <path
                                                    fill="#e01e5a"
                                                    d="M5.041 15.188a2.527 2.527 0 0 1-2.52 2.521 2.527 2.527 0 0 1-2.522-2.52 2.527 2.527 0 0 1 2.521-2.522h2.521zm1.27 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313a2.527 2.527 0 0 1-2.52 2.521 2.527 2.527 0 0 1-2.522-2.521z"
                                                ></path>
                                                <path
                                                    fill="#36c5f0"
                                                    d="M8.832 5.042a2.527 2.527 0 0 1-2.521-2.521A2.527 2.527 0 0 1 8.832 0a2.527 2.527 0 0 1 2.521 2.521v2.521zm.001 1.27a2.527 2.527 0 0 1 2.521 2.521 2.527 2.527 0 0 1-2.521 2.522H2.52A2.527 2.527 0 0 1 0 8.833a2.527 2.527 0 0 1 2.52-2.52z"
                                                ></path>
                                                <path
                                                    fill="#2eb67d"
                                                    d="M18.958 8.833a2.527 2.527 0 0 1 2.522-2.52A2.527 2.527 0 0 1 24 8.832a2.527 2.527 0 0 1-2.52 2.521h-2.522zm-1.269.001a2.527 2.527 0 0 1-2.521 2.52 2.527 2.527 0 0 1-2.522-2.52V2.52A2.527 2.527 0 0 1 15.167 0a2.527 2.527 0 0 1 2.523 2.52z"
                                                ></path>
                                                <path
                                                    fill="#ecb22e"
                                                    d="M15.168 18.98a2.527 2.527 0 0 1 2.52 2.521 2.527 2.527 0 0 1-2.52 2.521 2.527 2.527 0 0 1-2.522-2.521V18.98zm0-1.27a2.527 2.527 0 0 1-2.522-2.522 2.527 2.527 0 0 1 2.521-2.52h6.313a2.527 2.527 0 0 1 2.521 2.52 2.527 2.527 0 0 1-2.52 2.521z"
                                                ></path>
                                            </svg>
                                        </div>
                                        <div className="flex min-w-0 flex-col">
                                            <span className="truncate text-sm font-medium text-[#1C2024]">
                                                {'New message from Laravel Cloud'}
                                            </span>
                                            <span className="truncate text-[13px] text-[#60646C]">
                                                {'High CPU usage detected in production.'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-1/2 flex h-16 w-full max-w-[340px] -translate-x-1/2 items-center gap-3.5 rounded-lg bg-white p-3 [font-feature-settings:normal] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]"
                                    style={
                                        {
                                            zIndex: '1',
                                            opacity: '1',
                                            transform: 'translateY(-24px) scale(0.84)',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex min-w-0 items-center gap-3.5 transition-opacity duration-500 ease-in-out opacity-0">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[rgba(0,0,45,0.09)]">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 23 18"
                                                className="w-6"
                                            >
                                                <path
                                                    fill="#4285f4"
                                                    d="M1.568 17.524h3.66V8.496L0 4.514V15.93a1.58 1.58 0 0 0 1.568 1.593"
                                                ></path>
                                                <path
                                                    fill="#34a853"
                                                    d="M17.773 17.524h3.659A1.58 1.58 0 0 0 23 15.93V4.514l-5.227 3.982"
                                                ></path>
                                                <path
                                                    fill="#fbbc04"
                                                    d="M17.773 1.593v6.903L23 4.514V2.39C23 .42 20.786-.704 19.236.478"
                                                ></path>
                                                <path
                                                    fill="#ea4335"
                                                    d="M5.227 8.496V1.593l6.273 4.78 6.273-4.78v6.903l-6.273 4.78"
                                                ></path>
                                                <path
                                                    fill="#c5221f"
                                                    d="M0 2.39v2.124l5.227 3.982V1.593L3.764.478C2.21-.704 0 .42 0 2.39"
                                                ></path>
                                            </svg>
                                        </div>
                                        <div className="flex min-w-0 flex-col">
                                            <span className="truncate text-sm font-medium text-[#1C2024]">
                                                {'New mail from Laravel Cloud'}
                                            </span>
                                            <span className="truncate text-[13px] text-[#60646C]">
                                                {"You've used 95% of your storage."}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-1/2 flex h-16 w-full max-w-[340px] -translate-x-1/2 items-center gap-3.5 rounded-lg bg-white p-3 [font-feature-settings:normal] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]"
                                    style={
                                        {
                                            zIndex: '2',
                                            opacity: '1',
                                            transform: 'translateY(-12px) scale(0.92)',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex min-w-0 items-center gap-3.5 transition-opacity duration-500 ease-in-out opacity-0">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-[rgba(0,0,45,0.09)]">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                className="size-6"
                                            >
                                                <path
                                                    fill="#e01e5a"
                                                    d="M5.041 15.188a2.527 2.527 0 0 1-2.52 2.521 2.527 2.527 0 0 1-2.522-2.52 2.527 2.527 0 0 1 2.521-2.522h2.521zm1.27 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313a2.527 2.527 0 0 1-2.52 2.521 2.527 2.527 0 0 1-2.522-2.521z"
                                                ></path>
                                                <path
                                                    fill="#36c5f0"
                                                    d="M8.832 5.042a2.527 2.527 0 0 1-2.521-2.521A2.527 2.527 0 0 1 8.832 0a2.527 2.527 0 0 1 2.521 2.521v2.521zm.001 1.27a2.527 2.527 0 0 1 2.521 2.521 2.527 2.527 0 0 1-2.521 2.522H2.52A2.527 2.527 0 0 1 0 8.833a2.527 2.527 0 0 1 2.52-2.52z"
                                                ></path>
                                                <path
                                                    fill="#2eb67d"
                                                    d="M18.958 8.833a2.527 2.527 0 0 1 2.522-2.52A2.527 2.527 0 0 1 24 8.832a2.527 2.527 0 0 1-2.52 2.521h-2.522zm-1.269.001a2.527 2.527 0 0 1-2.521 2.52 2.527 2.527 0 0 1-2.522-2.52V2.52A2.527 2.527 0 0 1 15.167 0a2.527 2.527 0 0 1 2.523 2.52z"
                                                ></path>
                                                <path
                                                    fill="#ecb22e"
                                                    d="M15.168 18.98a2.527 2.527 0 0 1 2.52 2.521 2.527 2.527 0 0 1-2.52 2.521 2.527 2.527 0 0 1-2.522-2.521V18.98zm0-1.27a2.527 2.527 0 0 1-2.522-2.522 2.527 2.527 0 0 1 2.521-2.52h6.313a2.527 2.527 0 0 1 2.521 2.52 2.527 2.527 0 0 1-2.52 2.521z"
                                                ></path>
                                            </svg>
                                        </div>
                                        <div className="flex min-w-0 flex-col">
                                            <span className="truncate text-sm font-medium text-[#1C2024]">
                                                {'New message from Laravel Cloud'}
                                            </span>
                                            <span className="truncate text-[13px] text-[#60646C]">
                                                {"You've reached 80% of your set spending."}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 grid w-full">
                                <div
                                    className="col-start-1 row-start-1 w-full max-w-[390px] justify-self-center rounded-lg bg-[#F9F9FB] [font-feature-settings:normal] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04),0px_0px_0px_1px_rgba(0,0,47,0.1)] transition-opacity"
                                    style={
                                        {
                                            zIndex: '3',
                                            transform: 'translateX(calc(0 * (100% + 0.75rem)))',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex flex-col px-1 pb-1">
                                        <div className="flex h-11 items-center justify-between gap-4 px-3.5">
                                            <span className="text-sm/5 font-medium whitespace-nowrap text-[#60646C]">
                                                {'App'}
                                            </span>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className="h-2 w-[3px] shrink-0 rounded-full"
                                                            style={
                                                                { backgroundColor: '#009869' } as React.CSSProperties
                                                            }
                                                        ></span>
                                                        <span className="font-medium text-default">{'MEM'}</span>
                                                    </div>
                                                    <span
                                                        className="text-right font-semibold text-strong tabular-nums"
                                                        style={{ minWidth: '3ch' } as React.CSSProperties}
                                                    >
                                                        {'55%'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className="h-2 w-[3px] shrink-0 rounded-full"
                                                            style={
                                                                { backgroundColor: '#006cff' } as React.CSSProperties
                                                            }
                                                        ></span>
                                                        <span className="font-medium text-default">{'CPU'}</span>
                                                    </div>
                                                    <span
                                                        className="text-right font-semibold text-strong tabular-nums"
                                                        style={{ minWidth: '3ch' } as React.CSSProperties}
                                                    >
                                                        {'90%'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="rounded-md bg-white p-3.5 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]">
                                            <div className="flex h-[102px] flex-col">
                                                <div
                                                    className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                                                    aria-hidden="true"
                                                >
                                                    <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                                                        <defs>
                                                            <pattern
                                                                id="_R_1bd377f_"
                                                                width="8"
                                                                height="8"
                                                                patternUnits="userSpaceOnUse"
                                                            >
                                                                <line
                                                                    x1="0.5"
                                                                    y1="0"
                                                                    x2="0.5"
                                                                    y2="8"
                                                                    stroke="currentColor"
                                                                    strokeWidth="1"
                                                                ></line>
                                                            </pattern>
                                                        </defs>
                                                        <rect
                                                            width="100%"
                                                            height="100%"
                                                            fill="url(#_R_1bd377f_)"
                                                        ></rect>
                                                    </svg>
                                                    <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                                                        {'100%'}
                                                    </span>
                                                    <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                                                        {'0%'}
                                                    </span>
                                                    <svg
                                                        viewBox="0 0 100 100"
                                                        preserveAspectRatio="none"
                                                        className="absolute inset-0 size-full"
                                                    >
                                                        <g transform="translate(-0.8333333333333334 0)">
                                                            <path
                                                                d="M0.00,48.56 L0.83,50.11 L1.67,47.09 L2.50,45.04 L3.33,46.19 L4.17,42.15 L5.00,37.42 L5.83,38.80 L6.67,34.89 L7.50,31.05 L8.33,37.28 L9.17,41.32 L10.00,37.01 L10.83,41.84 L11.67,45.46 L12.50,49.27 L13.33,49.89 L14.17,46.03 L15.00,48.16 L15.83,48.42 L16.67,48.62 L17.50,49.45 L18.33,52.89 L19.17,56.77 L20.00,58.84 L20.83,61.77 L21.67,58.05 L22.50,58.40 L23.33,56.79 L24.17,57.60 L25.00,58.81 L25.83,60.22 L26.67,60.32 L27.50,57.93 L28.33,53.26 L29.17,51.01 L30.00,46.28 L30.83,49.29 L31.67,45.16 L32.50,41.60 L33.33,39.39 L34.17,36.54 L35.00,35.92 L35.83,38.67 L36.67,41.71 L37.50,43.01 L38.33,44.58 L39.17,48.58 L40.00,45.57 L40.83,49.39 L41.67,52.38 L42.50,51.99 L43.33,49.24 L44.17,50.80 L45.00,47.42 L45.83,45.36 L46.67,45.07 L47.50,45.89 L48.33,50.29 L49.17,45.82 L50.00,43.49 L50.83,44.54 L51.67,43.03 L52.50,43.19 L53.33,40.86 L54.17,42.85 L55.00,42.48 L55.83,43.66 L56.67,41.00 L57.50,38.66 L58.33,37.82 L59.17,38.65 L60.00,39.88 L60.83,44.23 L61.67,47.05 L62.50,48.45 L63.33,52.62 L64.17,48.73 L65.00,44.96 L65.83,46.93 L66.67,49.47 L67.50,48.34 L68.33,49.91 L69.17,52.41 L70.00,46.86 L70.83,48.12 L71.67,51.62 L72.50,49.23 L73.33,48.12 L74.17,49.18 L75.00,52.52 L75.83,50.69 L76.67,50.16 L77.50,46.15 L78.33,42.58 L79.17,47.18 L80.00,45.11 L80.83,47.79 L81.67,50.26 L82.50,45.41 L83.33,46.95 L84.17,43.10 L85.00,40.68 L85.83,40.52 L86.67,39.72 L87.50,40.67 L88.33,39.02 L89.17,40.71 L90.00,39.61 L90.83,43.82 L91.67,46.75 L92.50,47.88 L93.33,44.01 L94.17,41.89 L95.00,43.02 L95.83,45.84 L96.67,44.11 L97.50,48.90 L98.33,49.99 L99.17,48.45 L100.00,46.96 L100.83,50.39"
                                                                fill="none"
                                                                stroke="#009869"
                                                                strokeWidth="2.25"
                                                                strokeLinejoin="round"
                                                                strokeLinecap="round"
                                                                vector-effect="non-scaling-stroke"
                                                            ></path>
                                                            <path
                                                                d="M0.00,67.19 L0.83,69.75 L1.67,69.13 L2.50,70.51 L3.33,69.40 L4.17,71.95 L5.00,74.25 L5.83,75.82 L6.67,73.82 L7.50,75.60 L8.33,76.03 L9.17,77.94 L10.00,78.55 L10.83,79.91 L11.67,81.02 L12.50,78.86 L13.33,77.80 L14.17,78.75 L15.00,76.76 L15.83,78.13 L16.67,75.53 L17.50,76.44 L18.33,76.23 L19.17,77.36 L20.00,74.74 L20.83,76.25 L21.67,76.51 L22.50,73.83 L23.33,74.17 L24.17,75.80 L25.00,73.10 L25.83,72.42 L26.67,71.63 L27.50,69.99 L28.33,71.17 L29.17,72.08 L30.00,71.09 L30.83,68.33 L31.67,69.27 L32.50,68.11 L33.33,65.76 L34.17,65.83 L35.00,64.88 L35.83,64.80 L36.67,62.49 L37.50,60.09 L38.33,57.66 L39.17,56.55 L40.00,56.14 L40.83,56.81 L41.67,55.94 L42.50,55.22 L43.33,53.10 L44.17,54.26 L45.00,51.70 L45.83,52.30 L46.67,53.60 L47.50,50.94 L48.33,51.67 L49.17,48.13 L50.00,45.10 L50.83,45.97 L51.67,43.23 L52.50,43.27 L53.33,41.11 L54.17,38.34 L55.00,34.95 L55.83,33.00 L56.67,34.19 L57.50,31.46 L58.33,32.19 L59.17,33.44 L60.00,30.35 L60.83,30.86 L61.67,30.52 L62.50,27.86 L63.33,25.44 L64.17,25.54 L65.00,22.01 L65.83,21.98 L66.67,21.17 L67.50,20.48 L68.33,20.50 L69.17,22.03 L70.00,21.58 L70.83,18.14 L71.67,18.92 L72.50,16.60 L73.33,17.25 L74.17,17.59 L75.00,16.25 L75.83,18.01 L76.67,19.10 L77.50,20.64 L78.33,21.06 L79.17,17.92 L80.00,19.52 L80.83,20.33 L81.67,17.69 L82.50,15.32 L83.33,16.94 L84.17,18.72 L85.00,17.78 L85.83,17.43 L86.67,18.55 L87.50,17.96 L88.33,16.48 L89.17,13.58 L90.00,12.98 L90.83,14.40 L91.67,13.20 L92.50,13.07 L93.33,13.76 L94.17,15.38 L95.00,16.10 L95.83,16.10 L96.67,16.84 L97.50,17.56 L98.33,15.67 L99.17,16.05 L100.00,15.71 L100.83,15.10"
                                                                fill="none"
                                                                stroke="#006cff"
                                                                strokeWidth="2.25"
                                                                strokeLinejoin="round"
                                                                strokeLinecap="round"
                                                                vector-effect="non-scaling-stroke"
                                                            ></path>
                                                        </g>
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="col-start-1 row-start-1 w-full max-w-[390px] justify-self-center rounded-lg bg-[#F9F9FB] [font-feature-settings:normal] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04),0px_0px_0px_1px_rgba(0,0,47,0.1)] transition-opacity opacity-50"
                                    style={
                                        {
                                            zIndex: '2',
                                            transform: 'translateX(calc(1 * (100% + 0.75rem)))',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex flex-col px-1 pb-1">
                                        <div className="flex h-11 items-center justify-between gap-4 px-3.5">
                                            <span className="text-sm/5 font-medium whitespace-nowrap text-[#60646C]">
                                                {'Storage'}
                                            </span>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-medium text-default">{'Total'}</span>
                                                    </div>
                                                    <span
                                                        className="text-right font-semibold text-strong tabular-nums"
                                                        style={{ minWidth: '6ch' } as React.CSSProperties}
                                                    >
                                                        {'9.5 GB'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="rounded-md bg-white p-3.5 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]">
                                            <div className="flex h-[102px] flex-col">
                                                <div
                                                    className="relative min-h-0 flex-1 border-y border-slate-light-alpha-6"
                                                    aria-hidden="true"
                                                >
                                                    <svg className="absolute inset-0 size-full text-slate-light-alpha-3">
                                                        <defs>
                                                            <pattern
                                                                id="_R_1bl377f_"
                                                                width="8"
                                                                height="8"
                                                                patternUnits="userSpaceOnUse"
                                                            >
                                                                <line
                                                                    x1="0.5"
                                                                    y1="0"
                                                                    x2="0.5"
                                                                    y2="8"
                                                                    stroke="currentColor"
                                                                    strokeWidth="1"
                                                                ></line>
                                                            </pattern>
                                                        </defs>
                                                        <rect
                                                            width="100%"
                                                            height="100%"
                                                            fill="url(#_R_1bl377f_)"
                                                        ></rect>
                                                    </svg>
                                                    <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums top-0 -translate-y-1/2">
                                                        {'10 GB'}
                                                    </span>
                                                    <span className="absolute left-0 bg-white pr-0.5 text-[12px]/[1.2] whitespace-nowrap text-weak tabular-nums bottom-1">
                                                        {'0 GB'}
                                                    </span>
                                                    <svg
                                                        viewBox="0 0 100 100"
                                                        preserveAspectRatio="none"
                                                        className="absolute inset-0 size-full"
                                                    >
                                                        <g transform="translate(-0.8333333333333334 0)">
                                                            <path
                                                                d="M0.00,50.00 L0.83,50.00 L1.67,50.00 L2.50,51.55 L3.33,51.55 L4.17,51.55 L5.00,51.55 L5.83,51.55 L6.67,51.55 L7.50,51.55 L8.33,51.55 L9.17,51.55 L10.00,51.55 L10.83,51.55 L11.67,51.55 L12.50,51.55 L13.33,51.55 L14.17,51.55 L15.00,51.55 L15.83,51.55 L16.67,51.55 L17.50,51.55 L18.33,51.55 L19.17,51.55 L20.00,51.55 L20.83,51.55 L21.67,51.55 L22.50,43.45 L23.33,43.45 L24.17,43.45 L25.00,43.45 L25.83,43.45 L26.67,43.45 L27.50,43.45 L28.33,43.45 L29.17,43.45 L30.00,43.45 L30.83,43.45 L31.67,43.45 L32.50,43.45 L33.33,43.45 L34.17,43.45 L35.00,43.45 L35.83,43.45 L36.67,43.45 L37.50,43.45 L38.33,43.45 L39.17,43.45 L40.00,43.45 L40.83,43.45 L41.67,43.45 L42.50,23.39 L43.33,23.39 L44.17,23.39 L45.00,23.39 L45.83,23.39 L46.67,23.39 L47.50,23.39 L48.33,23.39 L49.17,23.39 L50.00,23.39 L50.83,23.39 L51.67,23.39 L52.50,23.39 L53.33,23.39 L54.17,23.39 L55.00,23.39 L55.83,23.39 L56.67,23.39 L57.50,23.39 L58.33,23.39 L59.17,23.39 L60.00,23.39 L60.83,23.39 L61.67,23.39 L62.50,6.92 L63.33,6.92 L64.17,6.92 L65.00,6.92 L65.83,6.92 L66.67,6.92 L67.50,6.92 L68.33,6.92 L69.17,6.92 L70.00,6.92 L70.83,6.92 L71.67,6.92 L72.50,6.92 L73.33,6.92 L74.17,6.92 L75.00,6.92 L75.83,6.92 L76.67,6.92 L77.50,6.92 L78.33,6.92 L79.17,6.92 L80.00,6.92 L80.83,6.92 L81.67,6.92 L82.50,4.00 L83.33,4.00 L84.17,4.00 L85.00,4.00 L85.83,4.00 L86.67,4.00 L87.50,4.00 L88.33,4.00 L89.17,4.00 L90.00,4.00 L90.83,4.00 L91.67,4.00 L92.50,4.00 L93.33,4.00 L94.17,4.00 L95.00,4.00 L95.83,4.00 L96.67,4.00 L97.50,4.00 L98.33,4.00 L99.17,4.00 L100.00,4.00 L100.83,4.00"
                                                                fill="none"
                                                                stroke="#9ca3af"
                                                                strokeWidth="2.25"
                                                                strokeLinejoin="round"
                                                                strokeLinecap="round"
                                                                vector-effect="non-scaling-stroke"
                                                            ></path>
                                                        </g>
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className="col-start-1 row-start-1 w-full max-w-[390px] justify-self-center rounded-lg bg-[#F9F9FB] [font-feature-settings:normal] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04),0px_0px_0px_1px_rgba(0,0,47,0.1)] transition-opacity opacity-50"
                                    style={
                                        {
                                            zIndex: '1',
                                            transform: 'translateX(calc(-1 * (100% + 0.75rem)))',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex h-full flex-col px-1 pb-1 text-sm/[1.5]">
                                        <div className="flex h-11 shrink-0 items-center justify-between gap-4 px-3.5">
                                            <span className="font-medium whitespace-nowrap text-[#60646C]">
                                                {'Spending limit'}
                                            </span>
                                            <div className="flex items-center gap-1 text-[13px]/5 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span
                                                        className="h-2 w-[3px] shrink-0 rounded-full"
                                                        style={{ backgroundColor: '#FFB224' } as React.CSSProperties}
                                                    ></span>
                                                    <span className="font-medium text-default">{'Total'}</span>
                                                </div>
                                                <span
                                                    className="text-right font-semibold text-strong tabular-nums"
                                                    style={{ minWidth: '6ch' } as React.CSSProperties}
                                                >
                                                    <span>{'$24.00'}</span>
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex flex-1 flex-col gap-3.5 rounded-md bg-white p-3.5 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]">
                                            <span className="font-medium whitespace-nowrap text-[#60646C] tabular-nums">
                                                <span>{'20% remaining'}</span>
                                                {' in this billing period'}
                                            </span>
                                            <div className="flex items-center gap-0.5">
                                                <div
                                                    className="h-1 rounded-full bg-[#FFB224]"
                                                    style={{ width: '80%' } as React.CSSProperties}
                                                ></div>
                                                <div className="h-1 flex-1 rounded-full bg-[#F0F0F3]"></div>
                                            </div>
                                            <div className="flex items-center justify-between gap-4 font-medium whitespace-nowrap">
                                                <span className="text-[#8B8D98]">{'Resets on May 16'}</span>
                                                <span className="text-[#1C2024] tabular-nums">{'$6.00 left'}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem)"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>
                            <a href="/cloud/monitoring">
                                {'Application logs, usage, metrics, and request status codes'}
                            </a>
                            {','}
                        </strong>{' '}
                        {'all visible in the dashboard, without the SSH.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) max-sm:mb-6"
                    >
                        <div
                            className="size-full overflow-hidden mask-r-from-75% mask-r-to-95% mask-b-from-80% pt-6 pl-(--padding-x) select-none"
                            aria-hidden="true"
                        >
                            <div className="relative min-h-full w-[700px] font-mono font-medium text-[#1C2024] [--entry-gap:0.5rem] [--entry-height:2.5rem]">
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '8' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:22'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'Cache cleared for application settings.'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '9' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:21'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#8B8D98]">{'[NOTICE]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'Login throttled after repeated attempts.'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity] opacity-0"
                                    style={{ '--y': '10' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:19'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'[Deploy: 163] Inertia SSR starting...'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] transition-opacity"
                                    style={{ '--y': '0' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '0', transform: 'translateY(-16px)' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:34'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'[Deploy: 163] App cluster starting...'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '1' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:33'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'[Deploy: 162] App cluster shutdown drain, still accepting requests...'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '2' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:31'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#8B8D98]">{'[NOTICE]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {
                                                'User session invalidated due to concurrent login from a new device; previous session tokens revoked.'
                                            }
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '3' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:30'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'Avatar upload completed successfully.'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '4' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:28'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="inline-flex h-5 items-center rounded-sm px-2 bg-[#FEFBE9] text-[#AB6400] shadow-[inset_0px_0px_0px_1px_rgba(255,186,24,0.35)]">
                                                {'WARNING'}
                                            </span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'Attempt to write to /var/log/app.log failed due to permissions.'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '5' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:27'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'Password reset link issued.'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '6' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:25'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="inline-flex h-5 items-center rounded-sm px-2 bg-[#FFF7F7] text-[#CE2C31] shadow-[inset_0px_0px_0px_1px_rgba(206,44,49,0.2)]">
                                                {'ERROR'}
                                            </span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {
                                                'Uncaught exception during order placement; transaction rolled back and checkout session marked as failed.'
                                            }
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                                <div
                                    className="absolute top-0 left-0 h-10 w-full translate-y-[calc(var(--y)*(var(--entry-height)+var(--entry-gap)))] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-safe:transition-[translate,opacity]"
                                    style={{ '--y': '7' } as React.CSSProperties}
                                >
                                    <div
                                        className="flex size-full items-center gap-2.5 rounded-md bg-white px-3 [font-feature-settings:normal] text-xs shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]"
                                        style={{ opacity: '1', transform: 'none' } as React.CSSProperties}
                                    >
                                        <div className="shrink-0">
                                            <span className="inline-block w-[19ch]">{'2026-12-12 15:09:24'}</span>{' '}
                                            <span className="text-[#8B8D98]">{'UTC'}</span>
                                        </div>
                                        <div className="shrink-0">
                                            <span className="text-[#005CEC]">{'[INFO]'}</span>
                                        </div>
                                        <div className="min-w-0 grow truncate font-normal text-[#60646C]">
                                            {'Processing jobs from the [default] queue.'}
                                        </div>
                                        <div className="shrink-0 font-medium text-[#8B8D98]">{'APP'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem)"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Command line meets coding agent.'}</strong>
                        {
                            ' Deploy, tail logs, run framework commands, or let an agent manage it all through the Cloud CLI and MCP server.'
                        }
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) max-sm:mb-6"
                    >
                        <div
                            style={{ '--prompt-delay': '0.8s' } as React.CSSProperties}
                            className="size-full mask-r-from-[calc(100%-var(--padding-x))] mask-b-from-80% mask-b-to-95% px-(--padding-x) pt-6 select-none"
                            aria-hidden="true"
                        >
                            <div className="min-h-[calc(100%+2rem)] w-[calc(100%+var(--padding-x))] overflow-hidden rounded-lg bg-white [font-feature-settings:normal] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.06),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_0px_0px_1px_rgba(0,26,51,0.16)]">
                                <div className="flex h-10 items-center justify-between gap-4 border-b border-[rgba(0,0,45,0.09)] bg-[#F9F9FB] text-[#8B8D98]">
                                    <div className="flex h-10 divide-x divide-[rgba(0,0,45,0.09)]">
                                        <div className="flex shrink-0 items-center gap-1.5 px-4">
                                            <div className="size-2 rounded-full bg-[#E0E1E6]"></div>
                                            <div className="size-2 rounded-full bg-[#E0E1E6]"></div>
                                            <div className="size-2 rounded-full bg-[#E0E1E6]"></div>
                                        </div>
                                        <div className="flex items-center gap-1 px-3">
                                            <svg
                                                className="size-4"
                                                viewBox="0 0 16 16"
                                                fill="none"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M2.33325 2C1.78097 2 1.33325 2.44772 1.33325 3V12.3333C1.33325 12.8856 1.78097 13.3333 2.33325 13.3333H13.6666C14.2189 13.3333 14.6666 12.8856 14.6666 12.3333V5C14.6666 4.44772 14.2189 4 13.6666 4H8.35671C8.24526 4 8.14118 3.9443 8.07936 3.85157L7.14185 2.4453C6.95638 2.1671 6.64415 2 6.3098 2H2.33325Z"
                                                    fill="currentColor"
                                                ></path>
                                            </svg>
                                            <span className="truncate text-[13px] text-[#60646C]">
                                                {'~/development/laravel-website'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex w-max flex-col gap-1 px-5 pt-5 font-mono text-[13px]/5 whitespace-pre text-[#1C2024]">
                                    <span>
                                        <span className="text-[#8B8D98]">{'$'}</span>{' '}
                                        <span className="text-[#005CEC]">
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.03s' } as React.CSSProperties}
                                            >
                                                {'c'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.06s' } as React.CSSProperties}
                                            >
                                                {'l'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.09s' } as React.CSSProperties}
                                            >
                                                {'o'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.12s' } as React.CSSProperties}
                                            >
                                                {'u'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.15s' } as React.CSSProperties}
                                            >
                                                {'d'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.18s' } as React.CSSProperties}
                                            >
                                                {' '}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.21s' } as React.CSSProperties}
                                            >
                                                {'s'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.24s' } as React.CSSProperties}
                                            >
                                                {'h'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.27s' } as React.CSSProperties}
                                            >
                                                {'i'}
                                            </span>
                                            <span
                                                className="inline-block w-0 overflow-clip align-top whitespace-pre transition-discrete"
                                                style={{ transitionDelay: '0.3s' } as React.CSSProperties}
                                            >
                                                {'p'}
                                            </span>
                                        </span>
                                        <span className="ml-[3px] inline-block h-[1lh] w-1.5 bg-[#005CEC] align-top opacity-100 delay-(--prompt-delay)"></span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem)"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Security automatically configured.'}</strong>
                        {' Identity, access control, and compliance, ready out of the box.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) max-sm:aspect-auto max-sm:pb-6"
                    >
                        <div className="size-full px-(--padding-x) pt-6 select-none" aria-hidden="true">
                            <div className="relative mx-auto flex w-full max-w-[540px] flex-col rounded-lg bg-[#F9F9FB] px-1 pb-1 [font-feature-settings:normal] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.04),0px_0px_0px_1px_rgba(0,0,47,0.1)]">
                                <div>
                                    <div className="flex h-11 items-center justify-between gap-2 pr-3 pl-2">
                                        <span className="flex items-center gap-2">
                                            <svg
                                                className="size-5 shrink-0"
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M9.4 3.2a1.9 1.9 0 0 1 1.2 0l4.4 1.5c.6.2 1 .8 1 1.4v3.6c0 3.7-2.9 5.7-5.6 7.1a.9.9 0 0 1-.8 0C6.9 15.4 4 13.4 4 9.7V6.1c0-.6.4-1.2 1-1.4z"
                                                    stroke="rgba(0,8,48,0.275)"
                                                    strokeWidth="1.5"
                                                    strokeLinejoin="round"
                                                ></path>
                                                <path
                                                    d="m7.75 9.75 1.5 1.5 3-3"
                                                    stroke="rgba(0,8,48,0.275)"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                ></path>
                                            </svg>
                                            <span className="text-sm font-medium whitespace-nowrap text-[#60646C]">
                                                {'Environment secure'}
                                            </span>
                                        </span>
                                        <span className="flex items-center gap-1.5 text-sm text-[#8B8D98]">
                                            <span className="relative flex size-3 items-center justify-center">
                                                <span className="absolute size-full rounded-full bg-[#E0E1E6] [--from-scale:0.5] [--to-scale:1.1] [animation-play-state:var(--play-state,running)]! motion-safe:animate-ping"></span>
                                                <span className="relative size-1.5 rounded-full bg-[#B9BBC6]"></span>
                                            </span>
                                            {'Monitoring'}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex flex-col rounded-md bg-white p-1 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]">
                                    <div
                                        className="flex items-center justify-between gap-4 rounded-[4px] py-2.5 pr-2 pl-2 text-sm transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]"
                                        style={{ '--delay': '0s' } as React.CSSProperties}
                                    >
                                        <span className="min-w-0 truncate text-[#1C2024] transition-opacity delay-(--delay) duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            {'DDoS protection & WAF'}
                                        </span>
                                        <span className="transition-opacity delay-[calc(var(--delay)+0.2s)] duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            <span className="flex h-5 shrink-0 items-center rounded-sm px-2 text-xs/[18px] font-medium whitespace-nowrap bg-[#F4FBF7] text-[#208368] shadow-[inset_0px_0px_0px_1px_rgba(0,168,81,0.16)]">
                                                {'Enabled'}
                                            </span>
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between gap-4 rounded-[4px] py-2.5 pr-2 pl-2 text-sm transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]"
                                        style={{ '--delay': '0.4s' } as React.CSSProperties}
                                    >
                                        <span className="min-w-0 truncate text-[#1C2024] transition-opacity delay-(--delay) duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            {'SOC 2, HIPAA & GDPR'}
                                        </span>
                                        <span className="transition-opacity delay-[calc(var(--delay)+0.2s)] duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            <span className="flex h-5 shrink-0 items-center rounded-sm px-2 text-xs/[18px] font-medium whitespace-nowrap bg-[#F4FBF7] text-[#208368] shadow-[inset_0px_0px_0px_1px_rgba(0,168,81,0.16)]">
                                                {'Enabled'}
                                            </span>
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between gap-4 rounded-[4px] py-2.5 pr-2 pl-2 text-sm transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]"
                                        style={{ '--delay': '0.8s' } as React.CSSProperties}
                                    >
                                        <span className="min-w-0 truncate text-[#1C2024] transition-opacity delay-(--delay) duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            {'SSO & enforced 2FA'}
                                        </span>
                                        <span className="transition-opacity delay-[calc(var(--delay)+0.2s)] duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            <span className="flex h-5 shrink-0 items-center rounded-sm px-2 text-xs/[18px] font-medium whitespace-nowrap bg-[#F4FBF7] text-[#208368] shadow-[inset_0px_0px_0px_1px_rgba(0,168,81,0.16)]">
                                                {'Enabled'}
                                            </span>
                                        </span>
                                    </div>
                                    <div
                                        className="flex items-center justify-between gap-4 rounded-[4px] py-2.5 pr-2 pl-2 text-sm transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]"
                                        style={{ '--delay': '1.2000000000000002s' } as React.CSSProperties}
                                    >
                                        <span className="min-w-0 truncate text-[#1C2024] transition-opacity delay-(--delay) duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            {'Automatic SSL'}
                                        </span>
                                        <span className="transition-opacity delay-[calc(var(--delay)+0.2s)] duration-500 motion-safe:transition-[opacity,translate] translate-y-1 opacity-0">
                                            <span className="flex h-5 shrink-0 items-center rounded-sm px-2 text-xs/[18px] font-medium whitespace-nowrap bg-[#F4FBF7] text-[#208368] shadow-[inset_0px_0px_0px_1px_rgba(0,168,81,0.16)]">
                                                {'Enabled'}
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
            </ul>
        </section>
    );
}
