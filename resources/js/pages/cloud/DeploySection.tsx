import { useEffect, useRef, useState } from 'react';

import NumberFlow from '@number-flow/react';

const REGION_COUNT = 4;
const FLEX_HOURS = [4, 10, 20, 30, 60, 120, 240, 480, 720];
const FLEX_HOURLY_RATE = 0.008928576;
const FLEX_MONTHLY_PRICE = 6;
const FLEX_HOURS_CAP = 672;
const PRO_SIZES: Array<{ ram: string; vcpu: number; price: number }> = [
    { ram: '4 GiB', vcpu: 1, price: 32 },
    { ram: '8 GiB', vcpu: 2, price: 64 },
    { ram: '16 GiB', vcpu: 4, price: 128 },
    { ram: '32 GiB', vcpu: 8, price: 256 },
];
const FLEX_TAB_ACTIVE =
    'grid h-8 items-center rounded-md px-3 bg-white font-medium text-[#1C2024] shadow-[0px_0px_0px_1px_rgba(0,6,46,0.2),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_1px_2px_0px_rgba(0,0,0,0.06)]';
const FLEX_TAB_INACTIVE = 'grid h-8 items-center rounded-md px-3 text-[#60646C] hover:text-[#1C2024]';
const SWITCH_TRACK_ON = 'absolute top-1.5 h-2 rounded-full left-0 w-8 bg-[#006AFF] shadow-[0px_0px_0px_1px_#187AC3]';
const SWITCH_TRACK_OFF =
    'absolute top-1.5 h-2 rounded-full left-[7px] w-[31px] bg-[#F9F9FB] shadow-[inset_0px_0px_0px_1px_rgba(0,0,47,0.15)]';
const SWITCH_KNOB_BASE =
    'absolute top-0 left-0 flex size-5 items-center justify-center rounded-full bg-white shadow-[0px_0px_0px_1px_rgba(0,26,51,0.16),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_1px_2px_0px_rgba(0,0,0,0.06)] transition-transform duration-150 ease-out';

