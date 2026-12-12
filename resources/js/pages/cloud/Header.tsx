import { useEffect, useRef } from 'react';

export function Header() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const cleanups: Array<() => void> = [];
        const on = (el: Element | Document, ev: string, fn: (e: Event) => void) => {
            el.addEventListener(ev, fn as EventListener);
            cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
        };
        const panels = [...root.querySelectorAll<HTMLElement>('[data-menu-panel]')];
        const buttons = [...root.querySelectorAll('[data-menu-btn]')];
        panels.forEach((p) => {
            p.dataset.html = p.innerHTML;
            p.innerHTML = '';
        });
        const restorePanel = (p: HTMLElement) => {
            if (p.dataset.html) {
                p.innerHTML = p.dataset.html;
                delete p.dataset.html;
            }
        };
        const closeAll = () => {
            panels.forEach((p) => {
                p.classList.add('hidden');
                p.setAttribute('data-state', 'closed');
            });
            buttons.forEach((b) => {
                b.setAttribute('aria-expanded', 'false');
                b.setAttribute('data-state', 'closed');
            });
        };
        buttons.forEach((btn) => {
            on(btn, 'click', () => {
                const name = btn.getAttribute('data-menu-btn');
                const panel = root.querySelector(`[data-menu-panel="${name}"]`);
                const willOpen = panel?.classList.contains('hidden');
                closeAll();
                if (panel && willOpen) {
                    restorePanel(panel as HTMLElement);
                    panel.classList.remove('hidden');
                    const host = panel.parentElement?.getBoundingClientRect();
                    const btnRect = btn.getBoundingClientRect();
                    if (host) (panel as HTMLElement).style.left = `${btnRect.left - host.left}px`;
                    panel.setAttribute('data-state', 'open');
                    btn.setAttribute('aria-expanded', 'true');
                    btn.setAttribute('data-state', 'open');
                }
            });
        });
        on(document, 'click', (e) => {
            if (!(e.target as HTMLElement).closest('[data-menu-root]')) closeAll();
        });
        on(document, 'keydown', (e) => {
            if ((e as KeyboardEvent).key === 'Escape') closeAll();
        });
        const onScroll = () => {
            const scrolled = window.scrollY > 0;
            root.classList.toggle('border-rule', scrolled);
            root.classList.toggle('bg-surface', scrolled);
            root.classList.toggle('border-transparent', !scrolled);
            root.classList.toggle('bg-transparent', !scrolled);
            root.querySelector(':scope > div > div')?.classList.toggle('lg:border-b-transparent', !scrolled);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        cleanups.push(() => window.removeEventListener('scroll', onScroll));
        const toggle = root.querySelector('button[aria-label="Open menu"], button[aria-label="Close menu"]');
        const mobilePanel = root.querySelector<HTMLElement>('[data-mobile-panel]');
        if (toggle && mobilePanel) {
            const mp = mobilePanel as HTMLElement;
            mp.dataset.html = mp.innerHTML;
            mp.innerHTML = '';
            const wireMobile = () => {
                mp.querySelectorAll('li').forEach((li) => {
                    const btn = li.querySelector(':scope > button');
                    const sub = li.querySelector(':scope > ul, :scope > div');
                    if (btn && sub) {
                        on(btn, 'click', () => {
                            const open = sub.classList.toggle('hidden') === false;
                            btn.setAttribute('aria-expanded', String(open));
                            btn.setAttribute('data-state', open ? 'open' : 'closed');
                        });
                    }
                });
            };
            on(toggle, 'click', () => {
                const isOpen = mobilePanel.getAttribute('data-mobile-open') === 'true';
                if (!isOpen && mp.dataset.html) {
                    mp.innerHTML = mp.dataset.html;
                    delete mp.dataset.html;
                    wireMobile();
                }
                mobilePanel.setAttribute('data-mobile-open', String(!isOpen));
                mobilePanel.className = isOpen
                    ? 'fixed inset-x-0 bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-surface font-sans nav:hidden hidden'
                    : 'fixed inset-x-0 bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-surface font-sans nav:hidden';
                if (!isOpen) {
                    closeAll();
                    (mobilePanel as HTMLElement).style.top = `${root.getBoundingClientRect().bottom}px`;
                }
                toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
                toggle.setAttribute('aria-expanded', String(!isOpen));
                document.documentElement.style.overflow = isOpen ? '' : 'hidden';
            });
            mobilePanel.querySelectorAll('li').forEach((li) => {
                const btn = li.querySelector(':scope > button');
                const sub = li.querySelector(':scope > ul, :scope > div');
                if (btn && sub) {
                    on(btn, 'click', () => {
                        const open = sub.classList.toggle('hidden') === false;
                        btn.setAttribute('aria-expanded', String(open));
                        btn.setAttribute('data-state', open ? 'open' : 'closed');
                    });
                }
            });
        }
        return () => {
            cleanups.forEach((fn) => fn());
            document.documentElement.style.overflow = '';
        };
    }, []);

    return (
        <header
            ref={rootRef}
            className="sticky top-0 z-50 h-12 border-b font-sans md:h-16 border-transparent bg-transparent max-lg:bg-surface max-lg:border-rule lg:border-b-0"
        >
            <div className="lg:px-16 h-full">
                <div
                    className="mx-auto w-full max-w-screen-xl border-rule lg:border-x relative h-full lg:border-b lg:border-b-transparent"
                    data-menu-root=""
                >
                    <nav aria-label="Main" className="flex h-full items-center">
                        <div className="flex h-full min-w-0 flex-1 items-center gap-4 pr-2 sm:gap-6 md:pr-(--laravel-content-padding) lg:px-8">
                            <div className="flex h-full shrink-0 items-center gap-[14.5px] md:gap-6">
                                <a
                                    aria-label="Laravel"
                                    className="flex h-full w-12 items-center justify-center border-r md:w-16 lg:absolute lg:inset-y-0 lg:right-[calc(100%+1px)] lg:border-r-0 border-rule text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                    href="/"
                                >
                                    <svg
                                        viewBox="-0.316 -0.316 29.632 29.776"
                                        preserveAspectRatio="none"
                                        overflow="visible"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                        className="size-6 shrink-0 max-md:size-4.5"
                                    >
                                        <path
                                            d="M22.9 16.1275L28.5 13.0164V6.7942L22.9 3.68309L17.3 6.7942V13.0164M28.5 6.7942L22.9 9.90531M17.3 6.7942L22.9 9.90531M17.3 13.0164L22.9 16.1275M17.3 13.0164L6.1 19.2386M11.7 16.1275V3.68309L6.1 0.571979L0.5 3.68309V22.3498L11.7 28.572L22.9 22.3498V16.1275M22.9 16.1275V9.90531M22.9 16.1275L11.7 22.3498M6.1 6.7942V19.2386L11.7 22.3498M0.5 3.68309L6.1 6.7942M11.7 28.572V22.3498M6.1 6.7942L11.7 3.68309"
                                            stroke="currentColor"
                                            strokeWidth="1.8975"
                                        ></path>
                                    </svg>
                                </a>
                                <a aria-label="Laravel Cloud" className="-m-1 shrink-0 p-1" href="/cloud">
                                    <svg
                                        viewBox="0 0.17 20 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-4.5 md:size-5"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M20 13.5029L13.334 20.1699H0V6.83691L6.66602 0.169922H20V13.5029ZM6.66602 5.50488H14.666V13.5049H16V4.16992H6.66602V5.50488ZM6.66602 13.5029H13.332V6.83691H6.66602V13.5029ZM6.66602 2.83594H17.332V13.5029H18.666V1.50195H6.66602V2.83594Z"
                                            className="fill-[#11181C] dark:fill-white"
                                        ></path>
                                    </svg>
                                </a>
                            </div>
                            <ul
                                role="list"
                                className="flex min-w-0 [scrollbar-width:none] items-center gap-x-2 overflow-x-auto max-nav:hidden"
                            >
                                <li className="shrink-0 relative" data-menu-root="">
                                    <button
                                        type="button"
                                        id="radix-_R_cmr_"
                                        aria-haspopup="menu"
                                        aria-expanded="false"
                                        data-state="closed"
                                        className="px-2 py-1.5 text-sm/5 font-medium tracking-[-0.01em] focus-inset text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12 group flex items-center gap-1 focus-visible:text-shade-light-12 data-[state=open]:text-shade-light-12 dark:focus-visible:text-shade-dark-12 dark:data-[state=open]:text-shade-dark-12"
                                        data-menu-btn="platform"
                                        data-menu-root=""
                                    >
                                        {'Platform'}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            className="size-4 text-shade-light-9 dark:text-shade-dark-9"
                                            aria-hidden="true"
                                        >
                                            <g className="transition-transform duration-150 ease-out group-data-[state=open]:-translate-y-[5.25px]">
                                                <path
                                                    d="M5.75 8.75L10 13"
                                                    className="transition-transform duration-150 ease-out origin-[10px_13px] group-data-[state=open]:-rotate-90"
                                                ></path>
                                                <path
                                                    d="M10 13L14.25 8.75"
                                                    className="transition-transform duration-150 ease-out origin-[10px_13px] group-data-[state=open]:rotate-90"
                                                ></path>
                                            </g>
                                        </svg>
                                    </button>
                                </li>
                                <li className="shrink-0 relative" data-menu-root="">
                                    <button
                                        type="button"
                                        id="radix-_R_kmr_"
                                        aria-haspopup="menu"
                                        aria-expanded="false"
                                        data-state="closed"
                                        className="px-2 py-1.5 text-sm/5 font-medium tracking-[-0.01em] focus-inset text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12 group flex items-center gap-1 focus-visible:text-shade-light-12 data-[state=open]:text-shade-light-12 dark:focus-visible:text-shade-dark-12 dark:data-[state=open]:text-shade-dark-12"
                                        data-menu-btn="resources"
                                        data-menu-root=""
                                    >
                                        {'Resources'}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            className="size-4 text-shade-light-9 dark:text-shade-dark-9"
                                            aria-hidden="true"
                                        >
                                            <g className="transition-transform duration-150 ease-out group-data-[state=open]:-translate-y-[5.25px]">
                                                <path
                                                    d="M5.75 8.75L10 13"
                                                    className="transition-transform duration-150 ease-out origin-[10px_13px] group-data-[state=open]:-rotate-90"
                                                ></path>
                                                <path
                                                    d="M10 13L14.25 8.75"
                                                    className="transition-transform duration-150 ease-out origin-[10px_13px] group-data-[state=open]:rotate-90"
                                                ></path>
                                            </g>
                                        </svg>
                                    </button>
                                </li>
                                <li className="shrink-0 relative" data-menu-root="">
                                    <button
                                        type="button"
                                        id="radix-_R_smr_"
                                        aria-haspopup="menu"
                                        aria-expanded="false"
                                        data-state="closed"
                                        className="px-2 py-1.5 text-sm/5 font-medium tracking-[-0.01em] focus-inset text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12 group flex items-center gap-1 focus-visible:text-shade-light-12 data-[state=open]:text-shade-light-12 dark:focus-visible:text-shade-dark-12 dark:data-[state=open]:text-shade-dark-12"
                                        data-menu-btn="agents"
                                        data-menu-root=""
                                    >
                                        {'Agents'}
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeLinecap="round"
                                            className="size-4 text-shade-light-9 dark:text-shade-dark-9"
                                            aria-hidden="true"
                                        >
                                            <g className="transition-transform duration-150 ease-out group-data-[state=open]:-translate-y-[5.25px]">
                                                <path
                                                    d="M5.75 8.75L10 13"
                                                    className="transition-transform duration-150 ease-out origin-[10px_13px] group-data-[state=open]:-rotate-90"
                                                ></path>
                                                <path
                                                    d="M10 13L14.25 8.75"
                                                    className="transition-transform duration-150 ease-out origin-[10px_13px] group-data-[state=open]:rotate-90"
                                                ></path>
                                            </g>
                                        </svg>
                                    </button>
                                </li>
                                <li className="shrink-0">
                                    <a
                                        className="flex px-2 py-1.5 text-sm/5 font-medium tracking-[-0.01em] focus-inset text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                        href="/cloud/pricing"
                                    >
                                        {'Pricing'}
                                    </a>
                                </li>
                                <li className="shrink-0">
                                    <a
                                        className="flex px-2 py-1.5 text-sm/5 font-medium tracking-[-0.01em] focus-inset text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                        href="/cloud/enterprise"
                                    >
                                        {'Enterprise'}
                                    </a>
                                </li>
                            </ul>
                            <div className="ml-auto flex shrink-0 items-center gap-2">
                                <a
                                    href="https://cloud.laravel.com/sign-in"
                                    className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-8 px-3 text-shade-light-12 hover:bg-shade-light-1 focus-visible:bg-white active:bg-transparent active:text-[#dd2b03] dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3 rounded-xs max-nav:hidden"
                                >
                                    {'Sign in'}
                                </a>
                                <a
                                    href="https://cloud.laravel.com/sign-up"
                                    className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-8 px-3 bg-shade-light-12 text-shade-light-1 hover:bg-shade-light-11 active:bg-shade-light-12 dark:bg-shade-dark-12 dark:text-shade-dark-1 dark:hover:bg-white dark:active:bg-shade-dark-11 rounded-xs max-nav:hidden"
                                >
                                    {'Sign up'}
                                </a>
                            </div>
                        </div>
                        <button
                            type="button"
                            aria-expanded="false"
                            aria-controls="_R_b_"
                            aria-label="Open menu"
                            className="mr-[calc(var(--laravel-content-padding)-0.375rem)] flex size-8 shrink-0 items-center justify-center text-shade-light-12 hover:bg-shade-light-3 nav:hidden dark:text-shade-dark-12 dark:hover:bg-shade-dark-4"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                aria-hidden="true"
                                data-slot="icon"
                                className="size-5"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3.75 9h16.5m-16.5 6.75h16.5"
                                ></path>
                            </svg>
                        </button>
                    </nav>
                    <div
                        aria-labelledby="radix-_r_1_"
                        aria-orientation="vertical"
                        className="max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto z-50 rounded-xs border border-shade-light-6 bg-white font-sans transition-[opacity,translate] duration-150 ease-out dark:border-shade-dark-6 dark:bg-shade-dark-1 starting:-translate-y-1 starting:opacity-0 absolute left-0 top-full mt-2 hidden w-max"
                        data-align="start"
                        data-orientation="vertical"
                        data-radix-menu-content=""
                        data-side="bottom"
                        data-state="closed"
                        dir="ltr"
                        id="radix-_r_2_"
                        role="menu"
                        tabIndex={-1}
                        data-menu-panel="platform"
                    >
                        <div className="grid divide-y divide-shade-light-6 sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0 dark:divide-shade-dark-6">
                            <div className="flex flex-col gap-2 px-6 pt-4 pb-2 sm:pt-5" role="group">
                                <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9">
                                    {'Deploy'}
                                </div>
                                <div className="-mx-4 flex flex-col">
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/app-resources"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'App resources'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Compute, workers, and storage'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/managed-databases-and-cache"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Databases and cache'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Postgres, MySQL, and KV stores'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/network"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Network'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Domains, SSL, and edge caching'}
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 px-6 pt-4 pb-2 sm:pt-5" role="group">
                                <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9">
                                    {'Run'}
                                </div>
                                <div className="-mx-4 flex flex-col">
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/preview-environments"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Preview environments'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Spin up a live URL for each PR'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/monitoring"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Monitoring'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Live logs and resource metrics'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/model-gateway"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Model Gateway'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'One key for every model provider'}
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 px-6 pt-4 pb-2 sm:pt-5" role="group">
                                <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9">
                                    {'Scale'}
                                </div>
                                <div className="-mx-4 flex flex-col">
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/autoscaling"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Autoscaling'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Scale up and down with traffic'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/scale-to-zero"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Scale to zero'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Stop paying for idle compute'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/managed-queues"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Managed queues'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Workers sized to queue depth'}
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <a
                            className="group flex min-h-12 items-center gap-x-2 border-t border-shade-light-6 bg-shade-light-2 px-6 py-3 text-sm/5 tracking-[-0.01em] outline-none data-highlighted:bg-shade-light-3 dark:border-shade-dark-6 dark:bg-shade-dark-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                            data-orientation="vertical"
                            data-radix-collection-item=""
                            href="/cloud/private-cloud"
                            role="menuitem"
                            tabIndex={-1}
                        >
                            <span className="font-medium text-ink">{'Private Cloud'}</span>
                            <span className="text-shade-light-10 max-sm:hidden dark:text-shade-dark-10">
                                {'Your own isolated Cloud setup'}
                            </span>
                            <svg
                                aria-hidden="true"
                                className="size-3.5 text-shade-light-10 transition-transform duration-100 ease-out group-data-highlighted:translate-x-0.5 dark:text-shade-dark-10"
                                fill="none"
                                height="16"
                                viewBox="0 0 16 16"
                                width="16"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                    stroke="currentColor"
                                    strokeLinecap="square"
                                    strokeWidth="1.5"
                                ></path>
                            </svg>
                        </a>
                    </div>
                    <div
                        aria-labelledby="radix-_r_3_"
                        aria-orientation="vertical"
                        className="max-h-(--radix-dropdown-menu-content-available-height) overflow-y-auto z-50 rounded-xs border border-shade-light-6 bg-white font-sans transition-[opacity,translate] duration-150 ease-out dark:border-shade-dark-6 dark:bg-shade-dark-1 starting:-translate-y-1 starting:opacity-0 absolute left-0 top-full mt-2 hidden w-max"
                        data-align="start"
                        data-orientation="vertical"
                        data-radix-menu-content=""
                        data-side="bottom"
                        data-state="closed"
                        dir="ltr"
                        id="radix-_r_4_"
                        role="menu"
                        tabIndex={-1}
                        data-menu-panel="resources"
                    >
                        <div className="grid divide-y divide-shade-light-6 sm:auto-cols-fr sm:grid-flow-col sm:divide-x sm:divide-y-0 dark:divide-shade-dark-6">
                            <div className="flex flex-col gap-2 px-6 pt-4 pb-2 sm:pt-5" role="group">
                                <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9">
                                    {'Learn'}
                                </div>
                                <div className="-mx-4 flex flex-col">
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="https://laravel.com/cloud/docs"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Documentation'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Setup guides and API reference'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="https://laravel.com/cloud/docs/changelog"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Changelog'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'The latest features and fixes'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/deploy-a-laravel-app"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Deploy a Laravel app'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Ship your first app in minutes'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/blog"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Blog'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'News, tutorials, and updates'}
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 px-6 pt-4 pb-2 sm:pt-5" role="group">
                                <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9">
                                    {'Explore'}
                                </div>
                                <div className="-mx-4 flex flex-col">
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/frameworks"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Frameworks'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Every language Cloud runs'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/migrations"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Migration guides'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Step-by-step moves to Cloud'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/comparisons"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Compare Laravel Cloud'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'See how Cloud stacks up'}
                                        </span>
                                    </a>
                                    <a
                                        className="flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/events"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            {'Events'}
                                        </span>
                                        <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                            {'Live demos, Q&As, and more'}
                                        </span>
                                    </a>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 px-6 pt-4 pb-2 sm:pt-5" role="group">
                                <div className="flex items-center justify-between gap-4">
                                    <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9">
                                        {'Customer stories'}
                                    </div>
                                    <a
                                        className="group/more flex items-center gap-1 text-sm/5 font-medium tracking-[-0.01em] text-ink outline-none"
                                        data-orientation="vertical"
                                        data-radix-collection-item=""
                                        href="/cloud/customer-stories"
                                        role="menuitem"
                                        tabIndex={-1}
                                    >
                                        <span className="hover-underline">{'View all'}</span>
                                        <svg
                                            aria-hidden="true"
                                            className="size-3.5 text-shade-light-9 transition-transform duration-150 ease-out group-data-highlighted/more:translate-x-0.5 dark:text-shade-dark-10"
                                            fill="none"
                                            height="16"
                                            viewBox="0 0 16 16"
                                            width="16"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                                stroke="currentColor"
                                                strokeLinecap="square"
                                                strokeWidth="1.5"
                                            ></path>
                                        </svg>
                                    </a>
                                </div>
                                <a
                                    className="group -mx-4 flex-1 flex flex-col gap-1 rounded-xs px-4 py-3 outline-none last:pb-5 data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                                    data-orientation="vertical"
                                    data-radix-collection-item=""
                                    href="https://laravel.com/cloud/customer-stories/building-one-character-at-a-time-while-halving-infra-costs-supportmanagers-story"
                                    role="menuitem"
                                    tabIndex={-1}
                                >
                                    <span
                                        aria-hidden="true"
                                        className="relative block bg-slate-light-12 aspect-video w-full rounded-xs sm:aspect-auto sm:min-h-0 sm:flex-1"
                                    >
                                        <svg
                                            className="absolute inset-5 size-[calc(100%-2.5rem)] overflow-visible"
                                            viewBox="0 0 1600 1600"
                                        >
                                            <path
                                                d="M497.4 204.1L682.7 297.9C760.9 337.5 839.1 337.5 917.3 297.9L1102.6 204.1L1102.6 431.7L917.3 525.5C839.1 565.1 760.9 565.1 682.7 525.5L497.4 431.7Z M699.1 100.9A100.9 100.9 0 1 0 900.9 100.9A100.9 100.9 0 1 0 699.1 100.9Z M1395.9 497.4L1302.1 682.7C1262.5 760.9 1262.5 839.1 1302.1 917.3L1395.9 1102.6L1168.3 1102.6L1074.5 917.3C1034.9 839.1 1034.9 760.9 1074.5 682.7L1168.3 497.4Z M1398.2 800.0A100.9 100.9 0 1 0 1600.0 800.0A100.9 100.9 0 1 0 1398.2 800.0Z M1102.6 1395.9L917.3 1302.1C839.1 1262.5 760.9 1262.5 682.7 1302.1L497.4 1395.9L497.4 1168.3L682.7 1074.5C760.9 1034.9 839.1 1034.9 917.3 1074.5L1102.6 1168.3Z M699.1 1499.1A100.9 100.9 0 1 0 900.9 1499.1A100.9 100.9 0 1 0 699.1 1499.1Z M204.1 1102.6L297.9 917.3C337.5 839.1 337.5 760.9 297.9 682.7L204.1 497.4L431.7 497.4L525.5 682.7C565.1 760.9 565.1 839.1 525.5 917.3L431.7 1102.6Z M0.0 800.0A100.9 100.9 0 1 0 201.8 800.0A100.9 100.9 0 1 0 0.0 800.0Z"
                                                fill="var(--color-slate-dark-alpha-2)"
                                                fillRule="evenodd"
                                            ></path>
                                            <path
                                                d="M497.4 204.1L682.7 297.9C760.9 337.5 839.1 337.5 917.3 297.9L1102.6 204.1L1102.6 431.7L917.3 525.5C839.1 565.1 760.9 565.1 682.7 525.5L497.4 431.7Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M699.1 100.9A100.9 100.9 0 1 0 900.9 100.9A100.9 100.9 0 1 0 699.1 100.9Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M1395.9 497.4L1302.1 682.7C1262.5 760.9 1262.5 839.1 1302.1 917.3L1395.9 1102.6L1168.3 1102.6L1074.5 917.3C1034.9 839.1 1034.9 760.9 1074.5 682.7L1168.3 497.4Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M1398.2 800.0A100.9 100.9 0 1 0 1600.0 800.0A100.9 100.9 0 1 0 1398.2 800.0Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M1102.6 1395.9L917.3 1302.1C839.1 1262.5 760.9 1262.5 682.7 1302.1L497.4 1395.9L497.4 1168.3L682.7 1074.5C760.9 1034.9 839.1 1034.9 917.3 1074.5L1102.6 1168.3Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M699.1 1499.1A100.9 100.9 0 1 0 900.9 1499.1A100.9 100.9 0 1 0 699.1 1499.1Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M204.1 1102.6L297.9 917.3C337.5 839.1 337.5 760.9 297.9 682.7L204.1 497.4L431.7 497.4L525.5 682.7C565.1 760.9 565.1 839.1 525.5 917.3L431.7 1102.6Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                            <path
                                                d="M0.0 800.0A100.9 100.9 0 1 0 201.8 800.0A100.9 100.9 0 1 0 0.0 800.0Z"
                                                fill="none"
                                                stroke="var(--color-slate-dark-10)"
                                                strokeWidth="1"
                                                vector-effect="non-scaling-stroke"
                                            ></path>
                                        </svg>
                                    </span>
                                    <span className="flex flex-col gap-1 sm:min-h-28 sm:shrink-0">
                                        <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink text-pretty">
                                            {
                                                'Building one character at a time, with 75% lower costs: SupportManager’s story'
                                            }
                                        </span>
                                        <span className="mt-auto flex items-center gap-1 text-sm/5 font-medium tracking-[-0.01em] text-ink">
                                            <span className="hover-underline">{'Read their story'}</span>
                                            <svg
                                                aria-hidden="true"
                                                className="size-3.5 text-shade-light-9 transition-transform duration-150 ease-out group-data-highlighted:translate-x-0.5 dark:text-shade-dark-10"
                                                fill="none"
                                                height="16"
                                                viewBox="0 0 16 16"
                                                width="16"
                                                xmlns="http://www.w3.org/2000/svg"
                                            >
                                                <path
                                                    d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                                    stroke="currentColor"
                                                    strokeLinecap="square"
                                                    strokeWidth="1.5"
                                                ></path>
                                            </svg>
                                        </span>
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div
                        aria-labelledby="radix-_r_5_"
                        aria-orientation="vertical"
                        className="min-w-44 py-1 z-50 rounded-xs border border-shade-light-6 bg-white font-sans transition-[opacity,translate] duration-150 ease-out dark:border-shade-dark-6 dark:bg-shade-dark-1 starting:-translate-y-1 starting:opacity-0 absolute left-0 top-full mt-2 hidden w-max"
                        data-align="start"
                        data-orientation="vertical"
                        data-radix-menu-content=""
                        data-side="bottom"
                        data-state="closed"
                        dir="ltr"
                        id="radix-_r_6_"
                        role="menu"
                        tabIndex={-1}
                        data-menu-panel="agents"
                    >
                        <div className="text-sm/5 font-medium tracking-[-0.01em] text-shade-light-9 dark:text-shade-dark-9 px-5 pt-3 pb-2">
                            {'Build with agents'}
                        </div>
                        <a
                            className="mx-1 flex flex-col gap-1 rounded-xs px-4 py-3 outline-none data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                            data-orientation="vertical"
                            data-radix-collection-item=""
                            href="https://laravel.com/cloud/docs/api/cli"
                            role="menuitem"
                            tabIndex={-1}
                        >
                            <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">{'Cloud CLI'}</span>
                            <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                {'Deploy from your terminal'}
                            </span>
                        </a>
                        <a
                            className="mx-1 flex flex-col gap-1 rounded-xs px-4 py-3 outline-none data-highlighted:bg-shade-light-2 dark:data-highlighted:bg-shade-dark-3 in-data-[palette=slate]:transition-[background-color,color] in-data-[palette=slate]:duration-100 in-data-[palette=slate]:ease-[ease-out] in-data-[palette=slate]:data-highlighted:duration-50 motion-reduce:transition-none"
                            data-orientation="vertical"
                            data-radix-collection-item=""
                            href="https://laravel.com/cloud/docs/mcp-server"
                            role="menuitem"
                            tabIndex={-1}
                        >
                            <span className="text-sm/5 font-medium tracking-[-0.01em] text-ink">{'Cloud MCP'}</span>
                            <span className="text-sm/5 text-shade-light-10 dark:text-shade-dark-10">
                                {'Connect agents to your apps'}
                            </span>
                        </a>
                    </div>
                </div>
            </div>
            <div
                className="fixed inset-x-0 bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-surface font-sans nav:hidden hidden"
                id="_R_b_"
                style={{ top: '92px' } as React.CSSProperties}
                data-mobile-panel=""
            >
                <ul role="list">
                    <li className="border-b border-rule">
                        <button
                            aria-controls="_r_29_"
                            aria-expanded="false"
                            className="flex h-14 w-full items-center justify-between gap-4 px-(--laravel-content-padding) text-[15px]/5 font-medium tracking-[-0.01em] text-shade-light-12 hover:bg-shade-light-2 focus-visible:-outline-offset-2 focus-visible:bg-shade-light-2 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3"
                            type="button"
                        >
                            {'Platform'}
                            <svg
                                aria-hidden="true"
                                className="size-4 rotate-90 text-shade-light-10 transition-transform duration-150 ease-out dark:text-shade-dark-10"
                                fill="none"
                                height="16"
                                viewBox="0 0 16 16"
                                width="16"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                    stroke="currentColor"
                                    strokeLinecap="square"
                                    strokeWidth="1.5"
                                ></path>
                            </svg>
                        </button>
                    </li>
                    <li className="border-b border-rule">
                        <button
                            aria-controls="_r_2a_"
                            aria-expanded="false"
                            className="flex h-14 w-full items-center justify-between gap-4 px-(--laravel-content-padding) text-[15px]/5 font-medium tracking-[-0.01em] text-shade-light-12 hover:bg-shade-light-2 focus-visible:-outline-offset-2 focus-visible:bg-shade-light-2 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3"
                            type="button"
                        >
                            {'Resources'}
                            <svg
                                aria-hidden="true"
                                className="size-4 rotate-90 text-shade-light-10 transition-transform duration-150 ease-out dark:text-shade-dark-10"
                                fill="none"
                                height="16"
                                viewBox="0 0 16 16"
                                width="16"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                    stroke="currentColor"
                                    strokeLinecap="square"
                                    strokeWidth="1.5"
                                ></path>
                            </svg>
                        </button>
                    </li>
                    <li className="border-b border-rule">
                        <button
                            aria-controls="_r_2b_"
                            aria-expanded="false"
                            className="flex h-14 w-full items-center justify-between gap-4 px-(--laravel-content-padding) text-[15px]/5 font-medium tracking-[-0.01em] text-shade-light-12 hover:bg-shade-light-2 focus-visible:-outline-offset-2 focus-visible:bg-shade-light-2 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3"
                            type="button"
                        >
                            {'Agents'}
                            <svg
                                aria-hidden="true"
                                className="size-4 rotate-90 text-shade-light-10 transition-transform duration-150 ease-out dark:text-shade-dark-10"
                                fill="none"
                                height="16"
                                viewBox="0 0 16 16"
                                width="16"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M6.66666 10.6663L9.33333 7.99967L6.66666 5.33301"
                                    stroke="currentColor"
                                    strokeLinecap="square"
                                    strokeWidth="1.5"
                                ></path>
                            </svg>
                        </button>
                    </li>
                    <li className="border-b border-rule">
                        <a
                            className="flex h-14 w-full items-center justify-between gap-4 px-(--laravel-content-padding) text-[15px]/5 font-medium tracking-[-0.01em] text-shade-light-12 hover:bg-shade-light-2 focus-visible:-outline-offset-2 focus-visible:bg-shade-light-2 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3"
                            href="/cloud/pricing"
                        >
                            {'Pricing'}
                        </a>
                    </li>
                    <li className="border-b border-rule">
                        <a
                            className="flex h-14 w-full items-center justify-between gap-4 px-(--laravel-content-padding) text-[15px]/5 font-medium tracking-[-0.01em] text-shade-light-12 hover:bg-shade-light-2 focus-visible:-outline-offset-2 focus-visible:bg-shade-light-2 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3"
                            href="/cloud/enterprise"
                        >
                            {'Enterprise'}
                        </a>
                    </li>
                </ul>
                <div className="mt-auto flex gap-2 px-(--laravel-content-padding) py-6 *:flex-1">
                    <a
                        className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 border border-shade-light-6 bg-shade-light-1 text-shade-light-12 hover:bg-shade-light-2 focus-visible:bg-shade-light-2 active:bg-shade-light-3 dark:border-shade-dark-4 dark:bg-shade-dark-1 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3 dark:active:bg-shade-dark-4 rounded-xs"
                        href="https://cloud.laravel.com/sign-in"
                    >
                        {'Sign in'}
                    </a>
                    <a
                        className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 bg-shade-light-12 text-shade-light-1 hover:bg-shade-light-11 active:bg-shade-light-12 dark:bg-shade-dark-12 dark:text-shade-dark-1 dark:hover:bg-white dark:active:bg-shade-dark-11 rounded-xs"
                        href="https://cloud.laravel.com/sign-up"
                    >
                        {'Sign up'}
                    </a>
                </div>
            </div>
        </header>
    );
}
