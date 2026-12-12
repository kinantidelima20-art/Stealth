import { useEffect, useRef } from 'react';

export function FrameworksSection() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const illus = [...root.querySelectorAll<HTMLElement>('[data-illustration]')].find((el) =>
            el.textContent.includes('Importing'),
        );
        if (!illus) return;
        const mirror = illus.querySelector<SVGGElement>('svg > g');
        if (!mirror) return;
        const stacks = [...mirror.querySelectorAll(':scope > g[transform^="translate("]')];
        if (stacks.length < 2) return;
        const LOGO_SEQ = [
            ['next', 'laravel'],
            ['nuxt', 'symfony'],
            ['next', 'express'],
            ['nuxt', 'laravel'],
            ['next', 'symfony'],
            ['nuxt', 'express'],
        ] as const;
        const LOGO_BY_TRANSFORM: Record<string, string> = {
            'translate(82 95)': 'next',
            'translate(79.5 101)': 'nuxt',
            'translate(81 96)': 'laravel',
            'translate(80 95)': 'express',
            'translate(81.5 105)': 'symfony',
        };
        const bank = new Map<string, Element>();
        illus.querySelectorAll('g[transform^="translate("]').forEach((g) => {
            const name = LOGO_BY_TRANSFORM[g.getAttribute('transform') || ''];
            if (name && !bank.has(name)) bank.set(name, g);
        });
        // Cloned logos carry gradient defs; rewrite ids so duplicates never shadow each other.
        let cloneSeq = 0;
        const cloneLogo = (tpl: Element) => {
            const clone = tpl.cloneNode(true) as Element;
            cloneSeq += 1;
            const suffix = `__s${cloneSeq}`;
            const ids = new Map<string, string>();
            [clone, ...clone.querySelectorAll('[id]')].forEach((el) => {
                const id = el.getAttribute('id');
                if (id) {
                    ids.set(id, id + suffix);
                    el.setAttribute('id', id + suffix);
                }
            });
            if (ids.size) {
                [clone, ...clone.querySelectorAll('*')].forEach((el) => {
                    for (const attr of el.attributes) {
                        let v = attr.value;
                        ids.forEach((nid, oid) => {
                            v = v.split(`url(#${oid})`).join(`url(#${nid})`);
                            if (v === `#${oid}`) v = `#${nid}`;
                        });
                        if (v !== attr.value) el.setAttribute(attr.name, v);
                    }
                });
            }
            return clone;
        };
        const EDGE_DS = ['M133 141.5l21 11.75', 'M175 165l-21-11.75'];
        const TICK_DS = ['M70 57l-7 4', 'M140 97l-7 4', 'M140 177l-7 4'];
        type Card = {
            outer: SVGGElement;
            inner: SVGGElement | null;
            logoY: Element | null;
            r: number;
            slab: SVGPathElement | null;
            edges: SVGPathElement[];
            ticks: SVGPathElement[];
            frontOutline: SVGPathElement | null;
        };
        const stackCards: Card[][] = stacks.map((stack) => {
            const cards = [...stack.children].filter((c) => c.tagName === 'g') as unknown as SVGGElement[];
            return cards.map((outer, ci) => {
                const clipG = [...outer.children].find(
                    (c) => c.tagName === 'g' && (c.getAttribute('clip-path') || '').startsWith('url('),
                ) as SVGGElement | undefined;
                const inner = (clipG?.firstElementChild as SVGGElement | undefined) ?? null;
                const logoY = inner?.querySelector('g[transform^="matrix(-1"]') ?? null;
                const directPaths = [...outer.children].filter((c): c is SVGPathElement => c.tagName === 'path');
                const edges = directPaths.filter((p) => EDGE_DS.includes(p.getAttribute('d') || ''));
                const ticks = directPaths.filter((p) => TICK_DS.includes(p.getAttribute('d') || ''));
                // Snapshot encodes hidden ticks/edges as dasharray "0 1"; normalize to "1 1" + offset so WAAPI can draw them in on front arrival.
                [...ticks, ...edges].forEach((p) => {
                    const visible = p.getAttribute('stroke-dasharray') === '1 1';
                    p.setAttribute('stroke-dasharray', '1 1');
                    p.style.strokeDashoffset = visible ? '0' : '1';
                });
                return {
                    outer,
                    inner,
                    logoY,
                    r: 3 - ci,
                    slab: directPaths.find((p) => p.getAttribute('d') === 'm70 57 70 40v80l-70-40z') ?? null,
                    edges,
                    ticks,
                    frontOutline: directPaths.find((p) => p.getAttribute('d') === 'm70 57 70 40v80') ?? null,
                };
            });
        });
        const X = (r: number, e: number) => (((r - e) % 4) + 4) % 4;
        const outlinePath = mirror.querySelector(
            'path[d="m322 145 7-4v32L168 17l-7 4v32zM161 21l161 92m7-4-7 4m0 0v32"]',
        );
        const importingG = mirror.querySelector('g[transform^="matrix(-1 -1.1547 0 1 483"]');
        const connector = mirror.querySelector('path[d="M154 153l84-48v-16"]') as SVGPathElement | null;
        if (connector) {
            connector.setAttribute('pathLength', '1');
            connector.style.strokeDasharray = '1px';
        }
        // Replace (never stack) WAAPI animations per element; fill "both" covers delay windows with explicit from-values.
        const play = (el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions, keepOthers = false) => {
            if (!keepOthers) el.getAnimations().forEach((a) => a.cancel());
            return el.animate(frames, { ...opts, fill: opts.fill ?? 'both' });
        };
        const teleportTimers = new Set<number>();
        let step = 0;
        const applyStep = (e: number) => {
            // WAAPI fill/stroke overrides the dark-remap stylesheet, so resolve the dark palette here (matches cloud.css remap values).
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const slabFill = isDark ? '#18191b' : '#f9f9fb';
            const slabAlt = isDark ? '#212225' : '#f0f0f3';
            const backStroke = isDark ? '#2e3135' : '#cdced6';
            teleportTimers.forEach((t) => window.clearTimeout(t));
            teleportTimers.clear();
            const wrapCards: Card[] = [];
            // Paint order must follow slot (back first), except the wrapping card rides on top until it teleports back.
            const applyOrder = (teleported: Set<Card>) => {
                stacks.forEach((stack, si) => {
                    const key = (card: Card) => {
                        const slot = X(card.r, e);
                        const didWrap = X(card.r, e - 1) === 0 && slot === 3;
                        return didWrap && !teleported.has(card) ? -1 : slot;
                    };
                    [...stackCards[si]]
                        .sort((a, b) => key(b) - key(a))
                        .forEach((card) => stack.appendChild(card.outer));
                });
            };
            applyOrder(new Set());
            stackCards.forEach((cards, si) => {
                cards.forEach((card) => {
                    const slot = X(card.r, e);
                    const prevSlot = X(card.r, e - 1);
                    const didWrap = prevSlot === 0 && slot === 3;
                    if (didWrap) wrapCards.push(card);
                    const c = slot * 8.75;
                    const l = slot * -5;
                    if (card.logoY) {
                        const logoName = LOGO_SEQ[(didWrap ? e - 1 : e + slot) % 6][si];
                        const tpl = bank.get(logoName);
                        if (tpl) card.logoY.replaceChildren(cloneLogo(tpl));
                    }
                    if (didWrap) {
                        play(
                            card.outer,
                            [
                                { transform: 'translate(0px, 0px)', opacity: 1 },
                                { transform: 'translate(-17.5px, 10px)', opacity: 0, offset: 0.5 },
                                { transform: `translate(${c}px, ${l}px)`, opacity: 0, offset: 0.52 },
                                { transform: `translate(${c}px, ${l}px)`, opacity: 1 },
                            ],
                            { duration: 1200, easing: 'ease-in-out' },
                        );
                    } else {
                        play(
                            card.outer,
                            [
                                { transform: `translate(${prevSlot * 8.75}px, ${prevSlot * -5}px)`, opacity: 1 },
                                { transform: `translate(${c}px, ${l}px)`, opacity: 1 },
                            ],
                            { duration: 600, easing: 'ease-in-out' },
                        );
                    }
                    if (card.slab) {
                        play(
                            card.slab,
                            [{ fill: prevSlot === 1 ? slabAlt : slabFill }, { fill: slot === 1 ? slabAlt : slabFill }],
                            { duration: 600, easing: 'ease-in-out' },
                        );
                    }
                    if (card.inner) {
                        if (slot === 0) {
                            play(
                                card.inner,
                                [{ transform: 'translate(7px, -4px)' }, { transform: 'translate(0px, 0px)' }],
                                { duration: 700, delay: 300, easing: 'ease-out' },
                            );
                            play(
                                card.inner,
                                [{ opacity: 0 }, { opacity: 1 }],
                                {
                                    duration: 250,
                                    delay: 300,
                                    easing: 'ease-in-out',
                                },
                                true,
                            );
                        } else if (didWrap) {
                            // Keep the front face through the wrap slide-out; it is hidden once the slab teleports back at 600ms.
                            play(
                                card.inner,
                                [{ transform: 'translate(7px, -4px)', opacity: 0 }],
                                { duration: 0, delay: 600, fill: 'forwards' },
                                true,
                            );
                        } else {
                            play(card.inner, [{ transform: 'translate(7px, -4px)', opacity: 0 }], {
                                duration: 0,
                            });
                        }
                    }
                    card.ticks.forEach((p) => {
                        if (slot === 0) {
                            play(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
                                duration: 700,
                                delay: 300,
                                easing: 'ease-out',
                            });
                        } else if (didWrap) {
                            play(p, [{ strokeDashoffset: 1 }], { duration: 0, delay: 600, fill: 'forwards' }, true);
                        } else {
                            play(p, [{ strokeDashoffset: 1 }], { duration: 0 });
                        }
                    });
                    card.edges.forEach((p) => {
                        if (slot === 0) {
                            play(p, [{ transform: 'translate(7px, -4px)' }, { transform: 'translate(0px, 0px)' }], {
                                duration: 700,
                                delay: 300,
                                easing: 'ease-out',
                            });
                            play(
                                p,
                                [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
                                {
                                    duration: 250,
                                    delay: 600,
                                    easing: 'ease-in',
                                },
                                true,
                            );
                        } else if (didWrap) {
                            play(
                                p,
                                [{ transform: 'translate(7px, -4px)', strokeDashoffset: 1 }],
                                { duration: 0, delay: 600, fill: 'forwards' },
                                true,
                            );
                        } else {
                            play(p, [{ transform: 'translate(7px, -4px)', strokeDashoffset: 1 }], {
                                duration: 0,
                            });
                        }
                    });
                    if (card.frontOutline) {
                        if (slot === 0) {
                            play(card.frontOutline, [{ stroke: backStroke }, { stroke: '#8b8d98' }], {
                                duration: 500,
                                delay: 300,
                                easing: 'ease-in-out',
                            });
                        } else if (didWrap) {
                            play(
                                card.frontOutline,
                                [{ stroke: backStroke }],
                                {
                                    duration: 0,
                                    delay: 600,
                                    fill: 'forwards',
                                },
                                true,
                            );
                        } else {
                            play(card.frontOutline, [{ stroke: backStroke }], { duration: 0 });
                        }
                    }
                });
            });
            if (wrapCards.length) {
                // 624ms = teleport keyframe (opacity 0); reorder in the invisible window, matching the original onUpdate x>0 flip.
                const timer = window.setTimeout(() => {
                    teleportTimers.delete(timer);
                    applyOrder(new Set(wrapCards));
                }, 612);
                teleportTimers.add(timer);
            }
            if (outlinePath) {
                play(
                    outlinePath,
                    [
                        { stroke: '#8b8d98' },
                        { stroke: backStroke, offset: 0.103 },
                        { stroke: backStroke, offset: 0.897 },
                        { stroke: '#8b8d98' },
                    ],
                    { duration: 1450, easing: 'ease-in-out' },
                );
            }
            if (importingG) {
                play(
                    importingG,
                    [
                        { opacity: 1 },
                        { opacity: 0.65, offset: 0.103 },
                        { opacity: 0.65, offset: 0.897 },
                        { opacity: 1 },
                    ],
                    { duration: 1450, easing: 'ease-in-out' },
                );
            }
            if (connector) {
                play(
                    connector,
                    [
                        { strokeDashoffset: 0, easing: 'linear' },
                        { strokeDashoffset: 0, offset: 0.154, easing: 'linear' },
                        { strokeDashoffset: 1, offset: 0.192, easing: 'linear' },
                        { strokeDashoffset: 1, offset: 0.654, easing: 'ease-out' },
                        { strokeDashoffset: 0 },
                    ],
                    { duration: 1300 },
                );
                play(
                    connector,
                    [{ opacity: 1 }, { opacity: 0, offset: 0.235 }, { opacity: 0, offset: 0.8 }, { opacity: 1 }],
                    { duration: 850, easing: 'ease-in-out' },
                    true,
                );
            }
        };
        let interval = 0;
        let inView = false;
        const start = () => {
            if (interval || document.hidden) return;
            interval = window.setInterval(() => {
                step += 1;
                applyStep(step);
            }, 2500);
        };
        const stop = () => {
            if (interval) window.clearInterval(interval);
            interval = 0;
        };
        const io = new IntersectionObserver(
            ([entry]) => {
                inView = entry.isIntersecting;
                if (inView) start();
                else stop();
            },
            { threshold: 0 },
        );
        io.observe(illus);
        const onVis = () => {
            if (document.hidden) stop();
            else if (inView) start();
        };
        document.addEventListener('visibilitychange', onVis);

        // --- Agent logo carousel (original: step every 3s while in view, signed-offset 3d positions) ---
        const carousel = root.querySelector<HTMLElement>('[class*="perspective-normal"]');
        const agentStage = carousel?.querySelector<HTMLElement>('[style*="preserve-3d"]');
        const agentCards = agentStage
            ? [...agentStage.children].filter((c): c is HTMLElement => c instanceof HTMLElement)
            : [];
        const AGENT_POS = [
            { x: 0, z: 0, opacity: 1, contentOpacity: 1 },
            { x: 87, z: -167, opacity: 1, contentOpacity: 0.5 },
            { x: 203, z: -362, opacity: 1, contentOpacity: 0.25 },
            { x: 326, z: -590, opacity: 0, contentOpacity: 0.25 },
        ];
        const AGENT_ACTIVE = [
            'border-[#0057ff]',
            'bg-[#e9f3ff]',
            '[--fill-muted:#e9f3ff]',
            '[--fill:#c7e1ff]',
            '[--stroke:#0057ff]',
        ];
        const AGENT_INACTIVE = [
            'border-[#8B8D98]',
            'bg-white',
            '[--fill-muted:#b9bbc6]',
            '[--fill:#60646c]',
            '[--stroke:transparent]',
        ];
        let agentStep = 1;
        const applyAgentStep = () => {
            const j = agentCards.length;
            if (!j) return;
            agentCards.forEach((card, t) => {
                let n = (((t - agentStep) % j) + j) % j;
                if (n > j / 2) n -= j;
                const pos = AGENT_POS[Math.min(Math.abs(n), AGENT_POS.length - 1)];
                const timing = `0.5s cubic-bezier(0.645, 0.045, 0.355, 1) ${(n + Math.floor(j / 2)) * 0.1}s`;
                card.style.transition = `transform ${timing}, opacity ${timing}, border-color ${timing}, background-color ${timing}`;
                card.style.transform = `translate3d(${Math.sign(n) * pos.x}px, 0px, ${pos.z}px)`;
                card.style.opacity = String(pos.opacity);
                card.classList.remove(...(n === 0 ? AGENT_INACTIVE : AGENT_ACTIVE));
                card.classList.add(...(n === 0 ? AGENT_ACTIVE : AGENT_INACTIVE));
                const content = card.firstElementChild?.firstElementChild as HTMLElement | undefined;
                if (content) {
                    content.style.transition = `opacity ${timing}`;
                    content.style.opacity = String(pos.contentOpacity);
                }
            });
        };
        let agentInterval = 0;
        let agentInView = false;
        const agentStart = () => {
            if (agentInterval || document.hidden || !agentCards.length) return;
            agentInterval = window.setInterval(() => {
                agentStep += 1;
                applyAgentStep();
            }, 3000);
        };
        const agentStop = () => {
            if (agentInterval) window.clearInterval(agentInterval);
            agentInterval = 0;
        };
        const agentIo = new IntersectionObserver(
            ([entry]) => {
                agentInView = entry.isIntersecting;
                carousel?.classList.toggle('[--play-state:paused]', !agentInView);
                carousel?.classList.toggle('[--play-state:running]', agentInView);
                if (agentInView) agentStart();
                else agentStop();
            },
            { threshold: 0 },
        );
        if (carousel) agentIo.observe(carousel);
        const onVisAgent = () => {
            if (document.hidden) agentStop();
            else if (agentInView) agentStart();
        };
        document.addEventListener('visibilitychange', onVisAgent);

        return () => {
            io.disconnect();
            document.removeEventListener('visibilitychange', onVis);
            stop();
            agentIo.disconnect();
            document.removeEventListener('visibilitychange', onVisAgent);
            agentStop();
            teleportTimers.forEach((t) => window.clearTimeout(t));
            illus.querySelectorAll('*').forEach((el) => el.getAnimations().forEach((a) => a.cancel()));
        };
    }, []);

    return (
        <section
            ref={rootRef}
            id="frameworks"
            aria-labelledby="frameworks-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-0 lg:pb-0"
        >
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 max-w-none">
                    <h2
                        id="frameworks-title"
                        className="text-xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink block"
                    >
                        <span className="block text-2xl/[1.3] tracking-[-0.02em] text-balance">
                            {'Tailored to the framework you love.'}
                        </span>{' '}
                        <span className="mt-4 block max-w-[44rem] text-[17px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:text-current">
                            <strong className="font-medium text-ink">
                                {'Laravel Cloud detects how your app builds and starts,'}
                            </strong>
                            {
                                ' and configures the runtime to match. Built for Laravel, Symfony, Rails, Django, Next.js, Nuxt, Go, Rust, and more.'
                            }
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
                        <strong>{'Auto-detected from your repo.'}</strong>
                        {
                            ' Laravel Cloud detects your framework and sets up the right build, start, and runtime configuration.'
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
                                viewBox="0 0 390 280"
                                height="280"
                                className="max-h-full w-auto shrink-0 font-app-sans"
                            >
                                <g transform="matrix(-1 0 0 1 390 0)">
                                    <path
                                        stroke="url(#_R_3337f_)"
                                        strokeDasharray="2.11 2.11"
                                        d="m224 257 70-40"
                                    ></path>
                                    <defs>
                                        <linearGradient id="_R_3337f_" x1="0" x2="1" y1="0" y2="0">
                                            <stop stopColor="#f9f9fb"></stop>
                                            <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                            <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#f9f9fb"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path
                                        stroke="url(#_R_5337f_)"
                                        strokeDasharray="2.11 2.11"
                                        d="m112 193 70-40"
                                    ></path>
                                    <defs>
                                        <linearGradient id="_R_5337f_" x1="0" x2="1" y1="0" y2="0">
                                            <stop stopColor="#f9f9fb"></stop>
                                            <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                            <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#f9f9fb"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path
                                        stroke="url(#_R_7337f_)"
                                        strokeDasharray="2.11 2.11"
                                        d="m153.999 217 69.394-40"
                                    ></path>
                                    <defs>
                                        <linearGradient id="_R_7337f_" x1="0" x2="1" y1="0" y2="0">
                                            <stop stopColor="#f9f9fb"></stop>
                                            <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                            <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#f9f9fb"></stop>
                                        </linearGradient>
                                    </defs>
                                    <path stroke="url(#_R_9337f_)" strokeDasharray="2.11 2.11" d="m42 153 68-39"></path>
                                    <defs>
                                        <linearGradient id="_R_9337f_" x1="0" x2="1" y1="0" y2="0">
                                            <stop stopColor="#f9f9fb"></stop>
                                            <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                            <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                            <stop offset="1" stopColor="#f9f9fb"></stop>
                                        </linearGradient>
                                    </defs>
                                    <g transform="translate(0 0)">
                                        <g
                                            style={
                                                {
                                                    transform: 'translateX(26.25px) translateY(-15px)',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f9f9fb"
                                            ></path>
                                            <clipPath id="_R_1b337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_1b337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'translateX(7px) translateY(-4px)',
                                                            opacity: '0',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(79.5 101)">
                                                            <path
                                                                fill="#60646C"
                                                                stroke="#60646C"
                                                                strokeWidth="0.563224"
                                                                d="M20.6393 33.1243L34.1146 40.9043C34.5446 41.1525 34.9561 41.2126 35.3286 41.1771C35.7011 41.1416 36.0849 41.0489 36.2998 40.7391C36.5147 40.4292 36.6642 40.0235 36.664 39.5224C36.6637 39.0213 36.515 38.4434 36.2998 37.8855L27.1948 14.2225C26.98 13.6647 26.7174 13.1985 26.345 12.7331C25.9727 12.2677 25.4396 11.7823 25.0096 11.534C24.5796 11.2858 24.168 11.2257 23.7956 11.2612C23.4233 11.2967 23.1607 11.4597 22.9458 11.7694L20.6393 15.1462L16.0261 3.3507C15.811 2.79277 15.5487 2.18437 15.1763 1.71894C14.8038 1.25351 14.3923 0.980933 13.9623 0.732674C13.5323 0.484415 13.1207 0.28178 12.7483 0.317141C12.3759 0.352522 11.9922 0.588 11.7771 0.89755L0.48694 17.209C0.271696 17.5183 0.244329 17.9945 0.244142 18.4953C0.243954 18.9962 0.27202 19.5045 0.48694 20.0625C0.70186 20.6203 1.08574 21.1565 1.45814 21.622C1.83053 22.0876 2.24211 22.5027 2.67213 22.751L11.1701 27.6573C14.5374 29.6013 16.9882 29.2411 18.6969 26.8662L22.8244 20.831L25.0096 17.6694L31.6866 34.9366L22.8244 29.82L20.6393 33.1243ZM11.0487 23.0213L5.10012 19.5869L13.9623 6.72537L18.4541 18.3077L15.4787 22.6861C14.344 24.2118 13.0503 24.1769 11.0487 23.0213Z"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M133 141.5l21 11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                                style={
                                                    {
                                                        transform: 'translateX(7px) translateY(-4px)',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M175 165l-21-11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                                style={
                                                    {
                                                        transform: 'translateX(7px) translateY(-4px)',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#cdced6"></path>
                                        </g>
                                        <g
                                            style={
                                                {
                                                    transform: 'translateX(17.5px) translateY(-10px)',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f9f9fb"
                                            ></path>
                                            <clipPath id="_R_2b337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_2b337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'translateX(7px) translateY(-4px)',
                                                            opacity: '0',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(82 95)">
                                                            <path
                                                                fill="url(#_R_f7ab337f_-a)"
                                                                stroke="url(#_R_f7ab337f_-b)"
                                                                strokeWidth="0.750965"
                                                                d="M28.1739 16.6432L23.5957 14V45.7186L28.1739 48.3618V16.6432Z"
                                                            ></path>
                                                            <path
                                                                fill="url(#_R_f7ab337f_-c)"
                                                                stroke="url(#_R_f7ab337f_-d)"
                                                                strokeWidth="0.750965"
                                                                d="M34.2314 60.2836L6.10117 3.89782L0.324219 0.5625V32.2678L4.94575 34.9361V10.0078L30.6036 61.4158C31.8755 61.1672 33.0873 60.7882 34.2314 60.2836Z"
                                                            ></path>
                                                            <defs>
                                                                <linearGradient
                                                                    id="_R_f7ab337f_-a"
                                                                    x1="26.3561"
                                                                    y1="15.0991"
                                                                    x2="13.0507"
                                                                    y2="38.1446"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop offset="0.3" stopColor="#60646C"></stop>
                                                                    <stop offset="0.798077" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                                <linearGradient
                                                                    id="_R_f7ab337f_-b"
                                                                    x1="26.3561"
                                                                    y1="15.5947"
                                                                    x2="13.0507"
                                                                    y2="38.6402"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop offset="0.3" stopColor="#60646C"></stop>
                                                                    <stop offset="0.8" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                                <linearGradient
                                                                    id="_R_f7ab337f_-c"
                                                                    x1="17.9216"
                                                                    y1="34.5122"
                                                                    x2="30.719"
                                                                    y2="62.5888"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop stopColor="#60646C"></stop>
                                                                    <stop offset="1" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                                <linearGradient
                                                                    id="_R_f7ab337f_-d"
                                                                    x1="17.9216"
                                                                    y1="34.5122"
                                                                    x2="30.719"
                                                                    y2="62.5888"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop stopColor="#60646C"></stop>
                                                                    <stop offset="1" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                            </defs>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M133 141.5l21 11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                                style={
                                                    {
                                                        transform: 'translateX(7px) translateY(-4px)',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M175 165l-21-11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                                style={
                                                    {
                                                        transform: 'translateX(7px) translateY(-4px)',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#cdced6"></path>
                                        </g>
                                        <g
                                            style={
                                                {
                                                    transform: 'translateX(8.75px) translateY(-5px)',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f0f0f3"
                                            ></path>
                                            <clipPath id="_R_3b337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_3b337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'translateX(7px) translateY(-4px)',
                                                            opacity: '0',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(79.5 101)">
                                                            <path
                                                                fill="#60646C"
                                                                stroke="#60646C"
                                                                strokeWidth="0.563224"
                                                                d="M20.6393 33.1243L34.1146 40.9043C34.5446 41.1525 34.9561 41.2126 35.3286 41.1771C35.7011 41.1416 36.0849 41.0489 36.2998 40.7391C36.5147 40.4292 36.6642 40.0235 36.664 39.5224C36.6637 39.0213 36.515 38.4434 36.2998 37.8855L27.1948 14.2225C26.98 13.6647 26.7174 13.1985 26.345 12.7331C25.9727 12.2677 25.4396 11.7823 25.0096 11.534C24.5796 11.2858 24.168 11.2257 23.7956 11.2612C23.4233 11.2967 23.1607 11.4597 22.9458 11.7694L20.6393 15.1462L16.0261 3.3507C15.811 2.79277 15.5487 2.18437 15.1763 1.71894C14.8038 1.25351 14.3923 0.980933 13.9623 0.732674C13.5323 0.484415 13.1207 0.28178 12.7483 0.317141C12.3759 0.352522 11.9922 0.588 11.7771 0.89755L0.48694 17.209C0.271696 17.5183 0.244329 17.9945 0.244142 18.4953C0.243954 18.9962 0.27202 19.5045 0.48694 20.0625C0.70186 20.6203 1.08574 21.1565 1.45814 21.622C1.83053 22.0876 2.24211 22.5027 2.67213 22.751L11.1701 27.6573C14.5374 29.6013 16.9882 29.2411 18.6969 26.8662L22.8244 20.831L25.0096 17.6694L31.6866 34.9366L22.8244 29.82L20.6393 33.1243ZM11.0487 23.0213L5.10012 19.5869L13.9623 6.72537L18.4541 18.3077L15.4787 22.6861C14.344 24.2118 13.0503 24.1769 11.0487 23.0213Z"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M133 141.5l21 11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                                style={
                                                    {
                                                        transform: 'translateX(7px) translateY(-4px)',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M175 165l-21-11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                                style={
                                                    {
                                                        transform: 'translateX(7px) translateY(-4px)',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#cdced6"></path>
                                        </g>
                                        <g
                                            style={
                                                {
                                                    transform: 'none',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f9f9fb"
                                            ></path>
                                            <clipPath id="_R_4b337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_4b337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'none',
                                                            opacity: '1',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(82 95)">
                                                            <path
                                                                fill="url(#_R_f7cb337f_-a)"
                                                                stroke="url(#_R_f7cb337f_-b)"
                                                                strokeWidth="0.750965"
                                                                d="M28.1739 16.6432L23.5957 14V45.7186L28.1739 48.3618V16.6432Z"
                                                            ></path>
                                                            <path
                                                                fill="url(#_R_f7cb337f_-c)"
                                                                stroke="url(#_R_f7cb337f_-d)"
                                                                strokeWidth="0.750965"
                                                                d="M34.2314 60.2836L6.10117 3.89782L0.324219 0.5625V32.2678L4.94575 34.9361V10.0078L30.6036 61.4158C31.8755 61.1672 33.0873 60.7882 34.2314 60.2836Z"
                                                            ></path>
                                                            <defs>
                                                                <linearGradient
                                                                    id="_R_f7cb337f_-a"
                                                                    x1="26.3561"
                                                                    y1="15.0991"
                                                                    x2="13.0507"
                                                                    y2="38.1446"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop offset="0.3" stopColor="#60646C"></stop>
                                                                    <stop offset="0.798077" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                                <linearGradient
                                                                    id="_R_f7cb337f_-b"
                                                                    x1="26.3561"
                                                                    y1="15.5947"
                                                                    x2="13.0507"
                                                                    y2="38.6402"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop offset="0.3" stopColor="#60646C"></stop>
                                                                    <stop offset="0.8" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                                <linearGradient
                                                                    id="_R_f7cb337f_-c"
                                                                    x1="17.9216"
                                                                    y1="34.5122"
                                                                    x2="30.719"
                                                                    y2="62.5888"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop stopColor="#60646C"></stop>
                                                                    <stop offset="1" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                                <linearGradient
                                                                    id="_R_f7cb337f_-d"
                                                                    x1="17.9216"
                                                                    y1="34.5122"
                                                                    x2="30.719"
                                                                    y2="62.5888"
                                                                    gradientUnits="userSpaceOnUse"
                                                                >
                                                                    <stop stopColor="#60646C"></stop>
                                                                    <stop offset="1" stopColor="#f9f9fb"></stop>
                                                                </linearGradient>
                                                            </defs>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M133 141.5l21 11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                                style={
                                                    {
                                                        transform: 'none',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M175 165l-21-11.75"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                                style={
                                                    {
                                                        transform: 'none',
                                                        transformOrigin: '50% 50%',
                                                        transformBox: 'fill-box',
                                                    } as React.CSSProperties
                                                }
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#8b8d98"></path>
                                        </g>
                                    </g>
                                    <path
                                        stroke="#8b8d98"
                                        d="M154 153l84-48v-16"
                                        pathLength="1"
                                        strokeDashoffset="0"
                                        strokeDasharray="1 1"
                                        style={{ opacity: '1' } as React.CSSProperties}
                                    ></path>
                                    <g transform="translate(112 64)">
                                        <g
                                            style={
                                                {
                                                    transform: 'translateX(26.25px) translateY(-15px)',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f9f9fb"
                                            ></path>
                                            <clipPath id="_R_1f337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_1f337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'translateX(7px) translateY(-4px)',
                                                            opacity: '0',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(81 96)">
                                                            <path
                                                                fill="#60646C"
                                                                d="M33.3302 24.4385L34.1432 24.9078V24.3555L33.725 23.8458L33.3302 24.4385ZM26.8267 16.5116L27.2215 15.919L26.8267 15.4378L26.4319 15.4631L26.8267 16.5116ZM20.3231 16.9288L19.9283 15.8803L19.5102 15.9071V16.4595L20.3231 16.9288ZM7.31604 26.1073L6.5031 25.6379V26.1903L6.92124 26.6999L7.31604 26.1073ZM7.31604 1.07514L7.71084 0.482497L7.31604 0.00129461L6.92124 0.026621L7.31604 1.07514ZM0.8125 1.49234L0.4177 0.443824L-0.000443113 0.470648V1.02299L0.8125 1.49234ZM0.8125 26.5245L-0.000443113 26.0551V26.6075L0.4177 27.1171L0.8125 26.5245ZM13.8196 42.3782L13.4248 42.9708L13.8196 43.452L14.2144 43.4267L13.8196 42.3782ZM26.8267 41.5438L27.2215 42.5923L27.6396 42.5655V42.0131L26.8267 41.5438ZM33.3302 32.7825L33.725 33.831L34.1432 33.8042V33.2519L33.3302 32.7825ZM13.8196 9.00198L14.6325 9.47134V8.919L14.2144 8.40935L13.8196 9.00198ZM33.3302 24.4385L33.725 23.8458L27.2215 15.919L26.8267 16.5116L26.4319 17.1043L32.9354 25.0311L33.3302 24.4385ZM26.8267 16.5116L26.4319 15.4631L19.9283 15.8803L20.3231 16.9288L20.7179 17.9773L27.2215 17.5601L26.8267 16.5116ZM20.3231 16.9288L19.5102 16.4595V24.8035L20.3231 25.2729L21.1361 25.7422V17.3982L20.3231 16.9288ZM20.3231 25.2729L19.9283 25.8655L26.4319 33.7924L26.8267 33.1997L27.2215 32.6071L20.7179 24.6802L20.3231 25.2729ZM26.8267 24.8557L27.2215 24.263L20.7179 16.3362L20.3231 16.9288L19.9283 17.5215L26.4319 25.4483L26.8267 24.8557ZM7.31604 26.1073L7.71084 27.1558L20.7179 26.3214L20.3231 25.2729L19.9283 24.2244L6.92124 25.0588L7.31604 26.1073ZM7.31604 1.07514L6.92124 0.026621L0.4177 0.443824L0.8125 1.49234L1.2073 2.54085L7.71084 2.12365L7.31604 1.07514ZM0.8125 1.49234L-0.000443113 1.02299V26.0551L0.8125 26.5245L1.62544 26.9938V1.96169L0.8125 1.49234ZM0.8125 26.5245L0.4177 27.1171L13.4248 42.9708L13.8196 42.3782L14.2144 41.7855L1.2073 25.9319L0.8125 26.5245ZM13.8196 42.3782L14.2144 43.4267L27.2215 42.5923L26.8267 41.5438L26.4319 40.4953L13.4248 41.3297L13.8196 42.3782ZM26.8267 41.5438L27.6396 42.0131V33.6691L26.8267 33.1997L26.0137 32.7304V41.0744L26.8267 41.5438ZM26.8267 33.1997L27.6396 33.6691V25.325L26.8267 24.8557L26.0137 24.3863V32.7304L26.8267 33.1997ZM26.8267 24.8557L27.2215 25.9042L33.725 25.487L33.3302 24.4385L32.9354 23.39L26.4319 23.8072L26.8267 24.8557ZM33.3302 24.4385L32.5173 23.9691V32.3132L33.3302 32.7825L34.1432 33.2519V24.9078L33.3302 24.4385ZM33.3302 32.7825L32.9354 31.734L26.4319 32.1512L26.8267 33.1997L27.2215 34.2482L33.725 33.831L33.3302 32.7825ZM26.8267 33.1997L26.4319 32.1512L13.4248 32.9856L13.8196 34.0341L14.2144 35.0827L27.2215 34.2482L26.8267 33.1997ZM13.8196 34.0341L14.2144 33.4415L7.71084 25.5147L7.31604 26.1073L6.92124 26.6999L13.4248 34.6268L13.8196 34.0341ZM7.31604 26.1073L8.12899 26.5766V9.88854L7.31604 9.41919L6.5031 8.94983V25.6379L7.31604 26.1073ZM7.31604 9.41919L7.71084 10.4677L14.2144 10.0505L13.8196 9.00198L13.4248 7.95347L6.92124 8.37067L7.31604 9.41919ZM7.31604 1.07514L6.92124 1.66777L13.4248 9.59462L13.8196 9.00198L14.2144 8.40935L7.71084 0.482497L7.31604 1.07514ZM13.8196 9.00198L13.0066 8.53263V25.2207L13.8196 25.6901L14.6325 26.1594V9.47134L13.8196 9.00198ZM0.8125 1.49234L0.4177 2.08498L6.92124 10.0118L7.31604 9.41919L7.71084 8.82655L1.2073 0.8997L0.8125 1.49234ZM13.8196 34.0341L13.0066 33.5648V41.9088L13.8196 42.3782L14.6325 42.8475V34.5035L13.8196 34.0341Z"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#cdced6"></path>
                                        </g>
                                        <g
                                            style={
                                                {
                                                    transform: 'translateX(17.5px) translateY(-10px)',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f9f9fb"
                                            ></path>
                                            <clipPath id="_R_2f337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_2f337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'translateX(7px) translateY(-4px)',
                                                            opacity: '0',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(80 95)">
                                                            <path
                                                                d="M18.6075 34.8528L20.3466 35.8568L30.9311 25.6281L29.1662 24.6091L18.6075 34.8528ZM33.4456 45.9445V45.9515L26.8687 32.1561L26.0235 32.9647L33.4182 48.9426L1.43403 30.4765V3.0468L15.8578 11.3744L23.4847 27.5179L24.3558 26.668L17.7183 12.4485L17.7228 12.4511L16.6317 10.1653L0 0.562988V31.3045L36.4199 52.3315L33.4456 45.9445ZM16.5665 19.7247C16.0617 18.5754 15.3903 17.478 14.6059 16.5199C13.8006 15.5293 12.8314 14.7069 11.6984 14.0527C10.5663 13.3991 9.61939 13.0977 8.80602 13.1257C8.02072 13.14 7.34021 13.4189 6.8181 13.9405C6.29785 14.4773 5.91233 15.1931 5.67998 16.0538C5.18984 17.8925 5.18984 20.1254 5.67998 22.5301C5.90457 23.6533 6.29001 24.8115 6.8181 25.9435C7.33875 27.0447 8.02126 28.0801 8.80602 28.9591C9.61838 29.8837 10.5825 30.6675 11.6984 31.3106C13.489 32.3444 14.8745 32.6374 15.8548 32.1894C16.832 31.7408 17.5038 30.6935 17.87 29.0476L16.1416 28.0497C15.8674 29.1577 15.3732 29.8852 14.659 30.2321C13.9468 30.5814 12.9594 30.391 11.6968 29.6609C10.8754 29.1866 10.1713 28.5803 9.58449 27.842C9.01312 27.1281 8.51829 26.3235 8.13225 25.4809C7.74362 24.6327 7.45999 23.7664 7.29611 22.927C7.14453 22.1913 7.05797 21.4752 7.03814 20.7927C7.03285 20.6225 7.02526 20.451 7.01537 20.2784C6.98423 19.7765 6.99185 19.2946 7.03814 18.839C7.10946 18.1477 7.26121 17.5134 7.48731 16.9553C7.70174 16.4017 8.01254 15.9499 8.40692 15.6183C8.79093 15.3002 9.26723 15.1326 9.80604 15.1259C10.3534 15.1148 10.9836 15.3152 11.6968 15.727C12.4101 16.1387 13.0155 16.6513 13.5634 17.2952C14.1107 17.9395 14.577 18.6421 14.9625 19.4032C15.3459 20.1631 15.6428 20.9519 15.8533 21.7696C16.0637 22.5873 16.1775 23.3808 16.1947 24.15L8.5359 19.7282L8.54197 21.4086L17.9231 26.8248C17.9619 25.7144 17.87 24.5277 17.65 23.2958C17.4512 22.13 17.0832 20.9189 16.565 19.7256L16.5665 19.7247Z"
                                                                fill="#60646C"
                                                                stroke="#60646C"
                                                                strokeWidth="0.750965"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#cdced6"></path>
                                        </g>
                                        <g
                                            style={
                                                {
                                                    transform: 'translateX(8.75px) translateY(-5px)',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f0f0f3"
                                            ></path>
                                            <clipPath id="_R_3f337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_3f337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'translateX(7px) translateY(-4px)',
                                                            opacity: '0',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(81.5 105)">
                                                            <path
                                                                fill="#60646C"
                                                                stroke="#60646C"
                                                                strokeWidth="0.750965"
                                                                d="M27.7156 3.88831C25.1989 2.5339 23.002 2.82375 21.3669 4.03569C19.5563 5.35379 18.3517 7.46176 17.4838 9.8224C15.9312 7.49642 14.7335 4.95429 12.2428 2.70927C10.3176 0.976914 8.29557 0.0658827 6.43609 0.548807C5.5552 0.779456 4.94835 1.54651 4.65981 2.43045C3.91251 4.72865 5.44528 8.04311 6.14144 9.3172L7.66353 12.0286C7.97726 12.5691 8.73296 13.9427 8.36351 15.0732C7.96429 16.304 6.3964 16.3447 4.78805 14.8587C4.06975 14.1979 3.03772 13.0009 3.26901 12.288C3.36443 11.9966 3.58503 11.865 3.70335 11.634C3.81175 11.4393 3.86365 11.2763 3.89647 11.1821C4.19036 10.2738 3.78884 8.63983 2.7614 7.69074C1.80265 6.80704 0.821762 6.50229 0.441621 7.66951C0.0103369 8.99588 0.681309 12.2424 4.27585 15.5629C8.48717 19.4479 12.0497 18.9286 12.555 15.8603C12.8733 13.9396 12.0275 11.888 10.4779 8.9823L9.21539 6.68486C8.45053 5.38484 8.18794 3.77021 8.97952 3.10295C9.64744 2.54009 10.5986 2.68444 12.1565 4.05989C14.4305 6.06655 15.4442 8.42442 17.1358 10.8306C16.4373 13.0009 15.9808 15.3204 15.5679 17.3983L15.316 18.98C14.1068 25.4067 13.184 28.7861 10.7856 29.6474C10.3024 29.7543 9.61156 29.9335 8.57037 29.3726C8.02459 29.0764 7.84826 28.5527 7.84063 28.3647C7.82765 27.9267 8.15054 27.9159 8.36504 27.846C8.68564 27.8347 9.17036 27.7886 9.13753 26.726C9.10242 25.4726 8.19329 23.8783 6.87882 23.1683C5.89412 22.6375 4.39341 22.8121 4.44989 24.7503C4.50867 26.7523 6.14144 29.17 8.6032 30.4979C9.91919 31.2071 12.858 32.3018 15.7541 30.1062C19.125 27.6187 20.0677 23.0801 20.7769 19.7694L21.5684 15.3151C22.0081 15.6281 22.4783 15.939 22.9898 16.248C27.1881 18.7714 29.288 17.5406 29.3193 15.7818C29.34 14.7183 28.6911 13.2854 27.7827 12.785C27.1324 12.4301 26.3156 12.4448 26.1194 13.3417C25.9278 14.2225 27.4553 15.9988 26.2614 16.1782C25.4134 16.3052 23.8928 15.8621 21.7516 14.2726L22.1409 12.0798C22.9356 7.95401 23.9157 2.88047 27.6339 4.88996C27.9049 5.03098 28.8965 5.63262 28.9194 6.3825C28.9262 6.63259 28.872 6.6639 28.6156 7.07925C28.3545 7.36761 28.256 7.68466 28.2682 8.12135C28.3041 9.31266 29.0964 10.5394 30.2422 11.1546C31.7765 11.9846 32.2177 10.5611 32.1925 9.6847C32.1307 7.62426 30.2308 5.24783 27.7156 3.88831Z"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="0 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#cdced6"></path>
                                        </g>
                                        <g
                                            style={
                                                {
                                                    transform: 'none',
                                                    opacity: '1',
                                                    transformOrigin: '50% 50%',
                                                    transformBox: 'fill-box',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <path
                                                stroke="#cdced6"
                                                strokeLinejoin="round"
                                                d="m70 57 70 40v80l-70-40z"
                                                fill="#f9f9fb"
                                            ></path>
                                            <clipPath id="_R_4f337f_">
                                                <path d="M70 57 140 97v80L0 257l-70-40v-80z"></path>
                                            </clipPath>
                                            <g clipPath="url(#_R_4f337f_)">
                                                <g
                                                    style={
                                                        {
                                                            transform: 'none',
                                                            opacity: '1',
                                                            transformOrigin: '50% 50%',
                                                            transformBox: 'fill-box',
                                                        } as React.CSSProperties
                                                    }
                                                >
                                                    <path fill="#f9f9fb" d="m63 61 70 40v80l-70-40z"></path>
                                                    <path fill="#fcfcfd" d="m63 61 7-4 70 40-7 4z"></path>
                                                    <path fill="#e8e8ec" d="m133 101 7-4v80l-7 4z"></path>
                                                    <path
                                                        stroke="#d9d9e0"
                                                        strokeWidth="4.596"
                                                        d="M65.288 135.633a6.89 6.89 0 0 0 3.458 5.993l56.829 32.473c2.289 1.307 5.135-.373 5.135-3.03v-64.702a6.9 6.9 0 0 0-3.458-5.994L70.423 67.9c-2.288-1.308-5.135.372-5.135 3.03z"
                                                    ></path>
                                                    <path
                                                        stroke="#fcfcfd"
                                                        strokeWidth="3.447"
                                                        d="M64.716 135.635a7.47 7.47 0 0 0 3.747 6.493l56.829 32.475c2.669 1.525 5.992-.436 5.992-3.536v-64.703a7.47 7.47 0 0 0-3.747-6.492l-56.83-32.474c-2.67-1.525-5.99.435-5.99 3.536z"
                                                    ></path>
                                                    <path
                                                        stroke="#8b8d98"
                                                        strokeLinejoin="round"
                                                        d="M63 61v80l70 40v-80z"
                                                    ></path>
                                                    <g transform="matrix(-1 -1.1547005383792517 0 1 196 113.16065276116666)">
                                                        <g transform="translate(81 96)">
                                                            <path
                                                                fill="#60646C"
                                                                d="M33.3302 24.4385L34.1432 24.9078V24.3555L33.725 23.8458L33.3302 24.4385ZM26.8267 16.5116L27.2215 15.919L26.8267 15.4378L26.4319 15.4631L26.8267 16.5116ZM20.3231 16.9288L19.9283 15.8803L19.5102 15.9071V16.4595L20.3231 16.9288ZM7.31604 26.1073L6.5031 25.6379V26.1903L6.92124 26.6999L7.31604 26.1073ZM7.31604 1.07514L7.71084 0.482497L7.31604 0.00129461L6.92124 0.026621L7.31604 1.07514ZM0.8125 1.49234L0.4177 0.443824L-0.000443113 0.470648V1.02299L0.8125 1.49234ZM0.8125 26.5245L-0.000443113 26.0551V26.6075L0.4177 27.1171L0.8125 26.5245ZM13.8196 42.3782L13.4248 42.9708L13.8196 43.452L14.2144 43.4267L13.8196 42.3782ZM26.8267 41.5438L27.2215 42.5923L27.6396 42.5655V42.0131L26.8267 41.5438ZM33.3302 32.7825L33.725 33.831L34.1432 33.8042V33.2519L33.3302 32.7825ZM13.8196 9.00198L14.6325 9.47134V8.919L14.2144 8.40935L13.8196 9.00198ZM33.3302 24.4385L33.725 23.8458L27.2215 15.919L26.8267 16.5116L26.4319 17.1043L32.9354 25.0311L33.3302 24.4385ZM26.8267 16.5116L26.4319 15.4631L19.9283 15.8803L20.3231 16.9288L20.7179 17.9773L27.2215 17.5601L26.8267 16.5116ZM20.3231 16.9288L19.5102 16.4595V24.8035L20.3231 25.2729L21.1361 25.7422V17.3982L20.3231 16.9288ZM20.3231 25.2729L19.9283 25.8655L26.4319 33.7924L26.8267 33.1997L27.2215 32.6071L20.7179 24.6802L20.3231 25.2729ZM26.8267 24.8557L27.2215 24.263L20.7179 16.3362L20.3231 16.9288L19.9283 17.5215L26.4319 25.4483L26.8267 24.8557ZM7.31604 26.1073L7.71084 27.1558L20.7179 26.3214L20.3231 25.2729L19.9283 24.2244L6.92124 25.0588L7.31604 26.1073ZM7.31604 1.07514L6.92124 0.026621L0.4177 0.443824L0.8125 1.49234L1.2073 2.54085L7.71084 2.12365L7.31604 1.07514ZM0.8125 1.49234L-0.000443113 1.02299V26.0551L0.8125 26.5245L1.62544 26.9938V1.96169L0.8125 1.49234ZM0.8125 26.5245L0.4177 27.1171L13.4248 42.9708L13.8196 42.3782L14.2144 41.7855L1.2073 25.9319L0.8125 26.5245ZM13.8196 42.3782L14.2144 43.4267L27.2215 42.5923L26.8267 41.5438L26.4319 40.4953L13.4248 41.3297L13.8196 42.3782ZM26.8267 41.5438L27.6396 42.0131V33.6691L26.8267 33.1997L26.0137 32.7304V41.0744L26.8267 41.5438ZM26.8267 33.1997L27.6396 33.6691V25.325L26.8267 24.8557L26.0137 24.3863V32.7304L26.8267 33.1997ZM26.8267 24.8557L27.2215 25.9042L33.725 25.487L33.3302 24.4385L32.9354 23.39L26.4319 23.8072L26.8267 24.8557ZM33.3302 24.4385L32.5173 23.9691V32.3132L33.3302 32.7825L34.1432 33.2519V24.9078L33.3302 24.4385ZM33.3302 32.7825L32.9354 31.734L26.4319 32.1512L26.8267 33.1997L27.2215 34.2482L33.725 33.831L33.3302 32.7825ZM26.8267 33.1997L26.4319 32.1512L13.4248 32.9856L13.8196 34.0341L14.2144 35.0827L27.2215 34.2482L26.8267 33.1997ZM13.8196 34.0341L14.2144 33.4415L7.71084 25.5147L7.31604 26.1073L6.92124 26.6999L13.4248 34.6268L13.8196 34.0341ZM7.31604 26.1073L8.12899 26.5766V9.88854L7.31604 9.41919L6.5031 8.94983V25.6379L7.31604 26.1073ZM7.31604 9.41919L7.71084 10.4677L14.2144 10.0505L13.8196 9.00198L13.4248 7.95347L6.92124 8.37067L7.31604 9.41919ZM7.31604 1.07514L6.92124 1.66777L13.4248 9.59462L13.8196 9.00198L14.2144 8.40935L7.71084 0.482497L7.31604 1.07514ZM13.8196 9.00198L13.0066 8.53263V25.2207L13.8196 25.6901L14.6325 26.1594V9.47134L13.8196 9.00198ZM0.8125 1.49234L0.4177 2.08498L6.92124 10.0118L7.31604 9.41919L7.71084 8.82655L1.2073 0.8997L0.8125 1.49234ZM13.8196 34.0341L13.0066 33.5648V41.9088L13.8196 42.3782L14.6325 42.8475V34.5035L13.8196 34.0341Z"
                                                            ></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </g>
                                            <path
                                                stroke="#8b8d98"
                                                d="M70 57l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 97l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                            ></path>
                                            <path
                                                stroke="#8b8d98"
                                                d="M140 177l-7 4"
                                                pathLength="1"
                                                strokeDashoffset="0"
                                                strokeDasharray="1 1"
                                            ></path>
                                            <path strokeLinejoin="round" d="m70 57 70 40v80" stroke="#8b8d98"></path>
                                        </g>
                                    </g>
                                    <g>
                                        <path fill="#fcfcfd" d="m161 21 7-4 161 92v32l-7 4-161-92z"></path>
                                        <path
                                            stroke="#b9bbc6"
                                            strokeLinejoin="round"
                                            d="m322 145 7-4v-32L168 17l-7 4v32zM161 21l161 92m7-4-7 4m0 0v32"
                                        ></path>
                                        <g
                                            transform="matrix(-1 -1.1547005383792517 0 1 483 278.8601800185893)"
                                            style={{ opacity: '1' } as React.CSSProperties}
                                        >
                                            <text
                                                xmlSpace="preserve"
                                                fill="#687076"
                                                font-size="12"
                                                letter-spacing="0"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                transform="matrix(.86603 .5 0 1 170 32)"
                                            >
                                                <tspan x="0" y="14.364">
                                                    {'Importing'}
                                                </tspan>
                                            </text>
                                            <path
                                                fill="#889096"
                                                fillRule="evenodd"
                                                d="M229.762 68.503c-3.834-2.213-6.934-.336-6.934 4.2 0 3.626 1.986 7.842 4.741 10.519.345.28.471.095.471-.122 0-.19-.011-.849-.011-1.528-1.929-.624-2.331-2.323-2.331-2.323-.31-1.13-.769-1.64-.769-1.64-.631-.866.046-.475.046-.475.7.458 1.068 1.458 1.068 1.458.619 1.607 1.618 1.831 2.02 1.846.057-.497.241-.758.436-.849-1.538-1.078-3.157-2.718-3.157-5.87 0-.896.276-1.47.712-1.788-.069-.244-.31-1.225.069-2.134 0 0 .585.121 1.906 1.943a7 7 0 0 1 1.733.729 10.5 10.5 0 0 1 1.733 1.272c1.321-.297 1.906.258 1.906.258.379 1.347.138 2.05.069 2.213.448.83.712 1.715.712 2.611 0 3.151-1.619 2.909-3.169 2.218.253.404.471 1.019.471 1.793 0 1.1-.011 1.976-.011 2.248 0 .217.126.548.47.665 2.755.504 4.742-1.418 4.742-5.044.011-4.53-3.1-9.993-6.923-12.2"
                                                clipRule="evenodd"
                                            ></path>
                                            <text
                                                xmlSpace="preserve"
                                                fill="#C1C8CD"
                                                font-size="12"
                                                letter-spacing="0"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                text-decoration="dotted underline"
                                                transform="matrix(.86603 .5 0 1 241.881 73.5)"
                                            >
                                                <tspan x="0" y="14.364">
                                                    {'cosign/latterly'}
                                                </tspan>
                                            </text>
                                            <text
                                                xmlSpace="preserve"
                                                fill="#687076"
                                                font-size="12"
                                                letter-spacing="0"
                                                style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                transform="matrix(.86603 .5 0 1 241.881 73.5)"
                                            >
                                                <tspan x="0" y="14.364">
                                                    {'cosign/latterly'}
                                                </tspan>
                                            </text>
                                        </g>
                                        <path fill="#e8e8ec" d="m329 109-7 4v32l7-4z"></path>
                                        <path
                                            strokeLinejoin="round"
                                            d="m322 145 7-4v-32L168 17l-7 4v32zM161 21l161 92m7-4-7 4m0 0v32"
                                            stroke="#8b8d98"
                                        ></path>
                                    </g>
                                </g>
                            </svg>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem)"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Every resource your app needs.'}</strong>
                        {
                            ' Databases, caches, object storage, and worker queues, regardless of your language or framework.'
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
                                viewBox="0 0 426 280"
                                height="280"
                                className="max-h-full w-auto shrink-0"
                            >
                                <path stroke="url(#_R_7537f_)" strokeDasharray="2.11 2.11" d="m245 253-140-80"></path>
                                <defs>
                                    <linearGradient id="_R_7537f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_b537f_)" strokeDasharray="2.11 2.11" d="m329 205-140-80"></path>
                                <defs>
                                    <linearGradient id="_R_b537f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_f537f_)" strokeDasharray="2.11 2.11" d="m189 253 140-80"></path>
                                <defs>
                                    <linearGradient id="_R_f537f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path stroke="url(#_R_j537f_)" strokeDasharray="2.11 2.11" d="m105 205 140-80"></path>
                                <defs>
                                    <linearGradient id="_R_j537f_" x1="0" x2="1" y1="0" y2="0">
                                        <stop stopColor="#f9f9fb"></stop>
                                        <stop offset="0.05" stopColor="#b9bbc6"></stop>
                                        <stop offset="0.95" stopColor="#b9bbc6"></stop>
                                        <stop offset="1" stopColor="#f9f9fb"></stop>
                                    </linearGradient>
                                </defs>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m175 117 42-24m21 12-21-12m0 0V45"
                                ></path>
                                <path fill="#f0f0f3" d="m196 129-21-12V69l21 12z"></path>
                                <path fill="#fcfcfd" d="m238 57-21-12-42 24 21 12z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m175 69 21 12m0 0 42-24m-42 24v48"
                                ></path>
                                <path fill="#e8e8ec" d="m238 105-42 24V81l42-24z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m175 69 21 12m0 48 42-24V57l-21-12-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m196 129 42-24m21 12-21-12m0 0V57"
                                ></path>
                                <path fill="#f0f0f3" d="m217 141-21-12V81l21 12z"></path>
                                <path fill="#fcfcfd" d="m259 69-21-12-42 24 21 12z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m196 81 21 12m0 0 42-24m-42 24v48"
                                ></path>
                                <path fill="#e8e8ec" d="m259 117-42 24V93l42-24z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m196 81 21 12m0 48 42-24V69l-21-12-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m217 189 42-24m21 12-21-12m0 0v-48"
                                ></path>
                                <path fill="#f0f0f3" d="m238 201-21-12v-48l21 12z"></path>
                                <path fill="#fcfcfd" d="m280 129-21-12-42 24 21 12z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m217 141 21 12m0 0 42-24m-42 24v48"
                                ></path>
                                <path fill="#e8e8ec" d="m280 177-42 24v-48l42-24z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m217 141 21 12m0 48 42-24v-48l-21-12-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m217 141 42-24m0 0V69m0 48 10.5 6"
                                ></path>
                                <path fill="#e8e8ec" d="m269.5 123-42 24V99l42-24z"></path>
                                <path fill="#fcfcfd" d="M227.5 99 217 93l42-24 10.5 6z"></path>
                                <path fill="#f0f0f3" d="M217 141V93l10.5 6v48z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m217 93 10.5 6m0 48 42-24V75L259 69l-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m133 189 42-24m21 12-21-12m0 0v-48"
                                ></path>
                                <path fill="#f0f0f3" d="m154 201-21-12v-48l21 12z"></path>
                                <path fill="#fcfcfd" d="m196 129-21-12-42 24 21 12z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m133 141 21 12m0 0 42-24m-42 24v48"
                                ></path>
                                <path fill="#e8e8ec" d="m196 177-42 24v-48l42-24z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m133 141 21 12m0 48 42-24v-48l-21-12-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m154 201 42-24m21 12-21-12m0 0v-48"
                                ></path>
                                <path fill="#f0f0f3" d="m175 213-21-12v-48l21 12z"></path>
                                <path fill="#fcfcfd" d="m217 141-21-12-42 24 21 12z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m154 153 21 12m0 0 42-24m-42 24v48"
                                ></path>
                                <path fill="#e8e8ec" d="m217 189-42 24v-48l42-24z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m154 153 21 12m0 48 42-24v-48l-21-12-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m164.5 207 42-24m0 0v-48m0 48 10.5 6"
                                ></path>
                                <path fill="#e8e8ec" d="m217 189-42 24v-48l42-24z"></path>
                                <path fill="#fcfcfd" d="m175 165-10.5-6 42-24 10.5 6z"></path>
                                <path fill="#f0f0f3" d="M164.5 207v-48l10.5 6v48z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m164.5 159 10.5 6m0 48 42-24v-48l-10.5-6-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m248.5 207 42-24m0 0v-48m0 48 10.5 6"
                                ></path>
                                <path fill="#e8e8ec" d="m301 189-42 24v-48l42-24z"></path>
                                <path fill="#fcfcfd" d="m259 165-10.5-6 42-24 10.5 6z"></path>
                                <path fill="#f0f0f3" d="M248.5 207v-48l10.5 6v48z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m248.5 159 10.5 6m0 48 42-24v-48l-10.5-6-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m238 201 42-24m21 12-21-12m0 0v-48"
                                ></path>
                                <path fill="#f0f0f3" d="m259 213-21-12v-48l21 12z"></path>
                                <path fill="#fcfcfd" d="m301 141-21-12-42 24 21 12z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m238 153 21 12m0 0 42-24m-42 24v48"
                                ></path>
                                <path fill="#e8e8ec" d="m301 189-42 24v-48l42-24z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m238 153 21 12m0 48 42-24v-48l-21-12-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path stroke="#8b8d98" strokeLinejoin="round" d="m217 237-42-24 42-24 42 24z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m175 213 42-24m42 24-42-24m0 0v-48"
                                ></path>
                                <path
                                    fill="#fcfcfd"
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m217 189-42-24 42-24 42 24z"
                                ></path>
                                <path
                                    fill="#e8e8ec"
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="M217 237v-48l42-24v48z"
                                ></path>
                                <path
                                    fill="#f0f0f3"
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="M217 237v-48l-42-24v48z"
                                ></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m217 141 42 24v48l-42 24-42-24v-48z"
                                ></path>
                                <path
                                    fill="#0a0a0a"
                                    fillRule="evenodd"
                                    d="m247.863 200.29-6.621 11.466L228 219.402v-15.289l6.62-11.466 13.243-7.646v15.291zm-13.243-3.056v1.529l7.945-4.587v9.174l1.325-.764v-10.704zm0-1.53 10.593-6.116v12.232l1.325-.765v-13.762l-11.918 6.881zm0 4.587v7.644l6.62-3.822v-7.644z"
                                    clipRule="evenodd"
                                ></path>
                                <g className="[--float-offset-x:12px] [--float-offset-y:16px] [animation-play-state:var(--play-state,running)]! motion-safe:animate-float">
                                    <path
                                        stroke="#e0e1e6"
                                        strokeLinejoin="round"
                                        d="m66 119 42-24m0 0V47m0 48 10.5 6"
                                    ></path>
                                    <path fill="#e8e8ec" d="m118 101-42 24V77l42-24z"></path>
                                    <path fill="#fcfcfd" d="M76.5 77 66 71l42-24 10.5 6z"></path>
                                    <path fill="#f0f0f3" d="M66 119V71l10.5 6v48z"></path>
                                    <path
                                        stroke="#cdced6"
                                        strokeLinejoin="round"
                                        d="m66 71 10.5 6m0 0 42-24m-42 24v48"
                                    ></path>
                                    <path
                                        stroke="#8b8d98"
                                        strokeLinejoin="round"
                                        d="m108 47 10.5 6v48l-42 24-10.5-6V71z"
                                    ></path>
                                    <path
                                        fill="#60646c"
                                        d="M109.998 97.343c.352.138.875-.217 1.171-.793.295-.575.249-1.154-.102-1.292l-.534 1.043zm-4.884-2.96-.588-.336c-.17.294-.257.616-.24.882.017.267.136.452.327.509zm4.878-3.446v.959c.324-.187.618-.575.754-.992s.089-.79-.121-.954zm-7.047-.978-.806.696c.077.316.327.448.642.34zM90.48 80.758l-.535 1.043c.15.058.34.029.535-.084zm-3.252 4.4.824-.594c-.026-.225-.13-.385-.29-.448zm2.71 4.742.794-.174c.12-.517-.057-.897-.42-.898zm1.085 9.466v.959c.279-.161.539-.473.693-.83zm1.084-4.41.757-.832c-.16-.32-.55-.321-.932-.005-.383.316-.656.864-.656 1.316zm4.878 5.08c.458-.265.83-.909.83-1.439s-.371-.744-.83-.48zm13.548-3.735.534-1.043h-.001l-.002-.001-.007-.003-.028-.01-.107-.043-.4-.154c-.34-.13-.816-.31-1.359-.51-1.085-.4-2.45-.884-3.548-1.208l-.501 1.055-.501 1.054c1.071.316 2.415.791 3.497 1.19a117 117 0 0 1 1.746.66l.106.041q.018.008.027.01l.007.004h.002zm-5.419-1.918.589.337c-.087.152-.135.165.02.02q.178-.166.513-.422a26 26 0 0 1 1.57-1.083 58 58 0 0 1 2.006-1.234l.135-.079.034-.02.009-.005.002-.001v-1.918h-.001l-.003.002-.01.006-.038.022-.143.083a65 65 0 0 0-2.089 1.286c-.586.378-1.21.8-1.733 1.198-.26.197-.516.406-.738.613a3.8 3.8 0 0 0-.711.859zm4.878-3.446.633-.987c-.606-.473-1.754-.97-3.083-1.233-1.325-.263-2.922-.313-4.433.207l-.164 1.035-.164 1.035c1.2-.413 2.585-.398 3.835-.15 1.246.247 2.265.706 2.743 1.08zm-7.047-.978.806-.696c-.562-2.297-1.983-5.688-4.164-8.008-2.161-2.3-5.224-3.699-9.108-1.456v1.918c3.054-1.763 5.683-.772 7.75 1.426 2.046 2.177 3.39 5.389 3.91 7.512zM90.48 80.758l.534-1.043a6.2 6.2 0 0 0-2.558-.386 4.6 4.6 0 0 0-1.617.406 4.45 4.45 0 0 0-1.7 1.418l.463.529.463.528c.116-.157.304-.329.616-.474a3.2 3.2 0 0 1 1.107-.265 5.3 5.3 0 0 1 2.157.33zm-4.878.924-.464-.529c-.568.769-.826 1.567-.814 2.254a2.43 2.43 0 0 0 .481 1.415c.501.688 1.311 1.153 1.888 1.38l.535-1.044.534-1.043c-.507-.198-1.16-.592-1.527-1.096-.186-.256-.248-.473-.25-.61-.001-.064-.002-.087.08-.199zm1.626 3.476-.825.595c.098.852.358 2.11.829 3.171.455 1.026 1.185 2.043 2.333 2.048l.374-1.072.374-1.072c-.586-.003-1.122-.568-1.543-1.517-.406-.914-.635-2.022-.718-2.747zm2.71 4.742-.792.174c-.464 1.994-.977 4.918-.973 7.155.003 1.106.13 2.165.54 2.817.21.336.505.579.91.642.408.064.882-.064 1.4-.363v-1.919c-.24.14-.398.166-.51.149-.116-.018-.23-.09-.334-.256-.22-.352-.342-1.04-.344-2.034-.005-1.963.458-4.648.897-6.539zm1.085 9.466.693.129c.214-.498.512-1.3.76-2.185.245-.879.461-1.915.461-2.834l-.83.48-.83.48c0 .594-.146 1.343-.352 2.08a15 15 0 0 1-.595 1.72zm1.084-4.41-.757.831c.466.925 1.277 2.25 2.207 3.223.464.485.978.906 1.516 1.136.516.219 1.174.316 1.912-.11v-1.918c-.13.074-.402.13-.822-.05-.398-.17-.826-.505-1.252-.951-.85-.89-1.61-2.127-2.047-2.993z"
                                    ></path>
                                    <path
                                        fill="#60646c"
                                        d="M93.029 85.129c3.144 1.886 2.615 2.143 2.615-.436q-.653-1.962-2.615-1.308c-.872.29-2.18.436 0 1.744"
                                    ></path>
                                    <path
                                        fill="#0070fe"
                                        d="m55.792 126.816 17.565-23.851c.518-.702-.05-1.684-.916-1.587l-29.438 3.287c-.957.107-1.225 1.372-.393 1.857l9.344 5.451a4 4 0 0 1 1.984 3.437l.049 10.817c.004.963 1.234 1.364 1.805.589"
                                    ></path>
                                    <path
                                        stroke="#000830"
                                        strokeOpacity="0.275"
                                        d="M72.496 101.875a.5.5 0 0 1 .458.793L55.39 126.52a.5.5 0 0 1-.902-.295l-.049-10.817a4.5 4.5 0 0 0-2.232-3.867l-9.344-5.451a.5.5 0 0 1 .196-.928z"
                                    ></path>
                                </g>
                                <path
                                    stroke="#d9d9e0"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m238 105 10.5 6m0 0 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m238 153 42-24m0 0V81m0 48 10.5 6"
                                ></path>
                                <path
                                    stroke="#b9bbc6"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m280 81 10.5 6v48l-42 24-10.5-6v-48z"
                                ></path>
                                <path
                                    stroke="#8b8d98"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m248.5 111 10.5 6m0 0 42-24m-42 24"
                                ></path>
                                <path
                                    stroke="#e8e8ec"
                                    strokeLinejoin="round"
                                    d="m248.5 159 42-24m0 0V87m0 48 10.5 6"
                                ></path>
                                <path
                                    stroke="#8b8d98"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m290.5 87 10.5 6v48l-42 24-10.5-6v-48z"
                                ></path>
                                <path
                                    fill="#003"
                                    fillOpacity="0.059"
                                    d="m259 165-10.5-6 42-24 10 6zm-115.5-18-10.5-6 10.5-6z"
                                ></path>
                                <path
                                    stroke="#d9d9e0"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m133 93 10.5 6m0 0 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m133 141 42-24m0 0V69m0 48 10.5 6"
                                ></path>
                                <path
                                    stroke="#8b8d98"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m175 69 10.5 6v48l-42 24-10.5-6V93z"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m143.5 147 42-24m0 0V75m0 48 10.5 6"
                                ></path>
                                <path fill="#e8e8ec" d="m196 129-42 24v-48l42-24z"></path>
                                <path fill="#fcfcfd" d="m154 105-10.5-6 42-24 10.5 6z"></path>
                                <path fill="#f0f0f3" d="M143.5 147V99l10.5 6v48z"></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m143.5 99 10.5 6m0 48 42-24V81l-10.5-6-42 24v48zm0-48 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#cdced6"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m154 105 10.5 6m0 0 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m154 153 42-24m0 0V81m0 48 10.5 6"
                                ></path>
                                <path
                                    stroke="#cdced6"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m196 81 10.5 6v48l-42 24-10.5-6v-48z"
                                ></path>
                                <path stroke="#8b8d98" strokeLinejoin="round" d="m206.5 183-42-24 42-24 42 24z"></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m164.5 159 42-24m42 24-42-24m0 0V87"
                                ></path>
                                <path
                                    fill="#fcfcfd"
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m206.5 135-42-24 42-24 42 24z"
                                ></path>
                                <path
                                    fill="#e8e8ec"
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="M206.5 183v-48l42-24v48z"
                                ></path>
                                <path
                                    fill="#f0f0f3"
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="M206.5 183v-48l-42-24v48z"
                                ></path>
                                <path
                                    stroke="#cdced6"
                                    strokeLinejoin="round"
                                    d="m206.5 87 42 24v48l-42 24-42-24v-48z"
                                ></path>
                                <g clipPath="url(#_R_1537f_-e)">
                                    <path
                                        fill="#60646c"
                                        d="M221.932 158.798c-.275.626-.732 1.17-1.221 1.452l-3.965 2.29c-.136.078-.246.014-.246-.142v-2.16c0-.157.11-.347.246-.426l5.887-3.399c.197-.114.314.074.203.327zm16.219-8.9a.55.55 0 0 1-.246.426l-3.965 2.289c-.489.282-.947.266-1.221-.042l-.905-1.015c-.111-.124.006-.447.204-.561l5.887-3.399c.135-.078.246-.015.246.142zm-14.312 4.559a.53.53 0 0 1-.204.242l-6.889 3.977c-.136.079-.246.015-.246-.142v-2.159c0-.157.11-.348.246-.426l8.159-4.711c.198-.114.315.073.204.326zm14.312-8.423a.55.55 0 0 1-.246.426l-6.89 3.978c-.081.047-.157.044-.203-.007l-1.27-1.426c-.111-.125.006-.447.203-.561l8.16-4.711c.135-.079.246-.015.246.142zm-11.404 1.481c.057.064.057.19 0 .319l-.635 1.446a.54.54 0 0 1-.203.242l-9.163 5.29c-.136.079-.246.015-.246-.142v-2.158c0-.157.11-.348.246-.427l9.163-5.29c.081-.047.157-.044.203.007zm11.404-5.345a.55.55 0 0 1-.246.426l-9.163 5.29c-.082.047-.158.045-.204-.007l-.634-.713c-.057-.063-.057-.19 0-.319l.634-1.445a.53.53 0 0 1 .204-.242l9.163-5.29c.135-.079.246-.015.246.142zm-13.042 3.507c.111.124-.006.447-.204.561l-8.159 4.711c-.136.078-.246.015-.246-.142v-2.16c0-.157.11-.347.246-.426l6.889-3.977c.082-.047.158-.045.204.007zm13.042-7.37a.55.55 0 0 1-.246.426l-8.16 4.711c-.197.114-.314-.074-.203-.326l1.27-2.893a.54.54 0 0 1 .203-.242l6.89-3.978c.135-.078.246-.015.246.142zm-17.44 3.762c.489-.282.946-.267 1.221.042l.904 1.014c.111.125-.006.448-.203.562l-5.887 3.398c-.136.079-.246.015-.246-.142v-2.159c0-.157.11-.348.246-.426zm17.44-7.626a.55.55 0 0 1-.246.427l-5.887 3.398c-.198.114-.315-.073-.204-.326l.905-2.059c.274-.625.732-1.17 1.221-1.452l3.965-2.289c.135-.078.246-.015.246.142z"
                                    ></path>
                                </g>
                                <path
                                    stroke="#b9bbc6"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m206.5 135 10.5 6m0 0 42-24m-42 24v48"
                                ></path>
                                <path
                                    stroke="#e0e1e6"
                                    strokeLinejoin="round"
                                    d="m206.5 183 42-24m0 0v-48m0 48 10.5 6"
                                ></path>
                                <path
                                    stroke="#8b8d98"
                                    strokeDasharray="4 4"
                                    strokeLinejoin="round"
                                    d="m248.5 111 10.5 6v48"
                                ></path>
                                <g className="[--float-offset-x:-12px] [--float-offset-y:-16px] [animation-play-state:var(--play-state,running)]! motion-safe:animate-float motion-safe:[animation-delay:-1.5s] motion-safe:[animation-duration:3s]">
                                    <path
                                        stroke="#e0e1e6"
                                        strokeLinejoin="round"
                                        d="m309 215 42-24m0 0v-48m0 48 10.5 6"
                                    ></path>
                                    <path fill="#e8e8ec" d="m361 197-42 24v-48l42-24z"></path>
                                    <path fill="#fcfcfd" d="m319.5 173-10.5-6 42-24 10.5 6z"></path>
                                    <path fill="#f0f0f3" d="M309 215v-48l10.5 6v48z"></path>
                                    <path
                                        stroke="#cdced6"
                                        strokeLinejoin="round"
                                        d="m309 167 10.5 6m0 0 42-24m-42 24v48"
                                    ></path>
                                    <path
                                        stroke="#8b8d98"
                                        strokeLinejoin="round"
                                        d="m351 143 10.5 6v48l-42 24-10.5-6v-48z"
                                    ></path>
                                    <path
                                        fill="#60646c"
                                        fillRule="evenodd"
                                        d="m333.788 199.388-4.788-.486v-14.367l11.713-14.573 11.431.679v15.117l-11.614 14.314-4.031-.408v-6.884l-2.183-.224v-7.793l6.329-7.875 6.183.369v8.168l-4.899 6.037v-3.287c1.468-1.515 2.523-3.778 2.523-5.705 0-2.479-1.75-3.42-3.88-2.14s-3.88 4.324-3.88 6.802c0 1.922 1.055 2.917 2.522 2.674v6.229l1.4.143 8.584-10.584v-11.291l-8.506-.502-8.747 10.881v10.623l1.843.187zm6.784-16.644c.966-.58 1.728-.107 1.728 1.018 0 1.119-.762 2.515-1.728 3.096-.966.58-1.729.106-1.729-1.019s.763-2.514 1.729-3.095"
                                        clipRule="evenodd"
                                    ></path>
                                    <path
                                        fill="#e9f3ff"
                                        d="m385.71 197.666-29.438-3.287c-.867-.096-1.434.885-.917 1.587l17.566 23.851c.571.776 1.801.375 1.805-.588l.048-10.818a4 4 0 0 1 1.985-3.437l9.344-5.45c.832-.486.564-1.751-.393-1.858"
                                    ></path>
                                    <path
                                        stroke="#0057ff"
                                        fill="url(#_R_1537f_-lines)"
                                        d="M355.758 195.67a.5.5 0 0 1 .458-.794l29.439 3.287a.5.5 0 0 1 .196.928l-9.344 5.451a4.5 4.5 0 0 0-2.232 3.867l-.049 10.817a.5.5 0 0 1-.902.295z"
                                    ></path>
                                </g>
                                <defs>
                                    <clipPath id="_R_1537f_-e">
                                        <rect
                                            width="25"
                                            height="18.182"
                                            fill="#fff"
                                            rx="1.705"
                                            transform="matrix(.86603 -.5 0 1 216.5 144.5)"
                                        ></rect>
                                    </clipPath>
                                    <pattern
                                        id="_R_1537f_-lines"
                                        x="-2"
                                        y="-1"
                                        width="3"
                                        height="3"
                                        patternUnits="userSpaceOnUse"
                                    >
                                        <line x1="0" y1="0" x2="0" y2="3" stroke="#71A8FF" strokeWidth="2"></line>
                                    </pattern>
                                </defs>
                            </svg>
                        </div>
                    </div>
                </li>
                <li
                    data-feature-cell="true"
                    className="flex min-w-0 flex-col justify-between gap-8 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pt-6 sm:pt-10 lg:pt-(--feature-cell-pt,4rem)"
                >
                    <p className="max-w-[34rem] text-[17px] leading-[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:font-medium [&_strong]:text-ink [&_a]:inline-link">
                        <strong>{'Built for how you code with AI, on any framework.'}</strong>
                        {' The Cloud CLI and MCP let coding agents deploy, debug, and manage your app.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div
                            className="pointer-events-none size-full overflow-hidden px-(--padding-x) pt-8 pb-11 select-none xl:py-0"
                            aria-hidden="true"
                        >
                            <div className="relative size-full font-mono font-semibold perspective-normal">
                                <div
                                    className="size-full"
                                    style={{ transformStyle: 'preserve-3d' } as React.CSSProperties}
                                >
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(-87px, 0px, -167px)',
                                                opacity: '1',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.5' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path d="M29.909 21.8294C28.9045 23.5736 23.0735 27.6896 16 27.6896C8.9265 27.6896 3.0955 23.5736 2.091 21.8294C2.03999 21.7374 2.00898 21.6356 2 21.5307V18.1836C2.00952 18.0957 2.0303 18.0095 2.06183 17.9269C2.49583 16.8361 3.63333 15.2529 5.101 14.8282C5.29583 14.3277 5.584 13.5974 5.85233 13.0584C5.80937 12.6375 5.78912 12.2145 5.79167 11.7914C5.79167 10.2386 6.12067 8.8759 7.11233 7.86207C7.5755 7.3884 8.15067 7.02557 8.832 6.7514C10.4642 5.42607 12.7893 4.30957 15.9743 4.30957C19.1605 4.30957 21.5358 5.42607 23.168 6.7514C23.8493 7.02557 24.4245 7.3884 24.8877 7.86207C25.8793 8.8759 26.2083 10.2386 26.2083 11.7914C26.2083 12.2207 26.192 12.6466 26.1477 13.0584C26.416 13.5974 26.7042 14.3277 26.899 14.8282C28.3667 15.2529 29.5042 16.8361 29.9382 17.9269C29.9702 18.0093 29.991 18.0956 30 18.1836V21.5307C29.991 21.6356 29.96 21.7374 29.909 21.8294ZM16.2007 14.8387H15.7993C15.6755 15.0459 15.5371 15.2439 15.3852 15.4314C14.4868 16.5362 13.1475 17.1721 11.2925 17.1721C9.28 17.1721 7.80533 16.7532 6.88017 15.7032C6.84585 15.6638 6.81278 15.6234 6.781 15.5819L6.66667 15.7032V23.3857C8.34083 24.2946 11.933 25.9279 16 25.9279C20.067 25.9279 23.6592 24.2946 25.3333 23.3857V15.7032L25.219 15.5819C25.219 15.5819 25.1805 15.6344 25.1198 15.7032C24.1947 16.7532 22.72 17.1721 20.7075 17.1721C18.8525 17.1721 17.5132 16.5362 16.6148 15.4314C16.4629 15.2439 16.3245 15.0459 16.2007 14.8387ZM18.9167 18.6304C19.5572 18.6304 20.0833 19.1566 20.0833 19.7971V22.1304C20.0833 22.7709 19.5572 23.2971 18.9167 23.2971C18.2762 23.2971 17.75 22.7709 17.75 22.1304V19.7971C17.75 19.1566 18.2762 18.6304 18.9167 18.6304ZM13.0833 18.6304C13.7238 18.6304 14.25 19.1566 14.25 19.7971V22.1304C14.25 22.7709 13.7238 23.2971 13.0833 23.2971C12.4428 23.2971 11.9167 22.7709 11.9167 22.1304V19.7971C11.9167 19.1566 12.4428 18.6304 13.0833 18.6304ZM16.9485 11.4146C17.1072 12.6477 17.4187 13.6464 17.9728 14.3277C18.4885 14.9624 19.2958 15.4221 20.7075 15.4221C22.5427 15.4221 23.3815 15.0289 23.8073 14.5459C24.2553 14.0384 24.4583 13.2042 24.4583 11.7914C24.4583 10.4614 24.1748 9.63657 23.6358 9.0859C23.0793 8.51657 22.097 8.08024 20.3412 7.89007C18.6063 7.70224 17.7838 8.05107 17.386 8.50724C17.0722 8.8654 16.8762 9.4499 16.875 10.3482V10.3727C16.875 10.6819 16.8995 11.0284 16.9485 11.4146ZM15.0515 11.4146C15.1005 11.0284 15.125 10.6819 15.125 10.3716V10.3482C15.1238 9.4499 14.9278 8.8654 14.614 8.50724C14.2162 8.05107 13.3937 7.70224 11.6588 7.89007C9.903 8.08024 8.92067 8.51657 8.36417 9.0859C7.82517 9.63657 7.54167 10.4614 7.54167 11.7914C7.54167 13.2042 7.74583 14.0384 8.19267 14.5459C8.6185 15.0289 9.45733 15.4221 11.2925 15.4221C12.7042 15.4221 13.5115 14.9624 14.0272 14.3277C14.5813 13.6464 14.8928 12.6477 15.0515 11.4146Z"></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'Copilot'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#D97757] bg-[#f7e3d8] [--fill-muted:#f7e3d8] [--fill:#F6CDB4] [--stroke:#D97757]"
                                        style={
                                            {
                                                transform: 'translate3d(0px, 0px, 0px)',
                                                opacity: '1',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '1' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M27.2475 14.4362H31V18.3137H27.25V22.0987H25.3913V25.75H23.5V22.0987H21.6413V25.75H19.75V22.0987H12.25V25.75H10.36V22.0987H8.5V25.75H6.60875V22.0987H4.75V18.3125H1V14.4375H4.75V7H27.2475V14.4362ZM8.5 14.4362H10.36V10.8775H8.5V14.4362ZM21.6375 14.4362H23.5V10.8775H21.6375V14.4362Z"
                                                    ></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'Claude Code'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500 opacity-0"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500 opacity-0"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500 opacity-0"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500 opacity-0"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500 opacity-0"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500 opacity-0"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(87px, 0px, -167px)',
                                                opacity: '1',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.5' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M11.7596 3.49472C12.8031 3.06585 13.939 2.91109 15.0593 3.04514C16.5034 3.21089 17.7903 3.82513 18.9202 4.88677C18.9354 4.90118 18.954 4.91159 18.9742 4.91707C18.9944 4.92256 19.0157 4.92294 19.0361 4.91818C20.5614 4.54336 22.0282 4.67552 23.4354 5.31467L23.5037 5.34717L23.6705 5.4295C25.1406 6.19107 26.1946 7.34696 26.8316 8.89392C27.1328 9.62948 27.2844 10.3975 27.2877 11.197C27.3089 11.7923 27.2432 12.3876 27.0927 12.9639C27.0853 12.9933 27.0853 13.024 27.0929 13.0534C27.1005 13.0827 27.1153 13.1097 27.136 13.1318C27.9877 13.9952 28.5799 15.0803 28.8455 16.2637C29.2625 18.323 28.8346 20.1798 27.5639 21.8319L27.3668 22.0702C26.5252 23.0339 25.4205 23.7308 24.1883 24.0754C24.1614 24.0831 24.1368 24.0972 24.1164 24.1164C24.0961 24.1356 24.0806 24.1595 24.0713 24.1859C23.7951 24.9832 23.5178 25.6635 23.0021 26.3438C21.7032 28.0576 19.7934 29.0109 17.6419 28.999C15.927 28.9903 14.4072 28.3631 13.0812 27.1184C13.0611 27.0999 13.0365 27.087 13.0099 27.081C12.9834 27.0749 12.9556 27.0758 12.9295 27.0837C12.3684 27.2646 11.8029 27.2906 11.1919 27.2841C10.2158 27.2762 9.25434 27.0458 8.38072 26.6103C7.46629 26.1567 6.67028 25.4961 6.05594 24.6809C5.83603 24.3895 5.61829 24.1155 5.45904 23.7916C5.23941 23.3451 5.05996 22.88 4.9228 22.4017C4.63484 21.3148 4.6285 20.1724 4.90439 19.0824C4.91331 19.0567 4.91627 19.0293 4.91305 19.0023C4.90769 18.9754 4.8936 18.951 4.87297 18.9329C4.2052 18.2575 3.69474 17.4429 3.37801 16.5475C3.16831 15.9961 3.04658 15.4153 3.01727 14.8261C2.96488 14.0503 3.03359 13.2711 3.22093 12.5165C3.70842 10.9089 4.63898 9.6479 6.01261 8.7325C6.3181 8.52884 6.60843 8.37068 6.88142 8.25802C7.19125 8.12802 7.50216 8.01969 7.81415 7.92869C7.83646 7.92207 7.85677 7.90999 7.87323 7.89353C7.88969 7.87707 7.90178 7.85676 7.9084 7.83444C8.14499 6.98402 8.55187 6.19052 9.10437 5.50208C9.84102 4.58561 10.7261 3.91612 11.7596 3.49472ZM10.8886 11.9987C10.7676 11.7871 10.5676 11.6322 10.3324 11.5681C10.0972 11.504 9.84625 11.5359 9.63464 11.6569C9.42304 11.7778 9.26815 11.9779 9.20406 12.2131C9.13996 12.4482 9.1719 12.6992 9.29286 12.9108L11.128 16.1228L9.29936 19.2081C9.18725 19.4171 9.16025 19.6614 9.224 19.8899C9.28776 20.1184 9.43733 20.3135 9.64149 20.4343C9.84564 20.5551 10.0886 20.5923 10.3196 20.5383C10.5505 20.4842 10.7517 20.3429 10.881 20.1441L12.9826 16.5995C13.0655 16.4597 13.1099 16.3004 13.1112 16.1379C13.1125 15.9754 13.0708 15.8155 12.9902 15.6743L10.8886 11.9987ZM16.7883 18.7585C16.5542 18.7724 16.3343 18.8752 16.1735 19.0459C16.0127 19.2165 15.9232 19.4421 15.9232 19.6766C15.9232 19.9111 16.0127 20.1367 16.1735 20.3073C16.3343 20.478 16.5542 20.5808 16.7883 20.5947H22.0401C22.2761 20.5833 22.4985 20.4815 22.6614 20.3104C22.8244 20.1394 22.9152 19.9123 22.9152 19.6761C22.9152 19.4399 22.8244 19.2127 22.6614 19.0417C22.4985 18.8707 22.2761 18.7689 22.0401 18.7574H16.7883V18.7585Z"
                                                    ></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'Codex'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(203px, 0px, -362px)',
                                                opacity: '1',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.25' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path d="M15.4619 3.14177L5.04852 9.15121C4.91041 9.23095 4.79568 9.34558 4.71582 9.48362C4.63596 9.62166 4.59378 9.77826 4.59351 9.93773V22.0585C4.59351 22.3835 4.76901 22.6814 5.04852 22.8428L15.4586 28.8555C15.623 28.9502 15.8095 29 15.9992 29C16.1889 29 16.3754 28.9502 16.5398 28.8555L26.951 22.8428C27.0888 22.7633 27.2033 22.649 27.2831 22.5113C27.363 22.3737 27.4053 22.2176 27.406 22.0585V9.93773C27.4057 9.77826 27.3635 9.62166 27.2837 9.48362C27.2038 9.34558 27.0891 9.23095 26.951 9.15121L16.5387 3.14177C16.3742 3.04852 16.1883 2.99951 15.9992 2.99951C15.8101 2.99951 15.6242 3.04852 15.4597 3.14177M5.87838 9.86623H25.9749C26.2598 9.86623 26.4407 10.1772 26.2966 10.4242L16.2495 27.8285C16.1823 27.9444 16.0014 27.8978 16.0014 27.7635V16.3632C16.0012 16.2512 15.9716 16.1412 15.9155 16.0442C15.8594 15.9472 15.7788 15.8667 15.6818 15.8107L5.81229 10.1154C5.69421 10.0472 5.74296 9.86623 5.87838 9.86623Z"></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'Cursor'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(326px, 0px, -590px)',
                                                opacity: '0',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.25' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                        d="M12.9721 12.3529V9.90455C12.9721 9.69872 13.0501 9.5438 13.2299 9.44089L18.1515 6.60689C18.8221 6.22014 19.6205 6.04031 20.4449 6.04031C23.5368 6.04031 25.4954 8.43664 25.4954 10.9868C25.4954 11.1677 25.4954 11.3736 25.4694 11.5794L20.3669 8.59047C20.2284 8.50226 20.0675 8.45541 19.9032 8.45541C19.739 8.45541 19.5781 8.50226 19.4396 8.59047L12.9721 12.3529ZM24.4652 21.8862V16.0384C24.4652 15.6776 24.3103 15.4209 24.0004 15.24L17.5329 11.4776L19.6454 10.2664C19.722 10.216 19.8116 10.1892 19.9032 10.1892C19.9949 10.1892 20.0845 10.216 20.1611 10.2664L25.0827 13.1015C26.5008 13.9248 27.4541 15.6776 27.4541 17.3785C27.4541 19.3371 26.2949 21.1409 24.4641 21.8884L24.4652 21.8862ZM11.4522 16.735L9.33967 15.4978C9.15875 15.3949 9.08075 15.24 9.08075 15.0341V9.36397C9.08075 6.60689 11.1933 4.51931 14.0543 4.51931C15.1377 4.51931 16.1419 4.88006 16.9923 5.52464L11.9158 8.46264C11.6071 8.64247 11.4522 8.9003 11.4522 9.26105V16.7339V16.735ZM16 19.3621L12.9721 17.6612V14.0537L16 12.3529L19.0279 14.0537V17.6612L16 19.3621ZM17.9457 27.1946C16.8623 27.1946 15.8581 26.8349 15.0077 26.1903L20.0842 23.2523C20.3929 23.0725 20.5478 22.8146 20.5478 22.4539V14.9811L22.6863 16.2182C22.8673 16.3211 22.9442 16.4761 22.9442 16.6819V22.351C22.9442 25.1081 20.8057 27.1946 17.9457 27.1946ZM11.8389 21.4496L6.91625 18.6146C5.49925 17.7901 4.54592 16.0384 4.54592 14.3376C4.54258 13.3711 4.8277 12.4257 5.3648 11.6223C5.9019 10.8189 6.66654 10.194 7.56083 9.82764V15.7026C7.56083 16.0633 7.71575 16.3211 8.0245 16.5021L14.4671 20.2385L12.3546 21.4496C12.2781 21.5001 12.1884 21.5271 12.0968 21.5271C12.0051 21.5271 11.9154 21.5001 11.8389 21.4496ZM11.5551 25.6746C8.64308 25.6746 6.50458 23.4852 6.50458 20.7791C6.50458 20.5732 6.53058 20.3674 6.5555 20.1616L11.632 23.0974C11.9418 23.2783 12.2506 23.2783 12.5593 23.0974L19.0268 19.3621V21.8104C19.0268 22.0162 18.951 22.1711 18.7701 22.2741L13.8485 25.1081C13.1779 25.4948 12.3795 25.6746 11.5551 25.6746ZM17.9457 28.7405C19.4304 28.7406 20.8697 28.2279 22.0199 27.289C23.1702 26.3502 23.9609 25.0428 24.2582 23.5881C27.1443 22.8406 29 20.1334 29 17.3774C29 15.5736 28.2276 13.8219 26.8355 12.5587C26.9644 12.0171 27.0413 11.4765 27.0413 10.9359C27.0413 7.25147 24.0524 4.49331 20.5998 4.49331C19.9043 4.49331 19.2348 4.59622 18.5632 4.82914C17.3607 3.6455 15.7427 2.97942 14.0554 2.97339C12.5705 2.97332 11.1311 3.4862 9.98084 4.42526C8.83056 5.36433 8.03997 6.67191 7.74283 8.1268C4.85575 8.8743 3 11.5805 3 14.3376C3 16.1424 3.77242 17.8941 5.1645 19.1562C5.03558 19.6979 4.95867 20.2396 4.95867 20.7801C4.95867 24.4646 7.94758 27.2216 11.4002 27.2216C12.0957 27.2216 12.7652 27.1187 13.4368 26.8869C14.6395 28.071 16.2579 28.7371 17.9457 28.7426V28.7405Z"
                                                    ></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'ChatGPT'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(326px, 0px, -590px)',
                                                opacity: '0',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.25' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path d="M16.0379 5.94971H26.062C26.8412 5.94971 27.5885 6.25925 28.1395 6.81023C28.6905 7.36121 29 8.1085 29 8.88771V20.2941C29.0001 20.68 28.9243 21.0622 28.7767 21.4188C28.6291 21.7754 28.4127 22.0994 28.1399 22.3723C27.867 22.6452 27.5431 22.8617 27.1866 23.0095C26.83 23.1572 26.4479 23.2332 26.062 23.2332H11.7176L16.0379 5.94971ZM14.2168 8.76637L10.3298 24.3165H16.3943L15.9621 26.0499H5.938C5.15879 26.0499 4.4115 25.7403 3.86052 25.1894C3.30954 24.6384 3 23.8911 3 23.1119L3 11.7055C3 10.9263 3.30954 10.179 3.86052 9.62798C4.4115 9.07699 5.15879 8.76746 5.938 8.76746L14.2168 8.76637Z"></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'Warp'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(-326px, 0px, -590px)',
                                                opacity: '0',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.25' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path d="M12.8139 19.2597L22.1225 12.3493C22.5789 12.0105 23.2312 12.1427 23.4486 12.6689C24.593 15.4441 24.0817 18.7791 21.8048 21.069C19.5278 23.3588 16.3596 23.861 13.4638 22.7173L10.3004 24.1902C14.8376 27.309 20.3473 26.5377 23.7903 23.0729C26.5212 20.3265 27.367 16.583 26.5762 13.2071L26.5833 13.2143C25.4365 8.25499 26.8653 6.27268 29.7922 2.2192C29.8614 2.12309 29.9308 2.02698 30 1.92847L26.1485 5.80174V5.78973L12.8115 19.2621"></path>
                                                    <path d="M10.8929 20.9392C7.63631 17.8108 8.19779 12.9692 10.9765 10.1772C13.0313 8.11079 16.3978 7.26743 19.3366 8.50725L22.4929 7.04157C21.9242 6.62829 21.1955 6.18377 20.3592 5.87142C16.5794 4.3072 12.0541 5.0857 8.98149 8.17327C6.02593 11.1455 5.09652 15.7156 6.69254 19.6153C7.88481 22.5299 5.93036 24.5914 3.9616 26.6722C3.26393 27.4099 2.56387 28.1476 2 28.9285L10.8905 20.9416"></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'Grok'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute top-1/2 left-1/2 -mt-[66px] -ml-[66px] size-[132px] rounded-[2px] border p-[3px] [&_path]:transition-[fill,stroke] [&_path]:delay-300 [&_path]:duration-500 [&_path]:ease-in-out motion-reduce:[&_path]:transition-none border-[#8B8D98] bg-white [--fill-muted:#b9bbc6] [--fill:#60646c] [--stroke:transparent]"
                                        style={
                                            {
                                                transform: 'translate3d(-203px, 0px, -362px)',
                                                opacity: '1',
                                            } as React.CSSProperties
                                        }
                                    >
                                        <div className="size-full bg-[#fcfcfd]">
                                            <div
                                                className="relative flex size-full flex-col justify-between p-1"
                                                style={{ opacity: '0.25' } as React.CSSProperties}
                                            >
                                                <div className="flex justify-between text-[8px] leading-none text-[#8b8d98]">
                                                    <span>{'BOOST'}</span>
                                                    <span>{'CLOUD CLI'}</span>
                                                </div>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 32 32"
                                                    strokeWidth="0.5"
                                                    className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 fill-(--fill) stroke-(--stroke)"
                                                >
                                                    <path
                                                        className="fill-(--fill-muted)"
                                                        d="M21 23.5H11V13.5H21V23.5Z"
                                                    ></path>
                                                    <path d="M21 8.5H11L11 23.4999H21L21 8.5ZM26 28.5H6V3.5H26V28.5Z"></path>
                                                </svg>
                                                <div className="flex items-end justify-between">
                                                    <span className="text-[10px] leading-none text-[#60646c] uppercase">
                                                        {'OpenCode'}
                                                    </span>
                                                    <div className="grid grid-cols-2 gap-[2px]">
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '0s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.6666666666666665s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-0.6666666666666666s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1.3333333333333333s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                        <div className="relative size-[3px] rounded-full">
                                                            <div
                                                                className="absolute inset-0 rounded-full bg-[#0057ff] [--from-opacity:0.1] [--from-scale:1] [animation-delay:var(--delay)] [animation-duration:var(--duration)] [animation-timing-function:ease-out] motion-safe:animate-ping [animation-play-state:var(--play-state,running)]!"
                                                                style={
                                                                    {
                                                                        '--duration': '2s',
                                                                        '--delay': '-1s',
                                                                    } as React.CSSProperties
                                                                }
                                                            ></div>
                                                            <div className="absolute inset-0 rounded-full bg-[#8b8d98] transition-opacity delay-300 duration-500"></div>
                                                        </div>
                                                    </div>
                                                </div>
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
                        <strong>{'Live in under 60 seconds.'}</strong>
                        {' Connect your repo and deploy. Unlimited apps, environments, and users.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div
                            className="size-full mask-r-from-80% mask-b-from-70% mask-b-to-90% pt-6 pl-(--padding-x) select-none"
                            aria-hidden="true"
                        >
                            <div className="flex w-[582px] flex-col gap-4 [font-feature-settings:normal] text-sm">
                                <div className="flex gap-4">
                                    <div className="w-[184px] shrink-0">
                                        <div
                                            className="flex h-10 w-full items-center gap-2 rounded-md border px-[11px] text-left text-sm/6 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg:first-child]:text-[rgba(0,8,48,0.27)] [&>svg:first-child_*]:[stroke-width:1.5px] [&>svg:first-child_*]:[vector-effect:non-scaling-stroke] text-[#1C2024] border-[rgba(0,6,46,0.2)] bg-white hover:border-[rgba(0,6,46,0.3)] transition-[border-color,background-color,box-shadow] duration-200"
                                            style={
                                                {
                                                    boxShadow:
                                                        '0px 1px 2px 0px rgba(0,0,0,0.06), 0px 0px 1px 0px rgba(0,0,0,0.03)',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <span className="flex">
                                                <svg
                                                    viewBox="-2 -2 20 20"
                                                    fill="none"
                                                    aria-hidden="true"
                                                    className="size-5 shrink-0 overflow-visible"
                                                >
                                                    <g
                                                        style={
                                                            {
                                                                filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.06))',
                                                            } as React.CSSProperties
                                                        }
                                                    >
                                                        <circle cx="8" cy="8" r="10" fill="white"></circle>
                                                        <circle
                                                            cx="8"
                                                            cy="8"
                                                            r="10.5"
                                                            stroke="#012139"
                                                            strokeOpacity="0.13"
                                                        ></circle>
                                                    </g>
                                                    <path
                                                        d="M8.00662 0C3.57917 0 0 3.60555 0 8.06611C0 11.6317 2.29329 14.6498 5.4747 15.7181C5.87246 15.7984 6.01816 15.5445 6.01816 15.331C6.01816 15.144 6.00505 14.503 6.00505 13.8352C3.7778 14.316 3.31399 12.8736 3.31399 12.8736C2.95606 11.9388 2.42572 11.6985 2.42572 11.6985C1.69674 11.2044 2.47882 11.2044 2.47882 11.2044C3.28744 11.2578 3.71175 12.0324 3.71175 12.0324C4.42745 13.2609 5.58074 12.9138 6.04471 12.7001C6.11092 12.1792 6.32315 11.8187 6.5485 11.6184C4.77211 11.4314 2.90313 10.737 2.90313 7.63869C2.90313 6.7573 3.22107 6.03619 3.72486 5.47536C3.64538 5.27509 3.36693 4.44696 3.80451 3.33858C3.80451 3.33858 4.48055 3.12487 6.00488 4.16654C6.6575 3.98998 7.33054 3.90016 8.00662 3.8994C8.68266 3.8994 9.37181 3.99299 10.0082 4.16654C11.5327 3.12487 12.2087 3.33858 12.2087 3.33858C12.6463 4.44696 12.3677 5.27509 12.2882 5.47536C12.8053 6.03619 13.1101 6.7573 13.1101 7.63869C13.1101 10.737 11.2411 11.418 9.45146 11.6184C9.74318 11.8721 9.99492 12.3528 9.99492 13.114C9.99492 14.1957 9.98181 15.0638 9.98181 15.3308C9.98181 15.5445 10.1277 15.7984 10.5253 15.7182C13.7067 14.6497 16 11.6317 16 8.06611C16.0131 3.60555 12.4208 0 8.00662 0Z"
                                                        fill="#00111E"
                                                        fillOpacity="0.47"
                                                        fillRule="evenodd"
                                                        clipRule="evenodd"
                                                    ></path>
                                                </svg>
                                            </span>
                                            <span className="min-w-0 flex-1 truncate">{'alex_debecker'}</span>
                                            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                                <path
                                                    d="M6.66667 8.33333L10 11.6667L13.3333 8.33333"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    stroke="#00051D"
                                                    strokeOpacity="0.454902"
                                                ></path>
                                            </svg>
                                        </div>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <div
                                            className="flex h-10 w-full items-center gap-2 rounded-md border px-[11px] text-left text-sm/6 [&>svg]:size-5 [&>svg]:shrink-0 [&>svg:first-child]:text-[rgba(0,8,48,0.27)] [&>svg:first-child_*]:[stroke-width:1.5px] [&>svg:first-child_*]:[vector-effect:non-scaling-stroke] text-[#1C2024] border-[rgba(0,6,46,0.2)] bg-white hover:border-[rgba(0,6,46,0.3)] transition-[border-color,background-color,box-shadow] duration-200"
                                            style={
                                                {
                                                    boxShadow:
                                                        '0px 1px 2px 0px rgba(0,0,0,0.06), 0px 0px 1px 0px rgba(0,0,0,0.03)',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                                                <path
                                                    d="m16.667 16.667-3.228-3.228m0 0a6.042 6.042 0 1 0-8.545-8.545 6.042 6.042 0 0 0 8.545 8.545"
                                                    stroke="#8B8D98"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                ></path>
                                            </svg>
                                            <span className="min-w-0 flex-1 truncate">
                                                <span className="text-[#8B8D98]">{'Search repositories'}</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-col rounded-lg bg-white p-1 shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1),0px_1px_3px_0px_rgba(0,0,0,0.1),0px_0px_0px_1px_#CDCED6]">
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span
                                            style={{ backgroundColor: '#FF2D20' } as React.CSSProperties}
                                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                                        >
                                            <svg
                                                viewBox="0 0 50 52"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                                className="h-3/5 w-3/5"
                                            >
                                                <path
                                                    d="M49.626 11.564a.8.8 0 0 1 .028.209v10.972a.8.8 0 0 1-.402.694l-9.209 5.302V39.25c0 .286-.152.55-.4.694L20.42 51.01c-.044.025-.092.041-.14.058-.018.006-.035.017-.054.022a.8.8 0 0 1-.41 0c-.022-.006-.042-.018-.063-.026-.044-.016-.09-.03-.132-.054L.402 39.944A.8.8 0 0 1 0 39.25V6.334q0-.108.028-.21c.006-.023.02-.044.028-.067.015-.042.029-.085.051-.124.015-.026.037-.047.055-.071q.033-.05.071-.093c.023-.023.053-.04.079-.06.029-.024.055-.05.088-.069h.001l9.61-5.533a.8.8 0 0 1 .8 0l9.61 5.533h.002q.046.032.088.068c.026.02.055.038.078.06.028.029.048.062.072.094.017.024.04.045.054.071.023.04.036.082.052.124.008.023.022.044.028.068a.8.8 0 0 1 .028.209v20.559l8.008-4.611v-10.51q0-.106.028-.208c.007-.024.02-.045.028-.068.016-.042.03-.085.052-.124.015-.026.037-.047.054-.071.024-.032.044-.065.072-.093.023-.023.052-.04.078-.06.03-.024.056-.05.088-.069h.001l9.611-5.533a.8.8 0 0 1 .8 0l9.61 5.533c.034.02.06.045.09.068.025.02.054.038.077.06.028.029.048.062.072.094.018.024.04.045.054.071.023.039.036.082.052.124.009.023.022.044.028.068m-1.574 10.718v-9.124l-3.363 1.936-4.646 2.675v9.124zm-9.61 16.505v-9.13l-4.57 2.61-13.05 7.448v9.216zM1.602 7.719v31.068L19.22 48.93v-9.214l-9.204-5.209-.003-.002-.004-.002c-.031-.018-.057-.044-.086-.066-.025-.02-.054-.036-.076-.058l-.002-.003c-.026-.025-.044-.056-.066-.084-.02-.027-.044-.05-.06-.078l-.001-.003c-.018-.03-.029-.066-.042-.1-.013-.03-.03-.058-.038-.09v-.001c-.01-.038-.012-.078-.016-.117-.004-.03-.012-.06-.012-.09V12.33L4.965 9.654zm8.81-5.994L2.405 6.334l8.005 4.609 8.006-4.61-8.006-4.608zm4.164 28.764 4.645-2.674V7.719l-3.363 1.936-4.646 2.675v20.096zM39.243 7.164l-8.006 4.609 8.006 4.609 8.005-4.61zm-.801 10.605-4.646-2.675-3.363-1.936v9.124l4.645 2.674 3.364 1.937zM20.02 38.33l11.743-6.704 5.87-3.35-8-4.606-9.211 5.303-8.395 4.833z"
                                                    fill="#fff"
                                                    fillRule="evenodd"
                                                    clipRule="evenodd"
                                                    stroke="#fff"
                                                    strokeWidth="0.5"
                                                    vector-effect="non-scaling-stroke"
                                                ></path>
                                            </svg>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'beep'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'2 hours ago'}</span>
                                    </div>
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span
                                            style={{ backgroundColor: '#000' } as React.CSSProperties}
                                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                                className="h-3/5 w-3/5"
                                            >
                                                <path
                                                    d="M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533 1.6 2.061V7.2h-1.6z"
                                                    fill="#fff"
                                                ></path>
                                            </svg>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'phoenix'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'4 hours ago'}</span>
                                    </div>
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span className="relative size-5 shrink-0">
                                            <span
                                                style={{ backgroundColor: '#00ACD7' } as React.CSSProperties}
                                                className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute top-0 left-0 size-3.5"
                                            >
                                                <svg
                                                    viewBox="0 0 100 100"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    aria-hidden="true"
                                                    className="h-4/5 w-4/5"
                                                >
                                                    <path
                                                        d="M7.547 42.313c-.195 0-.244-.098-.146-.244l1.022-1.314c.097-.146.34-.244.536-.244H26.34c.195 0 .244.146.146.293l-.827 1.265c-.098.146-.341.293-.487.293zm-7.352 4.48c-.195 0-.244-.098-.146-.244l1.022-1.315c.098-.146.341-.243.536-.243h22.202c.194 0 .292.146.243.292l-.39 1.168c-.048.195-.243.293-.438.293zm11.782 4.479c-.194 0-.243-.146-.146-.292l.682-1.218c.097-.146.292-.292.487-.292h9.738c.194 0 .292.146.292.34l-.098 1.17c0 .194-.194.34-.34.34zm50.539-9.835c-3.067.779-5.161 1.363-8.18 2.142-.73.195-.779.243-1.412-.487-.73-.828-1.266-1.363-2.288-1.85-3.067-1.51-6.037-1.071-8.813.73-3.31 2.142-5.014 5.307-4.966 9.25.049 3.896 2.727 7.11 6.573 7.645 3.31.438 6.086-.73 8.277-3.213.438-.536.828-1.12 1.315-1.802h-9.397c-1.023 0-1.266-.633-.925-1.46.633-1.51 1.801-4.042 2.483-5.308.146-.292.487-.779 1.217-.779h17.723c-.098 1.315-.098 2.63-.293 3.944-.535 3.506-1.85 6.72-3.992 9.543-3.505 4.626-8.082 7.498-13.876 8.277-4.772.633-9.202-.292-13.097-3.213-3.603-2.727-5.648-6.33-6.184-10.81-.633-5.306.925-10.078 4.139-14.265 3.457-4.528 8.033-7.4 13.633-8.423 4.576-.828 8.958-.292 12.902 2.386 2.58 1.704 4.43 4.04 5.648 6.865.292.438.097.681-.487.828"
                                                        fill="#fff"
                                                    ></path>
                                                    <path
                                                        d="M78.632 68.361c-4.43-.097-8.472-1.363-11.88-4.284-2.873-2.483-4.674-5.648-5.258-9.397-.877-5.502.632-10.37 3.943-14.704 3.555-4.674 7.84-7.109 13.633-8.131 4.966-.876 9.64-.39 13.876 2.483 3.847 2.63 6.232 6.183 6.865 10.858.828 6.572-1.07 11.928-5.599 16.505-3.213 3.262-7.157 5.307-11.685 6.232-1.315.243-2.63.292-3.895.438m11.588-19.67c-.05-.633-.05-1.12-.146-1.607-.877-4.82-5.308-7.546-9.933-6.475-4.528 1.022-7.45 3.895-8.52 8.472-.877 3.797.973 7.644 4.479 9.202 2.678 1.168 5.356 1.022 7.936-.292 3.847-1.997 5.94-5.113 6.184-9.3"
                                                        fill="#fff"
                                                    ></path>
                                                </svg>
                                            </span>
                                            <span
                                                style={{ backgroundColor: '#000' } as React.CSSProperties}
                                                className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full absolute right-0 bottom-0 size-3.5 ring-[1.5px] ring-white"
                                            >
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    aria-hidden="true"
                                                    className="h-3/5 w-3/5"
                                                >
                                                    <path
                                                        d="M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533 1.6 2.061V7.2h-1.6z"
                                                        fill="#fff"
                                                    ></path>
                                                </svg>
                                            </span>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'latterly'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'a day ago'}</span>
                                    </div>
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span
                                            style={{ backgroundColor: '#387eb8' } as React.CSSProperties}
                                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                                className="h-1/2 w-1/2"
                                            >
                                                <path
                                                    d="m14.25.18.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
                                                    fill="#fff"
                                                ></path>
                                            </svg>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'orion'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'a day ago'}</span>
                                    </div>
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span
                                            style={{ backgroundColor: '#00DC82' } as React.CSSProperties}
                                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                                        >
                                            <svg
                                                viewBox="0 0 61 40"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                                className="h-3/5 w-3/5"
                                            >
                                                <path
                                                    d="M33.997 39.539h22.528c.715 0 1.418-.183 2.038-.53a4 4 0 0 0 1.492-1.447 3.86 3.86 0 0 0 .545-1.977 3.86 3.86 0 0 0-.547-1.977L44.923 8.19a4 4 0 0 0-1.49-1.447 4.2 4.2 0 0 0-2.038-.53c-.716 0-1.418.183-2.038.53a4 4 0 0 0-1.492 1.447l-3.868 6.504-7.563-12.718A4 4 0 0 0 24.942.53 4.2 4.2 0 0 0 22.904 0c-.716 0-1.419.183-2.039.53a4 4 0 0 0-1.492 1.446L.547 33.608A3.86 3.86 0 0 0 0 35.585c0 .694.188 1.376.545 1.977s.873 1.1 1.492 1.447c.62.347 1.323.53 2.038.53h14.141c5.603 0 9.735-2.387 12.578-7.044l6.902-11.596 3.698-6.205 11.096 18.64H37.695zm-16.011-6.212-9.869-.002L22.91 8.474l7.381 12.425-4.942 8.305c-1.888 3.022-4.033 4.123-7.363 4.123"
                                                    fill="#fff"
                                                ></path>
                                            </svg>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'cumulus'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'3 days ago'}</span>
                                    </div>
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span
                                            style={{ backgroundColor: '#c00' } as React.CSSProperties}
                                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                                        >
                                            <svg
                                                viewBox="0 0 122.88 75.42"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                                className="h-2/3 w-2/3"
                                            >
                                                <path
                                                    d="M3.79 75.42h42.8S38.41 38.09 65.5 22.97c5.91-2.87 24.71-13.6 55.48 9.16.98-.81 1.9-1.46 1.9-1.46S94.71 2.55 63.34 5.69C47.52 7.1 28.12 21.46 16.74 40.42 5.54 59.08 3.84 74.92 3.79 75.41zm44.43-10.84c.11 2.87.38 5.2.65 6.83l6.5 2.33c-.49-2.11-.98-4.5-1.3-7.04zM8.94 49.3l-6.23-2.28C1.68 49.35.54 52.06 0 53.52l6.23 2.28c.7-1.84 1.84-4.49 2.71-6.5M25.3 25.09l-3.85-3.36a95 95 0 0 0-4.01 4.06l4.17 3.58c1.15-1.47 2.39-2.93 3.69-4.28m23.73 25.73 4.39 3.47c.22-2.11.6-4.23 1.14-6.34l-3.9-3.09c-.71 2.01-1.19 4.01-1.63 5.96m7.86-17.45 2.6 3.9c.92-1.35 2-2.6 3.2-3.85l-2.44-3.68a30 30 0 0 0-3.36 3.63M45.78 8.99l-2.44-3.74c-1.35.7-2.76 1.46-4.23 2.33l2.49 3.79c1.42-.86 2.77-1.67 4.18-2.38m24.6 14.25 1.25 3.74c1.57-.76 3.14-1.41 4.71-1.9l-1.19-3.58c-1.84.55-3.42 1.15-4.77 1.74M67.78 3.3h.54L67.24 0c-1.68 0-3.41.11-5.2.33l1.03 3.2c1.57-.17 3.14-.23 4.71-.23m20.05 16.91-.22 3.41c1.79.05 3.58.27 5.36.65l.22-3.36c-1.84-.38-3.63-.59-5.36-.7m5.14-11.49.22-3.63c-.49-.27-1.84-.92-5.26-1.9l-.22 3.58c1.79.6 3.53 1.25 5.26 1.95"
                                                    fill="#fff"
                                                    fillRule="evenodd"
                                                    clipRule="evenodd"
                                                ></path>
                                            </svg>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'nebula'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'a month ago'}</span>
                                    </div>
                                    <div className="flex h-10 items-center gap-2 rounded-md px-2 transition-[background-color] duration-150 ease-out hover:bg-[#F9F9FB]">
                                        <span
                                            style={{ backgroundColor: '#000' } as React.CSSProperties}
                                            className="inline-flex aspect-square shrink-0 items-center justify-center rounded-full size-5"
                                        >
                                            <svg
                                                viewBox="0 0 100 100"
                                                xmlns="http://www.w3.org/2000/svg"
                                                aria-hidden="true"
                                                className="h-3/5 w-3/5"
                                            >
                                                <path
                                                    d="M100 77.484c-3.637.926-5.887.04-7.906-2.992l-14.356-19.86-2.074-2.75L58.898 74.56c-1.918 2.73-3.925 3.918-7.5 2.949l21.47-28.817-19.99-26.03c3.438-.669 5.813-.329 7.923 2.75L75.69 45.52l15-20c1.922-2.73 3.989-3.766 7.438-2.762l-7.75 10.277-10.5 13.672c-1.25 1.563-1.078 2.629.07 4.14ZM.023 48.211l1.758-8.64c4.782-17.094 24.375-24.196 37.887-13.633 7.898 6.21 9.86 15 9.469 24.843H4.625C3.957 68.5 16.711 79.195 32.969 73.738c5.703-1.918 9.062-6.383 10.742-11.968.855-2.801 2.266-3.239 4.898-2.438-1.343 6.988-4.375 12.824-10.78 16.477-9.571 5.468-23.235 3.699-30.423-3.899-4.281-4.41-6.05-9.996-6.843-15.972-.125-.989-.375-1.93-.563-2.876q.024-2.425.023-4.851m4.684-1.188H44.93c-.262-12.812-8.239-21.914-19.14-21.992-11.97-.093-20.563 8.79-21.083 21.992m0 0"
                                                    fill="#fff"
                                                    stroke="#fff"
                                                    strokeWidth="0.5"
                                                    vector-effect="non-scaling-stroke"
                                                ></path>
                                            </svg>
                                        </span>
                                        <span className="font-medium text-[#1C2024]">{'swipple'}</span>
                                        <span className="text-[13px] text-[#60646C]">{'2 months ago'}</span>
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