export function DeploySection() {
    const rootRef = useRef<HTMLElement>(null);
    const [priceValue, setPriceValue] = useState(FLEX_HOURLY_RATE * FLEX_HOURS[0]);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const cleanups: Array<() => void> = [];
        const on = (el: Element, ev: string, fn: (e: Event) => void) => {
            el.addEventListener(ev, fn as EventListener);
            cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
        };

        // Region tabs (auto-advance while visible, like the original)
        const regionBtns = [...root.querySelectorAll<HTMLElement>('[data-region-tab]')];
        const regionLabelSpans = regionBtns[0]?.parentElement?.parentElement
            ? [
                  ...regionBtns[0].parentElement.parentElement.querySelectorAll<HTMLElement>(
                      ':scope > div.relative > span',
                  ),
              ].filter((s) => s.textContent?.replace('\u00a0', '').trim())
            : [];
        let setGlobeRegion: ((index: number) => void) | null = null;
        let regionHovered = false;
        let regionInView = true;
        const setRegion = (index: number) => {
            regionBtns.forEach((b, i) => {
                b.setAttribute('aria-selected', String(i === index));
                const tick = b.firstElementChild as HTMLElement | undefined;
                if (tick) {
                    tick.style.setProperty('--scale', String(0.4 + 0.6 / (Math.abs(index - i) + 1)));
                    tick.classList.toggle('bg-cloud', i === index);
                    tick.classList.toggle('bg-slate-light-6', i !== index);
                    tick.classList.toggle('hover:bg-slate-light-7', i !== index);
                }
            });
            regionLabelSpans.forEach((s, i) => {
                const active = i === index;
                s.classList.toggle('opacity-0', !active);
                s.classList.toggle('translate-y-0.5', !active);
                if (active) s.removeAttribute('inert');
                else s.setAttribute('inert', '');
            });
            setGlobeRegion?.(index);
        };
        let regionTimer = window.setInterval(() => {
            if (regionHovered || !regionInView || document.hidden) return;
            const current = regionBtns.findIndex((b) => b.getAttribute('aria-selected') === 'true');
            setRegion((current + 1) % REGION_COUNT);
        }, 3000);
        cleanups.push(() => window.clearInterval(regionTimer));
        regionBtns.forEach((btn, i) =>
            on(btn, 'click', () => {
                setRegion(i);
                window.clearInterval(regionTimer);
                regionTimer = window.setInterval(() => {
                    if (regionHovered || !regionInView || document.hidden) return;
                    const current = regionBtns.findIndex((b) => b.getAttribute('aria-selected') === 'true');
                    setRegion((current + 1) % REGION_COUNT);
                }, 3000);
            }),
        );
        on(root, 'mouseenter', () => {
            regionHovered = true;
        });
        on(root, 'mouseleave', () => {
            regionHovered = false;
        });
        const rio = new IntersectionObserver(
            ([entry]) => {
                regionInView = entry.isIntersecting;
            },
            { threshold: 0.2 },
        );
        rio.observe(root);
        cleanups.push(() => rio.disconnect());

        // --- Dot globe (original: fibonacci-sphere dots sampled from landmask, damped rotation to region) ---
        const globeCanvas = root.querySelector<HTMLCanvasElement>('canvas');
        if (globeCanvas) {
            const GLOBE_REGIONS = [
                { center: { lat: 39, lon: -98 }, maskColor: [255, 0, 0] },
                { center: { lat: 62, lon: -96 }, maskColor: [0, 255, 0] },
                { center: { lat: 54, lon: 25 }, maskColor: [0, 0, 255] },
                { center: { lat: 20, lon: 124 }, maskColor: [255, 0, 255] },
            ];
            const LOOK_AT_OFFSET = { lat: -28, lon: 0 };
            const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const gctx = globeCanvas.getContext('2d');
            let points: Array<{ x: number; y: number; z: number; r: number }> = [];
            let phi = 0;
            let theta = 0;
            let targetPhi: number | null = null;
            let targetTheta: number | null = null;
            let activeRegion = -1;
            let prevRegion = -1;
            let blendStart = Number.NEGATIVE_INFINITY;
            let raf = 0;
            let running = false;
            let globeVisible = false;
            let lastT = 0;
            let destroyed = false;
            const wrapPi = (a: number) => ((((a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
            const drawGlobe = () => {
                if (!gctx || !points.length || !globeCanvas.width || !globeCanvas.height) return;
                const w = globeCanvas.width;
                const h = globeCanvas.height;
                gctx.clearRect(0, 0, w, h);
                const blend = activeRegion < 0 ? 1 : Math.min(1, Math.max(0, (performance.now() - blendStart) / 400));
                const mixColor = (t: number) =>
                    `rgb(${Math.round(186 * (1 - t))},${Math.round(186 + (106 - 186) * t)},${Math.round(199 + (255 - 199) * t)})`;
                const cosPhi = Math.cos(phi);
                const sinPhi = Math.sin(phi);
                const cosTheta = Math.cos(theta);
                const sinTheta = Math.sin(theta);
                const radius = h / 2;
                const dotR = 1.25 * (window.devicePixelRatio || 1);
                const renderPass = (color: string, include: (r: number) => boolean) => {
                    gctx.fillStyle = color;
                    gctx.beginPath();
                    let any = false;
                    for (const p of points) {
                        if (!include(p.r)) continue;
                        const x1 = cosPhi * p.x + sinPhi * p.z;
                        const z1 = cosPhi * p.z - sinPhi * p.x;
                        const y2 = cosTheta * p.y - sinTheta * z1;
                        const z2 = cosTheta * z1 + sinTheta * p.y;
                        if (z2 < 0) continue;
                        const sx = w / 2 + x1 * radius;
                        const sy = h / 2 - y2 * radius;
                        gctx.moveTo(sx + dotR, sy);
                        gctx.arc(sx, sy, dotR, 0, Math.PI * 2);
                        any = true;
                    }
                    if (any) gctx.fill();
                };
                if (prevRegion >= 0 && prevRegion !== activeRegion)
                    renderPass(mixColor(1 - blend), (r) => r === prevRegion);
                if (activeRegion >= 0) renderPass(mixColor(blend), (r) => r === activeRegion);
                renderPass(mixColor(0), (r) => r !== prevRegion && r !== activeRegion);
            };
            const globeLoop = (now: number) => {
                if (destroyed || !globeVisible) {
                    running = false;
                    return;
                }
                const dt = Math.min(0.1, Math.max(0, (now - lastT) / 1000));
                lastT = now;
                let settled = true;
                if (targetPhi !== null && targetTheta !== null) {
                    const k = 1 - Math.exp(-4 * dt);
                    const dPhi = wrapPi(targetPhi - phi);
                    const dTheta = targetTheta - theta;
                    phi += dPhi * k;
                    theta += dTheta * k;
                    if (Math.abs(dPhi) > 1e-3 || Math.abs(dTheta) > 1e-3) settled = false;
                    else {
                        phi += wrapPi(targetPhi - phi);
                        theta = targetTheta;
                    }
                } else {
                    phi += 0.12 * dt;
                    settled = false;
                }
                drawGlobe();
                if (!settled || performance.now() - blendStart < 400) raf = requestAnimationFrame(globeLoop);
                else running = false;
            };
            const kickGlobe = () => {
                if (running || destroyed || !globeVisible) return;
                running = true;
                lastT = performance.now();
                raf = requestAnimationFrame(globeLoop);
            };
            const resizeGlobe = () => {
                const rect = globeCanvas.getBoundingClientRect();
                const dpr = window.devicePixelRatio || 1;
                const w = Math.max(1, Math.round(rect.width * dpr));
                const h = Math.max(1, Math.round(rect.height * dpr));
                if (globeCanvas.width !== w || globeCanvas.height !== h) {
                    globeCanvas.width = w;
                    globeCanvas.height = h;
                }
                drawGlobe();
            };
            const applyGlobeRegion = (index: number) => {
                prevRegion = activeRegion;
                activeRegion = index;
                blendStart = performance.now();
                const c = GLOBE_REGIONS[index].center;
                targetPhi = (3 * Math.PI) / 2 - ((c.lon + LOOK_AT_OFFSET.lon) * Math.PI) / 180;
                targetTheta = ((c.lat + LOOK_AT_OFFSET.lat) * Math.PI) / 180;
                if (reducedMotion) {
                    phi = targetPhi;
                    theta = targetTheta;
                }
                kickGlobe();
            };
            setGlobeRegion = applyGlobeRegion;
            void (async () => {
                try {
                    const img = new Image();
                    img.src = '/images/cloud/globe/globe-mask.png';
                    await img.decode();
                    const maskCanvas = document.createElement('canvas');
                    maskCanvas.width = img.width;
                    maskCanvas.height = img.height;
                    const mctx = maskCanvas.getContext('2d');
                    if (!mctx || destroyed) return;
                    mctx.drawImage(img, 0, 0);
                    const data = mctx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);
                    const regionByColor = new Map(
                        GLOBE_REGIONS.map(
                            (r, i) => [(r.maskColor[0] << 16) | (r.maskColor[1] << 8) | r.maskColor[2], i] as const,
                        ),
                    );
                    const SAMPLES = 9000;
                    const GOLDEN = Math.PI * (3 - Math.sqrt(5));
                    const frac = (v: number) => ((v % 1) + 1) % 1;
                    const pts: Array<{ x: number; y: number; z: number; r: number }> = [];
                    for (let e = 0; e < SAMPLES; e++) {
                        const y = 1 - 2 * ((e + 0.5) / SAMPLES);
                        const lat = Math.asin(y);
                        const lon = (e * GOLDEN) % (2 * Math.PI);
                        const ix = Math.floor(frac((lon - Math.PI) / (2 * Math.PI)) * data.width);
                        const iy = Math.floor(frac(-(lat / Math.PI + 0.5)) * data.height);
                        const di = (iy * data.width + ix) * 4;
                        if (data.data[di + 3] < 128) continue;
                        const f = Math.cos(lat);
                        const key = (data.data[di] << 16) | (data.data[di + 1] << 8) | data.data[di + 2];
                        pts.push({
                            x: f * Math.cos(lon),
                            y,
                            z: -f * Math.sin(lon),
                            r: regionByColor.get(key) ?? -1,
                        });
                    }
                    points = pts;
                    if (destroyed) return;
                    const current = regionBtns.findIndex((b) => b.getAttribute('aria-selected') === 'true');
                    applyGlobeRegion(current >= 0 ? current : 0);
                    resizeGlobe();
                    kickGlobe();
                } catch {
                    // Mask failed to load: leave the canvas blank, like the original fallback.
                }
            })();
            const globeRo = new ResizeObserver(() => {
                resizeGlobe();
                kickGlobe();
            });
            globeRo.observe(globeCanvas.parentElement ?? globeCanvas);
            const globeIo = new IntersectionObserver(
                ([entry]) => {
                    globeVisible = entry.isIntersecting;
                    if (globeVisible) {
                        resizeGlobe();
                        kickGlobe();
                    }
                },
                { threshold: 0 },
            );
            globeIo.observe(globeCanvas);
            cleanups.push(() => {
                destroyed = true;
                cancelAnimationFrame(raf);
                globeRo.disconnect();
                globeIo.disconnect();
            });
        }

        // Pricing calculator
        const calc = root
            .querySelector<HTMLElement>('[data-calc-switch]')
            ?.closest('div[class*="max-w-"]') as HTMLElement | null;
        const scope = calc ?? root;
        const flexTab = scope.querySelector<HTMLElement>('[data-calc-tab="flex"]');
        const proTab = scope.querySelector<HTMLElement>('[data-calc-tab="pro"]');
        const switchBtn = scope.querySelector<HTMLElement>('[data-calc-switch]');
        const labelEl = scope.querySelector<HTMLElement>('[data-calc-label]');
        const valueEl = scope.querySelector<HTMLElement>('[data-calc-value]');
        const stepBtns = [...scope.querySelectorAll<HTMLButtonElement>('button')].filter((b) =>
            /^(Decrease|Increase)/.test(b.getAttribute('aria-label') || ''),
        );
        const minusBtn = stepBtns[0];
        const plusBtn = stepBtns[1];
        const stepperBox = minusBtn?.parentElement as HTMLElement | null;
        let mode: 'flex' | 'pro' = 'flex';
        let scaleToZero = true;
        let hoursIdx = 0;
        let proIdx = 0;
        const renderCalc = () => {
            flexTab?.setAttribute('aria-selected', String(mode === 'flex'));
            proTab?.setAttribute('aria-selected', String(mode === 'pro'));
            flexTab!.className = mode === 'flex' ? FLEX_TAB_ACTIVE : FLEX_TAB_INACTIVE;
            proTab!.className = mode === 'pro' ? FLEX_TAB_ACTIVE : FLEX_TAB_INACTIVE;
            const isOn = scaleToZero && mode === 'flex';
            if (switchBtn) {
                switchBtn.setAttribute('aria-checked', String(isOn));
                switchBtn.toggleAttribute('disabled', mode !== 'flex');
                const track = switchBtn.children[0] as HTMLElement | undefined;
                const knob = switchBtn.children[1] as HTMLElement | undefined;
                if (track) track.className = isOn ? SWITCH_TRACK_ON : SWITCH_TRACK_OFF;
                if (knob) knob.className = SWITCH_KNOB_BASE + (isOn ? ' translate-x-[18px]' : '');
            }
            if (mode === 'flex') {
                const hours = FLEX_HOURS[hoursIdx];
                if (labelEl) labelEl.textContent = 'Awake hours';
                if (valueEl)
                    valueEl.innerHTML = `<span class="text-[#1C2024] tabular-nums">${hours}<span>h</span></span>/mo`;
                minusBtn?.setAttribute('aria-label', 'Decrease awake hours');
                plusBtn?.setAttribute('aria-label', 'Increase awake hours');
                if (minusBtn) minusBtn.disabled = hoursIdx === 0;
                if (plusBtn) plusBtn.disabled = hoursIdx === FLEX_HOURS.length - 1;
                stepperBox?.classList.remove('w-[188px]');
                stepperBox?.classList.add('w-[148px]');
                const price = scaleToZero ? FLEX_HOURLY_RATE * Math.min(hours, FLEX_HOURS_CAP) : FLEX_MONTHLY_PRICE;
                setPriceValue(price);
            } else {
                const size = PRO_SIZES[proIdx];
                if (labelEl) labelEl.textContent = 'Size';
                if (valueEl)
                    valueEl.innerHTML = `<span class="text-[#1C2024] tabular-nums">${size.ram}</span> · ${size.vcpu} vCPU`;
                minusBtn?.setAttribute('aria-label', 'Decrease compute size');
                plusBtn?.setAttribute('aria-label', 'Increase compute size');
                if (minusBtn) minusBtn.disabled = proIdx === 0;
                if (plusBtn) plusBtn.disabled = proIdx === PRO_SIZES.length - 1;
                stepperBox?.classList.remove('w-[148px]');
                stepperBox?.classList.add('w-[188px]');
                setPriceValue(size.price);
            }
        };
        if (flexTab)
            on(flexTab, 'click', () => {
                mode = 'flex';
                renderCalc();
            });
        if (proTab)
            on(proTab, 'click', () => {
                mode = 'pro';
                renderCalc();
            });
        if (switchBtn)
            on(switchBtn, 'click', () => {
                if (mode === 'flex') {
                    scaleToZero = !scaleToZero;
                    renderCalc();
                }
            });
        if (minusBtn)
            on(minusBtn, 'click', () => {
                if (mode === 'flex') hoursIdx = Math.max(0, hoursIdx - 1);
                else proIdx = Math.max(0, proIdx - 1);
                renderCalc();
            });
        if (plusBtn)
            on(plusBtn, 'click', () => {
                if (mode === 'flex') hoursIdx = Math.min(FLEX_HOURS.length - 1, hoursIdx + 1);
                else proIdx = Math.min(PRO_SIZES.length - 1, proIdx + 1);
                renderCalc();
            });
        renderCalc();

        // --- PR preview reveal (original: once in view, staggered blur-up) ---
        const previewSvg = [...root.querySelectorAll<SVGSVGElement>('svg')].find((s) =>
            s.textContent.includes('ben_tyrer'),
        );
        const previewGroups = previewSvg ? [...previewSvg.querySelectorAll(':scope > g > g')] : [];
        // Text pieces ship visibility:hidden with placeholder x positions; measure and lay them out like the original.
        if (previewSvg) {
            const hiddenGroups = [
                ...previewSvg.querySelectorAll<SVGGElement>(
                    'g[style*="visibility: hidden"], g[style*="visibility:hidden"]',
                ),
            ];
            const layoutPieces = () => {
                hiddenGroups.forEach((group) => {
                    let cursor = 70;
                    [...group.children].forEach((piece, i) => {
                        const text = piece.querySelector('text') as SVGTextElement | null;
                        if (!text) return;
                        const rect = piece.querySelector('rect');
                        const isCode = !!rect;
                        const len = text.getComputedTextLength();
                        const x = cursor + (i === 0 ? 0 : 4.5) + (isCode ? 6 : 0);
                        text.setAttribute('x', String(x));
                        if (rect) {
                            rect.setAttribute('x', String(x - 6));
                            rect.setAttribute('width', String(len + 12));
                        }
                        cursor = x + len + (isCode ? 6 : 0);
                    });
                    group.style.visibility = 'visible';
                });
            };
            layoutPieces();
            void document.fonts.ready.then(layoutPieces);
        }
        if (previewSvg && previewGroups.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const PREVIEW_DELAYS = [0, 0.6, 1.4, 2, 2.5, 3];
            previewGroups.forEach((g) => {
                g.animate([{ opacity: 0, transform: 'translateY(6px)', filter: 'blur(4px)' }], {
                    duration: 0,
                    fill: 'both',
                });
            });
            const pio = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting) return;
                    pio.disconnect();
                    previewGroups.forEach((g, i) => {
                        g.getAnimations().forEach((a) => a.cancel());
                        g.animate(
                            [
                                { opacity: 0, transform: 'translateY(6px)', filter: 'blur(4px)' },
                                { opacity: 1, transform: 'translateY(0px)', filter: 'blur(0px)' },
                            ],
                            {
                                duration: 500,
                                delay: (PREVIEW_DELAYS[i] ?? i * 0.5) * 1000,
                                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                                fill: 'both',
                            },
                        );
                    });
                },
                { threshold: 0.3 },
            );
            pio.observe(previewSvg);
            cleanups.push(() => {
                pio.disconnect();
                previewGroups.forEach((g) => g.getAnimations().forEach((a) => a.cancel()));
            });
        }

        return () => {
            cleanups.forEach((fn) => fn());
        };
    }, []);

    return (
        <section
            ref={rootRef}
            id="deploy"
            aria-labelledby="deploy-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-0 lg:pb-0"
        >
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 max-w-none">
                    <h2
                        id="deploy-title"
                        className="text-xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink block"
                    >
                        <span className="block text-2xl/[1.3] tracking-[-0.02em] text-balance">
                            {'App infrastructure that deploys, secures, and updates automatically.'}
                        </span>{' '}
                        <span className="mt-4 block max-w-[44rem] text-[17px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:text-current">
                            <strong className="font-medium text-ink">
                                {'No maintenance windows, no manual patching.'}
                            </strong>
                            {
                                ' Laravel Cloud deploys, secures, and updates your infrastructure, so you get more time back for building.'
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
                        <strong>{'Fully managed resources.'}</strong>
                        {
                            ' Launch databases, caches, storage, and WebSockets in one click, plus email with Resend and AI with Model Gateway.'
                        }
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) min-h-[22rem]"
                    >
                        <div className="relative size-full">
                            <div className="absolute inset-0 text-sm/5 tracking-normal flex flex-col items-center gap-2 px-0.5 pt-6">
                                <div
                                    className="pointer-events-auto flex w-full max-w-[328px] flex-col rounded-lg border border-black bg-[#111113] p-1"
                                    style={
                                        {
                                            boxShadow:
                                                '0px 36px 14px 0px rgba(0,0,0,0.02), 0px 20px 12px 0px rgba(0,0,0,0.08), 0px 9px 9px 0px rgba(0,0,0,0.13), 0px 2px 5px 0px rgba(0,0,0,0.15)',
                                        } as React.CSSProperties
                                    }
                                >
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/databases"
                                        target="_blank"
                                        className="rounded-sm px-3 py-2 bg-[#006AFF]"
                                    >
                                        <p className="flex items-center gap-2 font-medium text-white">
                                            <svg
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                aria-hidden="true"
                                                className="size-5 shrink-0"
                                            >
                                                <path
                                                    d="M16.875 10V8.125M16.875 8.125V5.79167C16.875 4.85824 16.875 4.39153 16.6933 4.03502C16.5336 3.72141 16.2786 3.46644 15.965 3.30666C15.6085 3.125 15.1417 3.125 14.2083 3.125H8.125M16.875 8.125H8.125M8.125 3.125H5.79167C4.85824 3.125 4.39153 3.125 4.03502 3.30666C3.72141 3.46644 3.46644 3.72141 3.30666 4.03502C3.125 4.39153 3.125 4.85824 3.125 5.79167V8.125M8.125 3.125V8.125M3.125 8.125V14.2083C3.125 15.1417 3.125 15.6085 3.30666 15.965C3.46644 16.2786 3.72141 16.5336 4.03502 16.6933C4.39153 16.875 4.85824 16.875 5.79167 16.875H8.125M3.125 8.125H8.125M8.125 16.875H10M8.125 16.875V8.125M17.7083 15.2083H15.2083M15.2083 15.2083H12.7083M15.2083 15.2083V12.7083M15.2083 15.2083V17.7083"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    stroke="white"
                                                ></path>
                                            </svg>
                                            {'Database'}
                                        </p>
                                    </a>
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/caches"
                                        target="_blank"
                                        className="rounded-sm px-3 py-2"
                                    >
                                        <p className="flex items-center gap-2 font-medium text-white">
                                            <svg
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                aria-hidden="true"
                                                className="size-5 shrink-0"
                                            >
                                                <path
                                                    d="M16.875 10V5.79167C16.875 4.85824 16.875 4.39153 16.6933 4.03502C16.5336 3.72141 16.2786 3.46644 15.965 3.30666C15.6085 3.125 15.1417 3.125 14.2083 3.125H5.79167C4.85824 3.125 4.39153 3.125 4.03502 3.30666C3.72141 3.46644 3.46644 3.72141 3.30666 4.03502C3.125 4.39153 3.125 4.85824 3.125 5.79167V14.2083C3.125 15.1417 3.125 15.6085 3.30666 15.965C3.46644 16.2786 3.72141 16.5336 4.03502 16.6933C4.39153 16.875 4.85824 16.875 5.79167 16.875H10M10.4167 6.66667L7.91667 10H12.0833L9.58333 13.3333M17.7083 15.2083H15.2083M15.2083 15.2083H12.7083M15.2083 15.2083V12.7083M15.2083 15.2083V17.7083"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    stroke="white"
                                                ></path>
                                            </svg>
                                            {'Cache'}
                                        </p>
                                    </a>
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/object-storage"
                                        target="_blank"
                                        className="rounded-sm px-3 py-2"
                                    >
                                        <p className="flex items-center gap-2 font-medium text-white">
                                            <svg
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                aria-hidden="true"
                                                className="size-5 shrink-0"
                                            >
                                                <path
                                                    d="M10 16.875H5.79167C4.85824 16.875 4.39153 16.875 4.03502 16.6933C3.72141 16.5336 3.46644 16.2786 3.30666 15.965C3.125 15.6085 3.125 15.1417 3.125 14.2083V11.2083M3.125 11.2083V5.79167C3.125 4.85824 3.125 4.39153 3.30666 4.03502C3.46644 3.72141 3.72141 3.46644 4.03502 3.30666C4.39153 3.125 4.85824 3.125 5.79167 3.125H8.0657C8.50417 3.125 8.92492 3.29777 9.23683 3.60586L9.95067 4.31081C10.2626 4.6189 10.6833 4.79167 11.1218 4.79167H14.2083C15.1417 4.79167 15.6085 4.79167 15.965 4.97332C16.2786 5.13311 16.5336 5.38807 16.6933 5.70168C16.875 6.0582 16.875 6.52491 16.875 7.45833V10M3.125 11.2083C3.125 10.2749 3.125 9.80817 3.30666 9.45167C3.46644 9.13808 3.72141 8.88308 4.03502 8.72333C4.39153 8.54167 4.85825 8.54167 5.79167 8.54167H14.2083C15.1417 8.54167 15.6085 8.54167 15.965 8.72333C16.2786 8.88308 16.5336 9.13808 16.6933 9.45167C16.7713 9.60475 16.8158 9.77808 16.8412 10M17.7083 15.2083H15.2083M15.2083 15.2083H12.7083M15.2083 15.2083V12.7083M15.2083 15.2083V17.7083"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    stroke="white"
                                                ></path>
                                            </svg>
                                            {'Bucket'}
                                        </p>
                                    </a>
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/websockets"
                                        target="_blank"
                                        className="rounded-sm px-3 py-2"
                                    >
                                        <p className="flex items-center gap-2 font-medium text-white">
                                            <svg
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                aria-hidden="true"
                                                className="size-5 shrink-0"
                                            >
                                                <path
                                                    d="M4.69667 16.1367C3.64778 15.0878 2.93349 13.7514 2.64411 12.2966C2.35472 10.8417 2.50326 9.33375 3.07092 7.96329C3.63857 6.59285 4.59987 5.42152 5.83323 4.59741C7.0666 3.7733 8.51667 3.33343 10 3.33343C11.4833 3.33343 12.9334 3.7733 14.1667 4.59741C15.4002 5.42152 16.3614 6.59285 16.9291 7.96329C17.3078 8.87758 17.5 9.85317 17.5 10.8333M7.05333 13.78C6.47072 13.1972 6.074 12.4548 5.91332 11.6466C5.75263 10.8384 5.83521 10.0007 6.15061 9.23942C6.46601 8.47808 7.00006 7.82741 7.68524 7.36962C8.37042 6.91182 9.176 6.66748 10 6.66748C10.8241 6.66748 11.6296 6.91182 12.3148 7.36962C12.9999 7.82741 13.534 8.47808 13.8494 9.23942C13.9516 9.48608 14.0293 9.74083 14.0823 10M10 16.875V11.6667M10 11.6667V10M10 11.6667C9.779 11.6667 9.567 11.5788 9.41075 11.4226C9.2545 11.2663 9.16667 11.0543 9.16667 10.8333C9.16667 10.6123 9.2545 10.4003 9.41075 10.2441C9.567 10.0878 9.779 10 10 10M10 11.6667C10.221 11.6667 10.433 11.5788 10.5893 11.4226C10.7455 11.2663 10.8333 11.0543 10.8333 10.8333C10.8333 10.6123 10.7455 10.4003 10.5893 10.2441C10.433 10.0878 10.221 10 10 10M17.7083 15.2083H15.2083M15.2083 15.2083H12.7083M15.2083 15.2083V12.7083M15.2083 15.2083V17.7083"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    stroke="white"
                                                ></path>
                                            </svg>
                                            {'WebSockets'}
                                        </p>
                                    </a>
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/email"
                                        target="_blank"
                                        className="rounded-sm px-3 py-2"
                                    >
                                        <p className="flex items-center gap-2 font-medium text-white">
                                            <svg
                                                viewBox="0 0 20 20"
                                                fill="none"
                                                aria-hidden="true"
                                                className="size-5 shrink-0"
                                            >
                                                <path
                                                    d="M10 15.625H5.79167C4.85824 15.625 4.39153 15.625 4.03502 15.4433C3.72141 15.2836 3.46644 15.0286 3.30666 14.715C3.125 14.3585 3.125 13.8917 3.125 12.9583V7.04167C3.125 6.10824 3.125 5.64153 3.30666 5.28502C3.46644 4.97141 3.72141 4.71644 4.03502 4.55666C4.39153 4.375 4.85824 4.375 5.79167 4.375H14.2083C15.1417 4.375 15.6085 4.375 15.965 4.55666C16.2786 4.71644 16.5336 4.97141 16.6933 5.28502C16.875 5.64153 16.875 6.10824 16.875 7.04167V10M3.75 6.25L10 10.4167L16.25 6.25M17.7083 15.2083H15.2083M15.2083 15.2083H12.7083M15.2083 15.2083V12.7083M15.2083 15.2083V17.7083"
                                                    strokeWidth="1.5"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    stroke="white"
                                                ></path>
                                            </svg>
                                            {'Emails'}
                                        </p>
                                    </a>
                                    <a
                                        href="https://cloud.laravel.com/early-access/model-gateway"
                                        target="_blank"
                                        className="rounded-sm px-3 py-2"
                                    >
                                        <p className="flex items-center gap-2 font-medium text-white">
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="white"
                                                strokeWidth="1.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                                className="size-5 shrink-0"
                                            >
                                                <path d="M12 5V3M16 5V3M8 5V3M12 21V19H5V5H19V12H21M8 21V19M19 8H21M3 12H5M3 16H5M3 8H5M21.25 18.25H15.25M18.25 15.25V21.25"></path>
                                                <path
                                                    d="M13.5 10.5L12 7L10.5 10.5L7 12L10.5 13.5L12 17L13.5 13.5L17 12L13.5 10.5Z"
                                                    fill="white"
                                                    stroke="none"
                                                ></path>
                                            </svg>
                                            {'Model gateway'}
                                        </p>
                                    </a>
                                </div>
                                <div
                                    className="flex gap-1 rounded-xl bg-white p-2"
                                    style={
                                        {
                                            boxShadow:
                                                '0px 0px 0px 1px rgba(1,33,57,0.16), 0px 20px 8px 0px rgba(0,0,0,0.01), 0px 11px 7px 0px rgba(0,0,0,0.05), 0px 5px 5px 0px rgba(0,0,0,0.09), 0px 1px 3px 0px rgba(0,0,0,0.1)',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex h-8 items-center gap-0.5 rounded-md pr-0.5 pl-1.5">
                                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                                            <path
                                                d="M8.03 5.08083C7.36473 5.34816 6.76043 5.74732 6.25346 6.25429C5.74649 6.76126 5.34733 7.36557 5.08 8.03083M11.97 5.08083C12.635 5.34835 13.2389 5.74759 13.7456 6.25455C14.2523 6.76152 14.6512 7.36572 14.9183 8.03083M14.9183 11.97C14.651 12.635 14.2519 13.2391 13.7451 13.7459C13.2383 14.2528 12.6342 14.6518 11.9692 14.9192M5.08083 11.97C5.34816 12.635 5.74723 13.2391 6.25405 13.7459C6.76087 14.2528 7.36497 14.6518 8.03 14.9192M3 9.05417V10.9458C3 11.3642 3.33833 11.7025 3.75667 11.7025H5.64833C5.84901 11.7025 6.04148 11.6228 6.18338 11.4809C6.32528 11.339 6.405 11.1465 6.405 10.9458V9.05417C6.405 8.85349 6.32528 8.66103 6.18338 8.51912C6.04148 8.37722 5.84901 8.2975 5.64833 8.2975H3.75667C3.55599 8.2975 3.36353 8.37722 3.22162 8.51912C3.07972 8.66103 3 8.85349 3 9.05417ZM13.5942 9.05417V10.9458C13.5942 11.3642 13.9333 11.7025 14.3508 11.7025H16.2425C16.3419 11.7026 16.4404 11.6831 16.5323 11.6451C16.6242 11.6072 16.7077 11.5514 16.7781 11.4812C16.8484 11.4109 16.9042 11.3274 16.9423 11.2356C16.9804 11.1437 17 11.0453 17 10.9458V9.05417C17 8.95473 16.9804 8.85627 16.9423 8.76441C16.9042 8.67255 16.8484 8.5891 16.7781 8.51883C16.7077 8.44855 16.6242 8.39284 16.5323 8.35486C16.4404 8.31688 16.3419 8.29739 16.2425 8.2975H14.3508C14.1502 8.2975 13.9577 8.37722 13.8158 8.51912C13.6739 8.66103 13.5942 8.85349 13.5942 9.05417ZM9.05417 6.40583H10.9458C11.0453 6.40583 11.1437 6.38623 11.2356 6.34816C11.3274 6.31008 11.4109 6.25427 11.4812 6.18392C11.5514 6.11356 11.6072 6.03005 11.6451 5.93815C11.6831 5.84625 11.7026 5.74777 11.7025 5.64833V3.75667C11.7025 3.55599 11.6228 3.36353 11.4809 3.22162C11.339 3.07972 11.1465 3 10.9458 3H9.05417C8.95473 2.99989 8.85625 3.01938 8.76435 3.05736C8.67245 3.09534 8.58893 3.15105 8.51858 3.22133C8.44823 3.2916 8.39242 3.37505 8.35434 3.46691C8.31627 3.55877 8.29667 3.65723 8.29667 3.75667V5.64833C8.29667 6.06667 8.63583 6.40583 9.05417 6.40583ZM9.05417 17H10.9458C11.1465 17 11.339 16.9203 11.4809 16.7784C11.6228 16.6365 11.7025 16.444 11.7025 16.2433V14.3517C11.7025 14.151 11.6228 13.9585 11.4809 13.8166C11.339 13.6747 11.1465 13.595 10.9458 13.595H9.05417C8.95473 13.5949 8.85625 13.6144 8.76435 13.6524C8.67245 13.6903 8.58893 13.7461 8.51858 13.8163C8.44823 13.8866 8.39242 13.9701 8.35434 14.0619C8.31627 14.1538 8.29667 14.2522 8.29667 14.3517V16.2433C8.29667 16.6617 8.63583 17 9.05417 17Z"
                                                strokeWidth="1.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                stroke="#151718"
                                            ></path>
                                        </svg>
                                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                                            <path
                                                d="M6.66667 8.33333L10 11.6667L13.3333 8.33333"
                                                strokeWidth="1.458"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                stroke="#151718"
                                            ></path>
                                        </svg>
                                    </div>
                                    <div className="flex h-8 items-center gap-0.5 rounded-md pr-0.5 pl-1.5">
                                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                                            <path
                                                d="M17.7083 10V5.625C17.7083 4.70452 16.9622 3.95833 16.0417 3.95833H3.95833C3.03786 3.95833 2.29167 4.70452 2.29167 5.625V10M17.7083 10H2.29167M17.7083 10V14.375C17.7083 15.2955 16.9622 16.0417 16.0417 16.0417H3.95833C3.03786 16.0417 2.29167 15.2955 2.29167 14.375V10"
                                                strokeWidth="1.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                stroke="#151718"
                                            ></path>
                                            <path
                                                d="M5.41667 8.35417C6.17605 8.35417 6.79167 7.73855 6.79167 6.97917C6.79167 6.21978 6.17605 5.60417 5.41667 5.60417C4.65728 5.60417 4.04167 6.21978 4.04167 6.97917C4.04167 7.73855 4.65728 8.35417 5.41667 8.35417Z"
                                                fill="#151718"
                                            ></path>
                                            <path
                                                d="M5.41667 14.3958C6.17605 14.3958 6.79167 13.7802 6.79167 13.0208C6.79167 12.2615 6.17605 11.6458 5.41667 11.6458C4.65728 11.6458 4.04167 12.2615 4.04167 13.0208C4.04167 13.7802 4.65728 14.3958 5.41667 14.3958Z"
                                                fill="#151718"
                                            ></path>
                                        </svg>
                                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                                            <path
                                                d="M6.66667 8.33333L10 11.6667L13.3333 8.33333"
                                                strokeWidth="1.458"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                stroke="#151718"
                                            ></path>
                                        </svg>
                                    </div>
                                    <div className="flex h-8 items-center gap-0.5 rounded-md pr-0.5 pl-1.5 bg-[#F0F0F3]">
                                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                                            <path
                                                d="M3.125 4.45833C3.125 3.99167 3.125 3.75833 3.21583 3.58C3.29573 3.42321 3.42321 3.29573 3.58 3.21583C3.75833 3.125 3.99167 3.125 4.45833 3.125H8.54167V8.54167H3.125V4.45833ZM11.4583 3.125H15.5417C16.0083 3.125 16.2417 3.125 16.42 3.21583C16.5768 3.29573 16.7043 3.42321 16.7842 3.58C16.875 3.75833 16.875 3.99167 16.875 4.45833V8.54167H11.4583V3.125ZM3.125 11.4583H8.54167V16.875H4.45833C3.99167 16.875 3.75833 16.875 3.58 16.7842C3.42321 16.7043 3.29573 16.5768 3.21583 16.42C3.125 16.2417 3.125 16.0083 3.125 15.5417V11.4583ZM11.4583 11.4583H16.875V15.5417C16.875 16.0083 16.875 16.2417 16.7842 16.42C16.7043 16.5768 16.5768 16.7043 16.42 16.7842C16.2417 16.875 16.0083 16.875 15.5417 16.875H11.4583V11.4583Z"
                                                strokeWidth="1.25"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                stroke="#151718"
                                            ></path>
                                        </svg>
                                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                                            <path
                                                d="M6.66667 8.33333L10 11.6667L13.3333 8.33333"
                                                strokeWidth="1.458"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                stroke="#151718"
                                            ></path>
                                        </svg>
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
                        <strong>{'Preview every pull request.'}</strong>
                        {' Production-like environments spin up automatically and disappear when you merge.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) min-h-[22rem]"
                    >
                        <div
                            className="pointer-events-none size-full mask-r-from-[calc(100%-2*var(--padding-x))] mask-b-from-90% pt-6 pl-(--padding-x) select-none"
                            aria-hidden="true"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 787 320"
                                className="mx-auto h-full font-app-sans"
                            >
                                <g clipPath="url(#_R_1557f_-a)">
                                    <g>
                                        <path
                                            fill="#e2f3fe"
                                            d="M59 2.5h668a5.5 5.5 0 0 1 5.5 5.5v27.5h-679V8A5.5 5.5 0 0 1 59 2.5"
                                        ></path>
                                        <path
                                            stroke="#b3d7fc"
                                            d="M59 2.5h668a5.5 5.5 0 0 1 5.5 5.5v27.5h-679V8A5.5 5.5 0 0 1 59 2.5Z"
                                        ></path>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#11181c"
                                            font-size="14"
                                            font-weight="600"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                        >
                                            <tspan x="70" y="24.091">
                                                {'ben_tyrer'}
                                            </tspan>
                                        </text>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#60646c"
                                            font-size="14"
                                            font-weight="500"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                        >
                                            <tspan x="139" y="24.591">
                                                {'commented'}
                                            </tspan>
                                        </text>
                                        <path
                                            fill="#60646c"
                                            d="M701.5 20a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m6.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3m8-1.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0"
                                        ></path>
                                        <path stroke="#b3d7fc" strokeWidth="2" d="m54 14-5 5 5 5"></path>
                                        <path fill="#e2f3fe" d="m49 19 5-5h1v10h-1z"></path>
                                        <mask id="_R_1557f_-b" fill="#fff">
                                            <path d="M53 36h680v37a6 6 0 0 1-6 6H59a6 6 0 0 1-6-6z"></path>
                                        </mask>
                                        <path fill="#fff" d="M53 36h680v37a6 6 0 0 1-6 6H59a6 6 0 0 1-6-6z"></path>
                                        <path
                                            fill="#b3d7fc"
                                            d="M53 36h680zm681 37a7 7 0 0 1-7 7H59a7 7 0 0 1-7-7h2a5 5 0 0 0 5 5h668a5 5 0 0 0 5-5zM59 80a7 7 0 0 1-7-7V36h2v37a5 5 0 0 0 5 5zm675-44v37a7 7 0 0 1-7 7v-2a5 5 0 0 0 5-5V36z"
                                            mask="url(#_R_1557f_-b)"
                                        ></path>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#60646c"
                                            font-size="14"
                                            font-weight="500"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                        >
                                            <tspan x="70" y="62.091">
                                                {
                                                    'Adds a managed queues section to the homepage with a nice illustration.'
                                                }
                                            </tspan>
                                        </text>
                                        <rect
                                            width="37"
                                            height="37"
                                            x="0.5"
                                            y="0.5"
                                            fill="url(#_R_1557f_-avatar)"
                                            rx="18.5"
                                        ></rect>
                                        <rect
                                            width="36"
                                            height="36"
                                            x="1"
                                            y="1"
                                            stroke="#000"
                                            strokeOpacity="0.1"
                                            rx="18"
                                        ></rect>
                                    </g>
                                    <g>
                                        <path stroke="#d1d9e0" strokeWidth="1.5" d="M65 79v16"></path>
                                        <rect width="23" height="23" x="53.5" y="97.5" fill="#f7f8fa" rx="11.5"></rect>
                                        <rect
                                            width="23"
                                            height="23"
                                            x="53.5"
                                            y="97.5"
                                            stroke="#d1d9e0"
                                            rx="11.5"
                                        ></rect>
                                        <path
                                            fill="#5b636d"
                                            fillRule="evenodd"
                                            d="M67.5 108.751a2.5 2.5 0 1 1-5.002 0 2.5 2.5 0 0 1 5.002 0m1.43.75a4 4 0 0 1-7.86 0h-3.32a.75.75 0 0 1-.75-.75.75.75 0 0 1 .75-.75h3.32a4 4 0 0 1 6.48-2.333 4 4 0 0 1 1.38 2.333h3.32a.75.75 0 0 1 .75.75.75.75 0 0 1-.75.75z"
                                            clipRule="evenodd"
                                        ></path>
                                        <rect
                                            width="23"
                                            height="23"
                                            x="81.5"
                                            y="97.5"
                                            fill="url(#_R_1557f_-avatar)"
                                            rx="11.5"
                                        ></rect>
                                        <rect
                                            width="22"
                                            height="22"
                                            x="82"
                                            y="98"
                                            stroke="#000"
                                            strokeOpacity="0.1"
                                            rx="11"
                                        ></rect>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#60646c"
                                            className="font-mono"
                                            font-size="12"
                                            font-weight="500"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                            text-decoration="underline"
                                        >
                                            <tspan x="109" y="113.02">
                                                {'wip'}
                                            </tspan>
                                        </text>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#60646c"
                                            className="font-mono"
                                            font-size="12"
                                            font-weight="500"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                            text-decoration="underline"
                                        >
                                            <tspan x="682" y="113.02">
                                                {'b5bc675'}
                                            </tspan>
                                        </text>
                                    </g>
                                    <g>
                                        <path stroke="#d1d9e0" strokeWidth="1.5" d="M65 123v16"></path>
                                        <path
                                            fill="#f6f8fa"
                                            d="M59 139.5h668a5.5 5.5 0 0 1 5.5 5.5v27.5h-679V145a5.5 5.5 0 0 1 5.5-5.5"
                                        ></path>
                                        <path
                                            stroke="#d1d9e0"
                                            d="M59 139.5h668a5.5 5.5 0 0 1 5.5 5.5v27.5h-679V145a5.5 5.5 0 0 1 5.5-5.5Z"
                                        ></path>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#11181c"
                                            font-size="14"
                                            font-weight="600"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                        >
                                            <tspan x="70" y="161.39">
                                                {'Laravel Cloud'}
                                            </tspan>
                                        </text>
                                        <text
                                            xmlSpace="preserve"
                                            fill="#60646c"
                                            font-size="14"
                                            font-weight="500"
                                            letter-spacing="-.005em"
                                            style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                        >
                                            <tspan x="167" y="161.091">
                                                {'commented'}
                                            </tspan>
                                        </text>
                                        <path
                                            fill="#60646c"
                                            d="M701.5 157a1.5 1.5 0 1 0-.001-3.001A1.5 1.5 0 0 0 701.5 157m6.5 0a1.5 1.5 0 1 0-.001-3.001A1.5 1.5 0 0 0 708 157m8-1.5a1.5 1.5 0 1 1-3.001-.001 1.5 1.5 0 0 1 3.001.001"
                                        ></path>
                                        <mask id="_R_1557f_-c" fill="#fff">
                                            <path d="M53 173h680v202a6 6 0 0 1-6 6H59a6 6 0 0 1-6-6z"></path>
                                        </mask>
                                        <path fill="#fff" d="M53 173h680v202a6 6 0 0 1-6 6H59a6 6 0 0 1-6-6z"></path>
                                        <path
                                            fill="#d1d9e0"
                                            d="M53 173h680zm681 202a7 7 0 0 1-7 7H59a7 7 0 0 1-7-7h2a5 5 0 0 0 5 5h668a5 5 0 0 0 5-5zm-675 7a7 7 0 0 1-7-7V173h2v202a5 5 0 0 0 5 5zm675-209v202a7 7 0 0 1-7 7v-2a5 5 0 0 0 5-5V173z"
                                            mask="url(#_R_1557f_-c)"
                                        ></path>
                                        <path stroke="#d1d9e0" strokeWidth="2" d="m54 151-5 5 5 5"></path>
                                        <path fill="#f6f8fa" d="m49 156 5-5h1v10h-1z"></path>
                                        <rect width="37" height="37" x="0.5" y="137.5" fill="#fff" rx="18.5"></rect>
                                        <rect
                                            width="37"
                                            height="37"
                                            x="0.5"
                                            y="137.5"
                                            stroke="#d1d9e0"
                                            rx="18.5"
                                        ></rect>
                                        <path
                                            fill="#11181c"
                                            fillRule="evenodd"
                                            d="m28 159-6 6H10v-12l6-6h12zm-12-7.199h7.2v7.2h1.2V150.6H16zM16 159h5.999v-6h-6zm0-9.601h9.599V159h1.2v-10.801H16z"
                                            clipRule="evenodd"
                                        ></path>
                                    </g>
                                    <g>
                                        <g style={{ visibility: 'hidden' } as React.CSSProperties}>
                                            <g>
                                                <text
                                                    x="70"
                                                    y="202.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#000"
                                                    font-size="14"
                                                    font-family={
                                                        '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'
                                                    }
                                                >
                                                    {'☁️'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="74.5"
                                                    y="202.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#11181c"
                                                    font-size="14"
                                                    font-weight="600"
                                                >
                                                    {'Laravel Cloud Preview Environment'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="79"
                                                    y="202.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#60646c"
                                                    font-size="14"
                                                    font-weight="500"
                                                >
                                                    {'for'}
                                                </text>
                                            </g>
                                            <g>
                                                <rect
                                                    x="83.5"
                                                    y="188.5"
                                                    width="12"
                                                    height="18"
                                                    rx="4"
                                                    fill="#f0f1f2"
                                                ></rect>
                                                <text
                                                    x="89.5"
                                                    y="201.52"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#000"
                                                    font-size="12"
                                                    font-weight="500"
                                                    className="font-mono"
                                                >
                                                    {'b5bc675'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="100"
                                                    y="202.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#60646c"
                                                    font-size="14"
                                                    font-weight="500"
                                                >
                                                    {'was successfully created.'}
                                                </text>
                                            </g>
                                        </g>
                                    </g>
                                    <g>
                                        <g style={{ visibility: 'hidden' } as React.CSSProperties}>
                                            <g>
                                                <text
                                                    x="70"
                                                    y="238.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#000"
                                                    font-size="14"
                                                    font-family={
                                                        '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'
                                                    }
                                                >
                                                    {'✅'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="74.5"
                                                    y="238.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#11181c"
                                                    font-size="14"
                                                    font-weight="600"
                                                >
                                                    {'Latest successful deployment'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="79"
                                                    y="238.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#60646c"
                                                    font-size="14"
                                                    font-weight="500"
                                                >
                                                    {'for'}
                                                </text>
                                            </g>
                                            <g>
                                                <rect
                                                    x="83.5"
                                                    y="224.5"
                                                    width="12"
                                                    height="18"
                                                    rx="4"
                                                    fill="#f0f1f2"
                                                ></rect>
                                                <text
                                                    x="89.5"
                                                    y="237.52"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#000"
                                                    font-size="12"
                                                    font-weight="500"
                                                    className="font-mono"
                                                >
                                                    {'b5bc675'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="100"
                                                    y="238.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#60646c"
                                                    font-size="14"
                                                    font-weight="500"
                                                >
                                                    {'finished at Feb 2, 2026 3:59 PM UTC.'}
                                                </text>
                                            </g>
                                        </g>
                                    </g>
                                    <g>
                                        <g style={{ visibility: 'hidden' } as React.CSSProperties}>
                                            <g>
                                                <text
                                                    x="70"
                                                    y="274.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#0057ff"
                                                    font-size="14"
                                                    font-weight="500"
                                                >
                                                    {'Visit preview URL'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="74.5"
                                                    y="274.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#80838d"
                                                    font-size="13"
                                                    font-weight="500"
                                                >
                                                    {'•'}
                                                </text>
                                            </g>
                                            <g>
                                                <text
                                                    x="79"
                                                    y="274.591"
                                                    xmlSpace="preserve"
                                                    letter-spacing="-.005em"
                                                    style={{ whiteSpace: 'pre' } as React.CSSProperties}
                                                    fill="#0057ff"
                                                    font-size="14"
                                                    font-weight="500"
                                                >
                                                    {'View deployment logs'}
                                                </text>
                                            </g>
                                        </g>
                                    </g>
                                </g>
                                <defs>
                                    <clipPath id="_R_1557f_-a">
                                        <path fill="#fff" d="M0 0h787v340H0z"></path>
                                    </clipPath>
                                    <pattern
                                        id="_R_1557f_-avatar"
                                        width="1"
                                        height="1"
                                        patternContentUnits="objectBoundingBox"
                                    >
                                        <image
                                            href="/images/cloud/home/cloud-user-avatar.webp"
                                            width="1"
                                            height="1"
                                            preserveAspectRatio="xMidYMid slice"
                                        ></image>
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
                        <strong>{'Deploy close to your users.'}</strong>
                        {' Choose from 9 regions across the US, Canada, Europe, and Asia Pacific.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)"
                    >
                        <div className="flex size-full flex-col items-center justify-between select-none">
                            <div className="flex shrink-0 flex-col items-center gap-2 pb-8">
                                <div role="tablist" className="flex w-full justify-center">
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="true"
                                        aria-label="United States"
                                        className="rounded-xs p-2 hover:bg-slate-light-2 focus:outline-hidden focus-visible:shadow-xs-selected sm:p-1"
                                        data-region-tab="0"
                                    >
                                        <div
                                            className="h-3.5 w-0.5 scale-y-(--scale) transition-transform bg-cloud"
                                            style={{ '--scale': '1' } as React.CSSProperties}
                                        ></div>
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                        aria-label="Canada"
                                        className="rounded-xs p-2 hover:bg-slate-light-2 focus:outline-hidden focus-visible:shadow-xs-selected sm:p-1"
                                        data-region-tab="1"
                                    >
                                        <div
                                            className="h-3.5 w-0.5 scale-y-(--scale) transition-transform bg-slate-light-6 hover:bg-slate-light-7"
                                            style={{ '--scale': '0.7' } as React.CSSProperties}
                                        ></div>
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                        aria-label="Europe"
                                        className="rounded-xs p-2 hover:bg-slate-light-2 focus:outline-hidden focus-visible:shadow-xs-selected sm:p-1"
                                        data-region-tab="2"
                                    >
                                        <div
                                            className="h-3.5 w-0.5 scale-y-(--scale) transition-transform bg-slate-light-6 hover:bg-slate-light-7"
                                            style={{ '--scale': '0.6' } as React.CSSProperties}
                                        ></div>
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                        aria-label="Asia Pacific"
                                        className="rounded-xs p-2 hover:bg-slate-light-2 focus:outline-hidden focus-visible:shadow-xs-selected sm:p-1"
                                        data-region-tab="3"
                                    >
                                        <div
                                            className="h-3.5 w-0.5 scale-y-(--scale) transition-transform bg-slate-light-6 hover:bg-slate-light-7"
                                            style={{ '--scale': '0.55' } as React.CSSProperties}
                                        ></div>
                                    </button>
                                </div>
                                <div className="relative whitespace-nowrap">
                                    <span className="text-sm font-medium text-default">{'\u00a0'}</span>
                                    <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 text-sm font-medium text-default transition-[opacity,translate]">
                                        {'United States'}
                                    </span>
                                    <span
                                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 text-sm font-medium text-default transition-[opacity,translate] translate-y-0.5 opacity-0"
                                        inert
                                    >
                                        {'Canada'}
                                    </span>
                                    <span
                                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 text-sm font-medium text-default transition-[opacity,translate] translate-y-0.5 opacity-0"
                                        inert
                                    >
                                        {'Europe'}
                                    </span>
                                    <span
                                        className="absolute inset-y-0 left-1/2 -translate-x-1/2 text-sm font-medium text-default transition-[opacity,translate] translate-y-0.5 opacity-0"
                                        inert
                                    >
                                        {'Asia Pacific'}
                                    </span>
                                </div>
                            </div>
                            <div className="w-full max-w-[650px] grow mask-b-from-60% px-8">
                                <div className="relative size-full">
                                    <div className="absolute top-0 left-1/2 aspect-square w-full -translate-x-1/2 overflow-hidden rounded-full border border-slate-light-3">
                                        <canvas className="size-full"></canvas>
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
                        <strong>{'Predictable compute pricing.'}</strong>
                        {' Flex'} <a href="/cloud/scale-to-zero">{'scales to zero'}</a>
                        {'. Pro stays always on. Both have built-in spending limits.'}
                    </p>
                    <div
                        data-illustration="true"
                        className="relative aspect-(--feature-art-aspect) min-h-(--feature-art-min-height) overflow-hidden font-app-sans w-[calc(100%+2*var(--padding-x))] max-w-none min-w-0 [--padding-x:var(--laravel-content-padding)] lg:[--padding-x:var(--minimal-gutter)] -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter) max-sm:aspect-auto max-sm:pb-4"
                    >
                        <div className="relative flex size-full items-center mask-x-from-[calc(100%-var(--padding-x))] px-(--padding-x) max-sm:py-2">
                            <div className="relative mx-auto w-full max-w-[480px]">
                                <div
                                    role="tablist"
                                    className="mb-3 flex w-fit rounded-md bg-[#F0F0F3] [font-feature-settings:normal] text-sm/5 shadow-[inset_0px_0px_1.5px_0.5px_rgba(0,0,0,0.12)] max-sm:mx-auto"
                                >
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="true"
                                        className="grid h-8 items-center rounded-md px-3 bg-white font-medium text-[#1C2024] shadow-[0px_0px_0px_1px_rgba(0,6,46,0.2),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_1px_2px_0px_rgba(0,0,0,0.06)]"
                                        data-calc-tab="flex"
                                    >
                                        <span className="invisible col-start-1 row-start-1 font-medium">
                                            {'Flex compute'}
                                        </span>
                                        <span className="col-start-1 row-start-1">{'Flex compute'}</span>
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                        className="grid h-8 items-center rounded-md px-3 text-[#60646C] hover:text-[#1C2024]"
                                        data-calc-tab="pro"
                                    >
                                        <span className="invisible col-start-1 row-start-1 font-medium">
                                            {'Pro compute'}
                                        </span>
                                        <span className="col-start-1 row-start-1">{'Pro compute'}</span>
                                    </button>
                                </div>
                                <div
                                    className="rounded-lg bg-white [font-feature-settings:normal] text-sm/5"
                                    style={
                                        {
                                            boxShadow:
                                                '0px 1px 2px -1px rgba(0,0,0,0.1), 0px 1px 3px 0px rgba(0,0,0,0.1), 0px 0px 0px 1px rgba(0,0,47,0.15)',
                                        } as React.CSSProperties
                                    }
                                >
                                    <div className="flex items-center justify-between gap-3 border-[rgba(0,0,45,0.09)] px-3 h-13">
                                        <label className="flex w-full items-center justify-between gap-3">
                                            <span className="font-medium text-[#60646C]">{'Scale to zero'}</span>
                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked="true"
                                                aria-label="Scale to zero"
                                                className="group relative h-5 w-[38px] shrink-0 rounded-full disabled:opacity-60"
                                                data-calc-switch=""
                                            >
                                                <span className="absolute top-1.5 h-2 rounded-full left-0 w-8 bg-[#006AFF] shadow-[0px_0px_0px_1px_#187AC3]"></span>
                                                <span className="absolute top-0 left-0 flex size-5 items-center justify-center rounded-full bg-white shadow-[0px_0px_0px_1px_rgba(0,26,51,0.16),0px_0px_1px_0px_rgba(0,0,0,0.03),0px_1px_2px_0px_rgba(0,0,0,0.06)] transition-transform duration-150 ease-out translate-x-[18px]">
                                                    <span className="size-2 rounded-full bg-[#F8F9FA] opacity-0 shadow-[0px_0px_0px_1px_rgba(2,28,55,0.08)] group-enabled:group-hover:opacity-100"></span>
                                                </span>
                                            </button>
                                        </label>
                                    </div>
                                    <div className="flex items-center justify-between gap-3 border-[rgba(0,0,45,0.09)] px-3 h-[65px] border-t">
                                        <span className="font-medium text-[#60646C]" data-calc-label="">
                                            {'Awake hours'}
                                        </span>
                                        <div
                                            className="flex h-10 w-[148px] shrink-0 items-center rounded-md border border-[rgba(0,6,46,0.2)] bg-white p-[3px] text-sm/6 text-[#8B8D98]"
                                            style={
                                                {
                                                    boxShadow:
                                                        '0px 0px 1px 0px rgba(0,0,0,0.03), 0px 1px 2px 0px rgba(0,0,0,0.06)',
                                                } as React.CSSProperties
                                            }
                                        >
                                            <button
                                                type="button"
                                                aria-label="Decrease awake hours"
                                                disabled
                                                className="flex size-8 shrink-0 items-center justify-center rounded-sm text-[rgba(0,5,29,0.455)] enabled:hover:bg-[#F0F0F3] enabled:hover:text-[#1C2024] disabled:opacity-40"
                                            >
                                                <svg
                                                    viewBox="0 0 20 20"
                                                    fill="none"
                                                    aria-hidden="true"
                                                    className="size-5"
                                                >
                                                    <path
                                                        d="M5.5 10H14.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                    ></path>
                                                </svg>
                                            </button>
                                            <span
                                                className="min-w-0 flex-1 text-center whitespace-nowrap select-none"
                                                data-calc-value=""
                                            >
                                                <span className="text-[#1C2024] tabular-nums">
                                                    {'4'}
                                                    {'h'}
                                                </span>
                                                {'/mo'}
                                            </span>
                                            <button
                                                type="button"
                                                aria-label="Increase awake hours"
                                                className="flex size-8 shrink-0 items-center justify-center rounded-sm text-[rgba(0,5,29,0.455)] enabled:hover:bg-[#F0F0F3] enabled:hover:text-[#1C2024] disabled:opacity-40"
                                            >
                                                <svg
                                                    viewBox="0 0 20 20"
                                                    fill="none"
                                                    aria-hidden="true"
                                                    className="size-5"
                                                >
                                                    <path
                                                        d="M10 5.5V14.5M5.5 10H14.5"
                                                        stroke="currentColor"
                                                        strokeWidth="1.5"
                                                        strokeLinecap="round"
                                                    ></path>
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-3 border-[rgba(0,0,45,0.09)] px-3 h-[57px] border-t">
                                        <span className="font-medium text-[#1C2024]">
                                            <span className="hidden xs:inline">{'Starting '}</span>
                                            <span className="max-xs:capitalize">{'from'}</span>
                                        </span>
                                        <span
                                            className="text-xl/8 font-medium whitespace-nowrap text-[#1C2024] tabular-nums"
                                            data-calc-price=""
                                        >
                                            <NumberFlow
                                                value={priceValue}
                                                prefix="~"
                                                format={{
                                                    style: 'currency',
                                                    currency: 'USD',
                                                    currencyDisplay: 'narrowSymbol',
                                                }}
                                            />
                                            {'/mo'}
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
