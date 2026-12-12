import { useEffect, useRef } from 'react';

export function PrivateCloudSection() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const h = rootRef.current?.querySelector('#private-cloud-title');
        if (h)
            h.innerHTML =
                "Your own private cloud, fully managed and isolated,<!-- --> <span class='text-[#A1AFC5]'>with enterprise-level support.</span>";
        const glows = [...(rootRef.current?.querySelectorAll<HTMLElement>('[class*="[--play-state:running]"]') ?? [])];
        let seeked = false;
        const io = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting && !seeked) {
                seeked = true;
                glows.forEach((g) =>
                    g.querySelectorAll('*').forEach((el) => el.getAnimations().forEach((a) => (a.currentTime = 1380))),
                );
            }
            glows.forEach((g) => {
                g.classList.toggle('[--play-state:paused]', !entry.isIntersecting);
                g.classList.toggle('[--play-state:running]', entry.isIntersecting);
            });
        });
        glows.forEach((g) => io.observe(g));
        return () => io.disconnect();
    }, []);

    return (
        <section
            ref={rootRef}
            id="private-cloud"
            data-theme="dark"
            data-nav-theme="dark"
            aria-labelledby="private-cloud-title"
            className="relative scroll-mt-[calc(4rem-1px)] border-t border-cloud-grid bg-surface shadow-[0_0_0_100vmax_var(--color-surface)] [clip-path:inset(0_-100vmax)] lg:-mx-px lg:border-x dark"
        >
            <div className="relative isolate overflow-hidden px-(--laravel-content-padding) pt-20 pb-28 max-sm:pb-12 lg:px-(--minimal-gutter) lg:pt-32 lg:pb-40">
                <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 -z-10 h-[min(100%,600px)] mask-x-from-90% mask-b-from-30% mask-b-to-80% mask-l-from-30% mask-l-to-80%"
                >
                    <svg className="pointer-events-none absolute inset-0 text-white/10" width="100%" height="100%">
                        <defs>
                            <pattern
                                id="dots-_R_ipf_"
                                x="-3"
                                y="-3"
                                width="9.5"
                                height="9.5"
                                patternUnits="userSpaceOnUse"
                            >
                                <rect x="1" y="1" width="1.5" height="1.5" fill="currentColor" rx="0.75"></rect>
                            </pattern>
                        </defs>
                        <rect fill="url(#dots-_R_ipf_)" width="100%" height="100%"></rect>
                    </svg>
                    <div
                        className="pointer-events-none absolute inset-0 opacity-20 [--play-state:running] [--primary-half:color-mix(in_oklab,var(--primary)_50%,transparent)] saturate-200 [--bg:#01000F] [--primary:#44aaff]"
                        aria-hidden="true"
                    >
                        <div
                            style={
                                {
                                    '--angle': '115deg',
                                    '--period': '640px',
                                    '--repeat': '706.16px',
                                    '--direction': '-1',
                                    '--duration': '12000ms',
                                } as React.CSSProperties
                            }
                            className="absolute inset-0 blur-md"
                        >
                            <div
                                style={
                                    {
                                        '--tile-index': '0',
                                        background:
                                            'repeating-linear-gradient(\n                        var(--angle),\n                        var(--primary) 0px,\n                        var(--primary) 50px,\n                        transparent 110px,\n                        transparent 150px,\n                        var(--primary-half) 240px,\n                        transparent 280px,\n                        var(--primary) 320px\n                    )',
                                    } as React.CSSProperties
                                }
                                className="absolute inset-y-0 left-[calc(var(--tile-index)*var(--repeat))] w-[var(--repeat)] [--scroll-x:calc(var(--direction)*var(--repeat))] [animation-duration:var(--duration)] motion-safe:animate-infinite-scroll-x [animation-play-state:var(--play-state)]!"
                            ></div>
                            <div
                                style={
                                    {
                                        '--tile-index': '1',
                                        background:
                                            'repeating-linear-gradient(\n                        var(--angle),\n                        var(--primary) 0px,\n                        var(--primary) 50px,\n                        transparent 110px,\n                        transparent 150px,\n                        var(--primary-half) 240px,\n                        transparent 280px,\n                        var(--primary) 320px\n                    )',
                                    } as React.CSSProperties
                                }
                                className="absolute inset-y-0 left-[calc(var(--tile-index)*var(--repeat))] w-[var(--repeat)] [--scroll-x:calc(var(--direction)*var(--repeat))] [animation-duration:var(--duration)] motion-safe:animate-infinite-scroll-x [animation-play-state:var(--play-state)]!"
                            ></div>
                            <div
                                style={
                                    {
                                        '--tile-index': '2',
                                        background:
                                            'repeating-linear-gradient(\n                        var(--angle),\n                        var(--primary) 0px,\n                        var(--primary) 50px,\n                        transparent 110px,\n                        transparent 150px,\n                        var(--primary-half) 240px,\n                        transparent 280px,\n                        var(--primary) 320px\n                    )',
                                    } as React.CSSProperties
                                }
                                className="absolute inset-y-0 left-[calc(var(--tile-index)*var(--repeat))] w-[var(--repeat)] [--scroll-x:calc(var(--direction)*var(--repeat))] [animation-duration:var(--duration)] motion-safe:animate-infinite-scroll-x [animation-play-state:var(--play-state)]!"
                            ></div>
                        </div>
                        <div
                            style={
                                {
                                    '--angle': '115deg',
                                    '--period': '640px',
                                    '--repeat': '706.16px',
                                    '--direction': '-1',
                                    '--duration': '3508.7719298245615ms',
                                } as React.CSSProperties
                            }
                            className="absolute inset-0 blur-md"
                        >
                            <div
                                style={
                                    {
                                        '--tile-index': '0',
                                        background:
                                            'repeating-linear-gradient(\n                        var(--angle),\n                        transparent 0px,\n                        var(--bg) calc(var(--period) / 5),\n                        var(--bg) calc(var(--period) / 4),\n                        transparent calc(var(--period) / 1.2),\n                        transparent var(--period)\n                    )',
                                    } as React.CSSProperties
                                }
                                className="absolute inset-y-0 left-[calc(var(--tile-index)*var(--repeat))] w-[var(--repeat)] [--scroll-x:calc(var(--direction)*var(--repeat))] [animation-duration:var(--duration)] motion-safe:animate-infinite-scroll-x [animation-play-state:var(--play-state)]!"
                            ></div>
                            <div
                                style={
                                    {
                                        '--tile-index': '1',
                                        background:
                                            'repeating-linear-gradient(\n                        var(--angle),\n                        transparent 0px,\n                        var(--bg) calc(var(--period) / 5),\n                        var(--bg) calc(var(--period) / 4),\n                        transparent calc(var(--period) / 1.2),\n                        transparent var(--period)\n                    )',
                                    } as React.CSSProperties
                                }
                                className="absolute inset-y-0 left-[calc(var(--tile-index)*var(--repeat))] w-[var(--repeat)] [--scroll-x:calc(var(--direction)*var(--repeat))] [animation-duration:var(--duration)] motion-safe:animate-infinite-scroll-x [animation-play-state:var(--play-state)]!"
                            ></div>
                            <div
                                style={
                                    {
                                        '--tile-index': '2',
                                        background:
                                            'repeating-linear-gradient(\n                        var(--angle),\n                        transparent 0px,\n                        var(--bg) calc(var(--period) / 5),\n                        var(--bg) calc(var(--period) / 4),\n                        transparent calc(var(--period) / 1.2),\n                        transparent var(--period)\n                    )',
                                    } as React.CSSProperties
                                }
                                className="absolute inset-y-0 left-[calc(var(--tile-index)*var(--repeat))] w-[var(--repeat)] [--scroll-x:calc(var(--direction)*var(--repeat))] [animation-duration:var(--duration)] motion-safe:animate-infinite-scroll-x [animation-play-state:var(--play-state)]!"
                            ></div>
                        </div>
                    </div>
                </div>
                <h2
                    id="private-cloud-title"
                    className="max-w-[760px] text-3xl/[1.3] font-medium tracking-heading text-pretty text-slate-light-4 sm:text-[32px]/[1.31]"
                >
                    {'Your own private cloud, fully managed and isolated,'}{' '}
                    <span className="text-[#A1AFC5]">{'with enterprise-level support.'}</span>
                </h2>
                <ul role="list" className="mt-12 flex flex-col gap-3.5 font-medium text-[#A1AFC5]">
                    <li className="flex items-start gap-2 text-base/[1.5] text-pretty">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="size-5 shrink-0 text-cloud-light-8"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="square"
                                strokeWidth="1.5"
                                d="m6 14.358 4.054 3.345L18 7"
                            ></path>
                        </svg>
                        {'Dedicated Kubernetes cluster in a private AWS account'}
                    </li>
                    <li className="flex items-start gap-2 text-base/[1.5] text-pretty">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="size-5 shrink-0 text-cloud-light-8"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="square"
                                strokeWidth="1.5"
                                d="m6 14.358 4.054 3.345L18 7"
                            ></path>
                        </svg>
                        {'Private networking and dedicated static IPs'}
                    </li>
                    <li className="flex items-start gap-2 text-base/[1.5] text-pretty">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="size-5 shrink-0 text-cloud-light-8"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="square"
                                strokeWidth="1.5"
                                d="m6 14.358 4.054 3.345L18 7"
                            ></path>
                        </svg>
                        {'Managed RDS and ElastiCache'}
                    </li>
                    <li className="flex items-start gap-2 text-base/[1.5] text-pretty">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            className="size-5 shrink-0 text-cloud-light-8"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="square"
                                strokeWidth="1.5"
                                d="m6 14.358 4.054 3.345L18 7"
                            ></path>
                        </svg>
                        {'Advanced RBAC and audit logging'}
                    </li>
                </ul>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                    <a
                        className="group/button relative isolate inline-flex items-center justify-center border text-center text-sm font-medium whitespace-nowrap select-none focus:outline-hidden focus-visible:shadow-xs-selected bg-(--btn-border) dark:bg-(--btn-bg) before:absolute before:inset-0 before:-z-10 before:bg-(--btn-bg) before:shadow-xs after:absolute after:inset-0 after:-z-10 hover:not-disabled:after:bg-(--btn-hover-overlay) dark:after:-inset-px data-disabled:before:shadow-none data-disabled:after:shadow-none border-slate-light-alpha-6 text-strong [--btn-hover-overlay:var(--color-slate-light-alpha-2)] before:hidden after:shadow-none disabled:opacity-60 dark:border-slate-dark-alpha-6 dark:text-white dark:[--btn-hover-overlay:var(--color-slate-dark-alpha-2)] h-10 cursor-pointer rounded-xs px-5 [--btn-bg:var(--color-slate-dark-alpha-3)] before:rounded-[1px] after:rounded-[1px] dark:after:rounded-xs"
                        href="/cloud/private-cloud"
                        target="_self"
                        rel="noopener noreferrer"
                    >
                        {'Explore Private Cloud'}
                    </a>
                    <a
                        className="group/button relative isolate inline-flex items-center justify-center border text-center text-sm font-medium whitespace-nowrap select-none focus:outline-hidden focus-visible:shadow-xs-selected bg-(--btn-border) dark:bg-(--btn-bg) before:absolute before:inset-0 before:-z-10 before:bg-(--btn-bg) before:shadow-xs after:absolute after:inset-0 after:-z-10 hover:not-disabled:after:bg-(--btn-hover-overlay) dark:after:-inset-px data-disabled:before:shadow-none data-disabled:after:shadow-none border-slate-light-alpha-6 text-strong [--btn-bg:transparent] [--btn-hover-overlay:var(--color-slate-light-alpha-2)] before:hidden after:shadow-none disabled:opacity-60 dark:border-slate-dark-alpha-6 dark:text-white dark:[--btn-hover-overlay:var(--color-slate-dark-alpha-2)] h-10 cursor-pointer rounded-xs px-5 before:rounded-[1px] after:rounded-[1px] dark:after:rounded-xs"
                        href="/cloud/contact"
                        target="_self"
                        rel="noopener noreferrer"
                    >
                        {'Talk to sales'}
                    </a>
                </div>
            </div>
            <ul
                role="list"
                aria-label="Compliance"
                className="grid grid-cols-3 border-t border-cloud-grid md:grid-cols-6"
            >
                <li className="border-cloud-grid md:border-r border-r">
                    <a
                        href="https://lrvl.co/trust-iso27001"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-32 items-center justify-center p-6 select-none hover:bg-white/[0.03] lg:h-40"
                    >
                        <svg
                            viewBox="245 118 350 430"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="ISO 27001"
                            className="[--badge-fg-muted:#687076] [--badge-fg:#2B2F31] [--badge-line:#F1F3F5] dark:[--badge-fg-muted:#A1AFC5] dark:[--badge-fg:#F1F3F5] dark:[--badge-line:#2A2E3D] overflow-visible h-13 sm:h-16"
                        >
                            <g className="origin-center transition-transform duration-200 ease-out [transform-box:fill-box] group-hover:scale-[0.97]">
                                <path
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.3"
                                    d="M421.25,122.51c94.81,0.09,171.59,77.02,171.5,171.83c-0.09,94.81-77.02,171.59-171.83,171.5
	c-94.69-0.09-171.43-76.84-171.5-171.54c-0.09-94.79,76.67-171.7,171.46-171.79C421,122.51,421.12,122.51,421.25,122.51z
	 M363.54,382.32c37.22-13.23,77.87-13.24,115.1-0.02l5.35-20.13c2.47,0,4.73-0.06,7.01,0.02c2.35-0.19,4.71-0.06,7.02,0.41
	c-1.61,8.35-3.64,16.62-6.1,24.76c6.34,3.5,12.64,6.67,18.63,10.35c5.99,3.67,11.66,7.81,17.45,11.74
	c69.6-63.78,65.26-172.26-0.27-230.7c-11.06,8.7-23.11,16.07-35.9,21.94c2.43,8.61,4.75,16.86,6.28,25.37h-14.25
	c-0.87-3.43-1.66-6.71-2.53-9.96c-0.75-3.4-1.74-6.73-2.98-9.98c-37.14,13.16-77.68,13.14-114.81-0.06l-5.37,20.19
	c-2.47,0-4.75,0.01-7.02,0c-2.32-0.02-4.64-0.06-7.4-0.1l6.47-25.53c-12.76-5.85-24.77-13.2-35.78-21.92
	c-69.16,63.07-66.25,171.54,0,230.89c11.09-8.71,23.16-16.09,35.96-21.98c-2.57-8.33-4.7-16.8-6.37-25.35h14.21L363.54,382.32z
	 M473.71,192.72c-0.08-0.56-0.2-1.11-0.35-1.66c-4.36-11.75-10.34-22.83-17.75-32.93c-4.77-6.63-10.79-12.27-17.72-16.6
	c-9.67-6.27-22.02-6.61-32.02-0.88c-6.43,3.61-12.1,8.43-16.69,14.2c-7.38,9.12-13.39,19.27-17.86,30.12
	c-1.05,2.43-2.01,4.9-3.13,7.64C402.3,204.85,439.59,204.89,473.71,192.72L473.71,192.72z M368.36,395.63
	c0.24,0.82,0.34,1.3,0.51,1.74c4.07,10.9,9.51,21.23,16.19,30.76c4.37,6.29,9.72,11.85,15.85,16.45
	c12.87,9.39,26.83,9.51,39.83,0.36c4.45-3.18,8.47-6.93,11.96-11.14c8.88-10.99,15.88-23.38,20.71-36.66
	c0.14-0.51,0.23-1.03,0.28-1.55C439.62,383.47,402.42,383.49,368.36,395.63z M461.24,446.13c20.17-5.08,39.08-14.27,55.52-27.01
	c-9.03-7.02-18.83-12.99-29.2-17.8c-3.94,8.03-7.56,15.86-11.58,23.48C471.83,432.4,466.89,439.55,461.24,446.13L461.24,446.13z
	 M381.09,446.19c-5.7-6.5-10.67-13.62-14.81-21.22c-4.1-7.68-7.71-15.61-11.65-23.66c-10.38,4.82-20.19,10.79-29.22,17.81
	C341.91,431.87,360.86,441.09,381.09,446.19L381.09,446.19z M487.04,186.97c7.59-2.56,26.63-14.36,29.28-18.12
	c-16.37-12.6-35.16-21.69-55.2-26.71C472.69,155.39,480.62,170.64,487.04,186.97L487.04,186.97z M380.81,142.25
	c-20.06,5.04-38.87,14.18-55.24,26.83c5.88,5.47,24.08,16.39,29.64,17.77C361.17,170.65,369.82,155.57,380.81,142.25z"
                                ></path>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out [transform-box:fill-box] group-hover:scale-110">
                                <path
                                    fill="var(--badge-fg)"
                                    d="M554.24,294.33c0.09,7.99-1.69,15.9-5.18,23.08c-4.48,8.77-12.01,15.6-21.18,19.2
	c-6.66,2.64-13.72,4.11-20.88,4.37c-8.34,0.66-16.73-0.25-24.73-2.67c-17.31-5.55-27.68-17.22-30.32-35.4
	c-1.31-8.28-0.78-16.74,1.55-24.79c3.51-12.28,12.64-22.15,24.61-26.62c10.26-3.9,21.32-5.26,32.22-3.95
	c6.26,0.42,12.4,1.91,18.16,4.39c13.65,5.63,23.18,18.23,24.88,32.9C553.83,287.98,553.96,291.17,554.24,294.33z M520.24,294.33
	c-0.28-4.25-0.42-8.53-0.89-12.76c-0.35-4.77-1.64-9.41-3.8-13.68c-2.39-4.75-7.33-7.68-12.64-7.49
	c-5.41-0.27-10.49,2.64-12.99,7.45c-1.76,3.35-2.9,6.98-3.38,10.73c-1.4,9.24-1.57,18.62-0.5,27.9c0.33,4.26,1.35,8.45,3.02,12.38
	c3.22,7.53,11.95,11.03,19.48,7.81c3.31-1.42,5.99-3.99,7.55-7.23c0.92-1.98,1.64-4.04,2.13-6.17
	C519.57,307.04,520.24,300.7,520.24,294.33L520.24,294.33z"
                                ></path>
                                <path
                                    fill="var(--badge-fg)"
                                    d="M424.39,279.9c-0.59-1.63-1.04-2.94-1.52-4.24c-3.26-8.76-9.82-13.22-18.88-14.19
	c-3.45-0.53-6.98-0.34-10.35,0.56c-2.21,0.64-4.2,1.86-5.77,3.55c-3.23,3.57-2.88,7.59,1.22,10.09c2.39,1.41,4.97,2.48,7.65,3.18
	c5.64,1.55,11.41,2.67,17.07,4.19c6.58,1.59,12.86,4.21,18.62,7.77c6.19,3.85,10.16,10.44,10.66,17.71
	c1.05,7.38-1.02,14.86-5.72,20.65c-3.57,4.19-8.21,7.33-13.43,9.08c-6.98,2.35-14.37,3.29-21.72,2.76
	c-8.65-0.47-17.12-2.66-24.92-6.44c-0.34-0.16-0.72-0.26-1.3-0.46l-3.32,4.67h-11.72v-32.41c2.02-0.31,4.08-0.39,6.12-0.25
	c1.98-0.05,3.96-0.01,6.19-0.01c0.41,1.07,0.77,2.07,1.18,3.05c4.08,9.72,10.93,16.23,21.5,18.26c3.51,0.81,7.16,0.73,10.63-0.23
	c1.9-0.56,3.67-1.46,5.24-2.67c3.03-2.16,3.74-6.37,1.59-9.4c-0.44-0.62-0.98-1.16-1.6-1.6c-2.55-1.88-5.38-3.36-8.38-4.38
	c-5.81-2.02-11.8-3.5-17.66-5.37c-4.09-1.23-8.11-2.68-12.04-4.34c-7.47-3.32-12.94-8.72-14.6-16.93
	c-2.65-13.11,2.86-24.51,14.88-30.85c5.15-2.63,10.82-4.1,16.59-4.33c10.95-0.81,21.94,1.18,31.91,5.78
	c0.36,0.17,0.74,0.29,1.39,0.54l2.43-4.06h12.34v30.25c-2.29,0.02-4.63,0.06-6.96,0.07C429.31,279.91,426.93,279.9,424.39,279.9z"
                                ></path>
                                <path
                                    fill="var(--badge-fg)"
                                    d="M350.48,326.07v12.19h-52.13v-12.19c1.61,0,3.18,0.03,4.73-0.01c1.09,0,2.18-0.09,3.26-0.27
	c1.65-0.16,2.97-1.46,3.16-3.11c0.24-1.27,0.4-2.55,0.46-3.83c0.03-16.5,0.03-33.01,0-49.51c-0.01-5.84-1.4-7.17-7.24-7.27
	c-1.38-0.02-2.77,0-4.37,0v-12.13h51.77c0.68,3.94,0.74,7.97,0.17,11.93c-0.72,0.07-1.48,0.16-2.25,0.21
	c-0.77,0.05-1.59,0-2.39,0.02c-5.32,0.19-6.58,1.33-6.58,6.58c-0.05,16.9-0.05,33.8,0,50.7c0.02,5.42,1.29,6.59,6.74,6.69
	C347.29,326.09,348.76,326.07,350.48,326.07z"
                                ></path>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:translate-y-1">
                                <path
                                    fill="var(--badge-fg)"
                                    d="M512.55,513.52c0.03,5.2-1.08,10.34-3.25,15.07c-4.09,9.13-12.99,15.15-22.98,15.55
	c-3.57,0.33-7.17,0.04-10.63-0.87c-8.88-2.21-15.95-8.92-18.64-17.67c-2.7-7.87-2.74-16.41-0.12-24.3
	c3.25-10.7,12.82-18.24,23.98-18.89c5.97-0.65,12,0.55,17.27,3.43c7.04,3.97,11.93,10.88,13.33,18.84
	C512.09,507.57,512.22,510.57,512.55,513.52z M475.33,513.19l0.5,0.04c0,2.28-0.15,4.57,0.03,6.84c0.03,3.98,0.88,7.9,2.49,11.54
	c0.92,2.05,2.94,3.39,5.18,3.45c2.36,0.16,4.57-1.19,5.51-3.36c0.8-1.59,1.38-3.28,1.72-5.03c1.35-7.93,1.5-16.02,0.44-23.99
	c-0.35-2.54-1.02-5.04-1.98-7.42c-0.74-2.25-2.86-3.76-5.23-3.72c-2.46-0.09-4.71,1.34-5.68,3.59c-0.67,1.22-1.13,2.54-1.36,3.91
	C476.31,503.75,475.85,508.47,475.33,513.19L475.33,513.19z"
                                ></path>
                                <path
                                    fill="var(--badge-fg)"
                                    d="M449.56,513.5c0.33,5.28-0.71,10.55-3.01,15.31c-4.26,9.29-13.51,15.27-23.72,15.37
	c-4.57,0.34-9.16-0.39-13.41-2.12c-7.2-2.96-12.7-8.97-15.01-16.4c-2.66-7.77-2.74-16.19-0.24-24.02
	c3.22-11.17,13.31-18.96,24.93-19.26c9.09-0.45,17.07,2.04,23.27,9.06c4.25,4.93,6.76,11.11,7.15,17.61
	C449.66,510.51,449.56,512.01,449.56,513.5z M429.4,514.04c-0.27-4.2-0.28-7.4-0.73-10.52c-0.38-2.74-1.04-5.44-1.97-8.04
	c-0.71-2.38-2.92-4-5.4-3.98c-2.58-0.11-4.93,1.5-5.76,3.95c-0.91,1.98-1.5,4.1-1.74,6.26c-0.37,6.42-0.59,12.87-0.5,19.3
	c-0.07,3.69,0.77,7.35,2.43,10.65c1.3,2.94,4.74,4.27,7.69,2.97c1.23-0.55,2.24-1.5,2.85-2.71c0.95-1.63,1.58-3.42,1.85-5.29
	c0.61-4.52,0.93-9.06,1.26-12.59H429.4z"
                                ></path>
                                <path
                                    fill="var(--badge-fg)"
                                    d="M280.47,496.31c0.33,0.14,0.68,0.24,1.03,0.32c3.46-0.05,6.31,2.72,6.36,6.18c0,0.21,0,0.42-0.02,0.62
	c0.29,4.05-2.47,7.68-6.44,8.49c-1.37,0.23-2.77,0.3-4.16,0.21c-4.38-0.1-7.97-3.5-8.32-7.87c-0.81-5.63,1.27-11.28,5.53-15.05
	c4.5-4,10.22-6.36,16.23-6.7c7.25-1,14.63,0.46,20.96,4.14c6.99,4,10.41,12.21,8.32,19.99c-1.02,4.01-3.65,7.42-7.27,9.42
	c-4.13,2.4-8.55,4.25-13.15,5.53c-3.32,1.02-6.69,1.92-9.94,3.14c-3.05,0.86-5.67,2.84-7.34,5.54c0.65-0.16,1.29-0.35,1.92-0.58
	c5.35-2.52,11.42-3.07,17.14-1.55c1.82,0.5,3.67,0.9,5.53,1.21c4.03,0.6,5.64-0.73,6.12-4.87c0.07-0.59,0.1-1.18,0.19-2.15
	c3.09-0.21,6.19-0.2,9.28,0.04c0.36,5.41,0.36,10.6-2.29,15.42c-2.47,4.51-6.73,5.96-11.46,6.37c-4.57,0.3-9.16-0.25-13.53-1.63
	c-2.86-0.82-5.71-1.74-8.62-2.34c-2.87-0.59-5.84-0.96-7.63,2.2h-9.87c-0.43-4.5,0.41-9.04,2.45-13.08
	c2.56-4.64,6.26-8.55,10.75-11.36c3.35-2.31,6.87-4.38,10.29-6.58c1.27-0.78,2.5-1.63,3.67-2.55c2.56-1.99,3.99-5.1,3.84-8.34
	c0.06-2.97-1.7-5.68-4.44-6.84C290.51,491.27,284.46,492.33,280.47,496.31z"
                                ></path>
                                <path
                                    fill="var(--badge-fg)"
                                    d="M344.49,484.02c0.12,1.91,0.21,3.43,0.32,5.33c0.39-0.31,0.77-0.66,1.11-1.03
	c3.68-5.03,8.82-6.21,14.56-5.21c2.9,0.64,5.76,1.47,8.56,2.47c1.7,0.52,3.39,1.11,5.07,1.7c1.39,0.56,2.97,0.23,4.03-0.82l1-2.32
	h7.52c0.53,1.64,0.45,3.41-0.23,4.99c-1.75,3.99-3.48,8-5.52,11.84c-2.61,4.9-5.61,9.6-8.28,14.47c-3.8,7.36-5.81,15.5-5.89,23.78
	c-0.04,0.97-0.1,1.94-0.16,3.08h-19.23c-0.47-2.23-0.54-4.53-0.21-6.79c0.57-8.52,4.26-16.53,10.38-22.49
	c4.04-3.97,8.24-7.77,12.35-11.66c0.92-0.88,1.77-1.83,3.16-3.27c-1.18,0.27-1.68,0.33-2.15,0.49c-4.11,1.23-8.46,1.41-12.66,0.54
	c-2.24-0.43-4.5-0.74-6.77-0.91c-3.12-0.38-5.95,1.84-6.33,4.96c0,0.03-0.01,0.06-0.01,0.08c-0.28,1.46-0.46,2.93-0.54,4.42
	c-0.09,0.96-0.09,1.94-0.15,3.06h-10.3v-26.59c1.71-0.04,3.36-0.1,5.01-0.13C340.79,484.01,342.49,484.02,344.49,484.02z"
                                ></path>
                                <path
                                    fill="var(--badge-fg)"
                                    d="M528.01,491.62c5.53-0.88,11.03-1.71,13.84-7.47h14.92c0.05,1.1,0.12,2.15,0.13,3.21
	c0.01,13.5,0.01,27.01,0,40.51c0,0.7-0.02,1.39,0,2.09c0.1,3.04,1.04,4.05,4.14,4.24c1.47,0.09,2.95,0.02,4.58,0.02
	c0.32,2.59,0.4,5.2,0.25,7.8c-2.37,0.59-32.92,0.79-37.81,0.27v-7.71c2.74-0.88,5.92,0.44,9.02-1.59c0.4-1.06,0.66-2.16,0.78-3.28
	c0.08-9.43,0.05-18.87,0.04-28.3c-0.06-0.49-0.16-0.97-0.31-1.44H528L528.01,491.62z"
                                ></path>
                            </g>
                        </svg>
                    </a>
                </li>
                <li className="border-cloud-grid md:border-r border-r">
                    <a
                        href="https://lrvl.co/trust-soc2-type2"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-32 items-center justify-center p-6 select-none hover:bg-white/[0.03] lg:h-40"
                    >
                        <svg
                            viewBox="0 0 82 69"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="SOC2 Type II"
                            className="[--badge-fg-muted:#687076] [--badge-fg:#2B2F31] [--badge-line:#F1F3F5] dark:[--badge-fg-muted:#A1AFC5] dark:[--badge-fg:#F1F3F5] dark:[--badge-line:#2A2E3D] overflow-visible h-11 sm:h-14"
                        >
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                                <text
                                    fill="var(--badge-fg)"
                                    xmlSpace="preserve"
                                    className="font-sans"
                                    font-size="10"
                                    letter-spacing="0em"
                                >
                                    <tspan x="26.316" y="7.6448">
                                        {'AICPA'}
                                    </tspan>
                                </text>
                                <line
                                    x1="7.5376"
                                    y1="14.8721"
                                    x2="74.1376"
                                    y2="14.8721"
                                    stroke="var(--badge-line)"
                                    strokeDasharray="2 2"
                                ></line>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:scale-110">
                                <text
                                    fill="var(--badge-fg)"
                                    xmlSpace="preserve"
                                    className="font-sans"
                                    font-size="26"
                                    font-weight="bold"
                                    letter-spacing="0em"
                                >
                                    <tspan x="4.18613" y="42.2812">
                                        {'SOC2'}
                                    </tspan>
                                </text>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:translate-y-0.5">
                                <line
                                    x1="7.5376"
                                    y1="49.8721"
                                    x2="74.1376"
                                    y2="49.8721"
                                    stroke="var(--badge-line)"
                                    strokeDasharray="2 2"
                                ></line>
                                <text
                                    fill="var(--badge-fg)"
                                    xmlSpace="preserve"
                                    className="font-sans"
                                    font-size="14"
                                    font-weight="500"
                                    letter-spacing="0em"
                                >
                                    <tspan x="17.1646" y="68.5539">
                                        {'TYPE II'}
                                    </tspan>
                                </text>
                            </g>
                        </svg>
                    </a>
                </li>
                <li className="border-cloud-grid md:border-r">
                    <a
                        href="https://lrvl.co/trust-hipaa"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-32 items-center justify-center p-6 select-none hover:bg-white/[0.03] lg:h-40"
                    >
                        <svg
                            viewBox="0 0 52 31"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="HIPAA"
                            className="[--badge-fg-muted:#687076] [--badge-fg:#2B2F31] [--badge-line:#F1F3F5] dark:[--badge-fg-muted:#A1AFC5] dark:[--badge-fg:#F1F3F5] dark:[--badge-line:#2A2E3D] overflow-visible h-11 sm:h-14"
                        >
                            <g className="transition-transform duration-200 ease-out group-hover:-translate-y-px">
                                <path
                                    d="M33.662 1.058c5.413 0 10.095 3.053 12.456 7.49h1.18C44.856 3.501 39.645 0 33.661 0c-3.5 0-6.716 1.18-9.321 3.216.366.163.773.325 1.14.447 2.36-1.628 5.17-2.605 8.181-2.605"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.2"
                                ></path>
                            </g>
                            <g className="transition-transform duration-200 ease-out group-hover:translate-y-px">
                                <path
                                    d="M33.665 29.268a14 14 0 0 1-11.031-5.332H21.33c2.768 3.867 7.246 6.39 12.375 6.39s9.606-2.523 12.374-6.39h-1.302c-2.646 3.215-6.635 5.332-11.113 5.332"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.2"
                                ></path>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:-translate-x-px group-hover:scale-105">
                                <path
                                    d="M9.159 5.047s-3.867 1.71-6.757 1.71c-.61 0-1.995-.163-2.402-1.058 1.588-.123 5.048-.815 7.083-1.507.122.937 2.076.855 2.076.855m.325-.04C8.102 5.78 4.642 6.838 2.688 7c.285.367 1.71.692 3.052.57 2.158-.163 4.478-1.506 5.048-1.995-.53-.08-.53-.65-1.303-.57m1.547.814c-.488.325-2.89 1.71-5.007 1.994.774.733 2.402.53 3.135.285 1.14-.325 3.297-1.669 3.297-1.669s-.855-.732-1.425-.61m1.588.692c-.367.285-2.768 1.547-3.42 1.75.367.122.774.163 1.222.204.203-.57.936-1.018 1.384-1.222.57-.285 1.343-.529 2.401-.366.122-.081.204-.163.204-.163s-1.384-.081-1.791-.203m1.954.244c-.041.04-.122.081-.204.163.407.163.774.529.855.61.204-.447.122-.936.122-.936s-.57 0-.773.163m.244-1.221c-2.157 0-1.669-2.076-1.669-2.483s-.04-1.303-1.384-1.14S8.141 3.5 7.368 3.989c0 .366 1.017.936 2.442.733.122 0 1.384-.245 1.466-.204.08.04-1.018.366-.977.407.366.204.57.489.854.57.082 0 1.14-.203 1.303-.122.04.04-.773.285-.733.326.448.162.774.407.977.57.082 0 .855-.082.936-.082s-.488.204-.447.204c.488.081.895.081 1.14.081.325 0 .773-.122.936 0 .122.081-.326-.936-.448-.936m15.957.163c-1.588-.123-5.048-.815-7.083-1.507-.122.937-2.076.855-2.076.855s3.867 1.629 6.757 1.71c.692.04 1.75-.204 2.402-1.058m-2.687 1.343c-1.954-.163-5.414-1.221-6.798-1.995-.773-.122-.773.489-1.302.61.57.449 2.89 1.792 5.047 1.996.448 0 1.791.04 3.053-.611m-9.77-.61s2.158 1.302 3.298 1.668c.733.204 2.36.407 3.134-.285-2.116-.285-4.518-1.669-5.007-1.994-.57-.122-1.424.61-1.424.61m-1.872.244.204.203c.692-.244 1.75.04 2.28.244.447.204.976.53 1.424 1.303.407-.04.855-.081 1.221-.204-.651-.203-3.053-1.465-3.42-1.75-.406.163-1.709.204-1.709.204m-.977-.041s-.122.57.163 1.018c.163-.245.407-.489.855-.693-.122-.08-.204-.162-.285-.203-.204-.163-.733-.122-.733-.122m3.542-4.681c-1.344-.163-1.384.732-1.384 1.14 0 .406.488 2.482-1.67 2.482-.121 0-.57.977-.488.977.204-.122.61 0 .936 0 .285 0 .692 0 1.14-.08.082 0-.488-.205-.448-.205.082 0 .896.082.937.082.162-.163.529-.448.977-.57.04-.04-.774-.285-.733-.326.163-.081 1.221.122 1.302.122.285-.08.489-.366.855-.57.041-.04-1.058-.366-.977-.406s1.344.244 1.466.203c1.425.163 2.442-.366 2.442-.733-.732-.529-3.012-1.954-4.355-2.116m-2.687 17.91c.326.163.57.407.651.774.082.325 0 .61-.285.854a2.14 2.14 0 0 1-.854.448c.407.041.732.204 1.058.367.04-.041.081-.041.122-.082.448-.285.855-.855.814-1.547a2.13 2.13 0 0 0-.895-1.546c-.53-.326-1.14-.408-1.67-.408-.447 0-.895-.04-1.302-.203s-.61-.366-.61-.651c0-.326.122-.733.366-.977.122-.082.244-.204.407-.245-.04 0-.122-.04-.163-.04a4 4 0 0 1-1.099-.407 2.5 2.5 0 0 0-.57 1.547c0 .325.122.732.326 1.017.244.285.529.448.773.57.57.244 1.14.285 1.67.285.528.081.935.081 1.261.244m-.122 5.333c-.204-.244-.53-.407-.855-.489a2.7 2.7 0 0 1-.773-.366c-.407-.285-.448-1.1 0-1.343.04-.041.081-.041.122-.082l-.733-.244c-.203.244-.326.53-.326.814-.04.407.123.896.448 1.14.61.57 1.344.448 1.67.773.406.285.447.733.365 1.1-.122.732-.773.691-.732.732 0 .04.081.082.285.04.203 0 .57-.203.692-.61a1.8 1.8 0 0 0 .122-.692.86.86 0 0 0-.285-.773m-1.547 1.262c-.04-.367 0-.814.367-1.1l.08-.08c-.121-.082-.284-.123-.406-.204l-.082.081c-.203.244-.325.53-.325.814 0 .244.04.489.122.692a.97.97 0 0 0 .692.61c.203 0 .285-.04.285-.04.04-.081-.61 0-.733-.773m2.483-3.012c0-.448-.326-.937-.733-1.14-.407-.244-.936-.244-1.261-.326-.367-.081-.733-.244-.977-.448-.245-.244-.367-.529-.285-.855.081-.285.244-.529.488-.692-.081 0-.122-.04-.203-.04l-.733-.245a2.13 2.13 0 0 0-.407 1.059c-.082.692.366 1.262.814 1.547a3.14 3.14 0 0 0 1.425.488c.447 0 .732.081.977.244.447.285.407 1.059 0 1.344-.163.122-.367.203-.53.285.204.081.407.163.611.285.122-.082.285-.163.407-.285.285-.326.448-.814.407-1.221m.61-7.368c-.528-.448-1.18-.61-1.75-.652-.61-.04-1.058 0-1.546-.081-.937-.122-1.873-.651-1.791-1.14 0-.651.488-1.058 1.22-1.262-.57-.081-1.14-.203-1.668-.448-.04 0-.04-.04-.04-.04-.49.448-.774 1.221-.734 1.872 0 .407.204.814.448 1.1.244.284.53.488.814.61.57.285 1.18.407 1.75.488s1.181 0 1.588.041c.448.04.855.163 1.1.407.243.204.365.61.365.977 0 .285-.244.489-.61.651a5 5 0 0 1-.407.122c.407.163.773.408 1.18.611.204-.122.367-.244.53-.448a1.34 1.34 0 0 0 .325-1.017c.04-.652-.203-1.384-.773-1.791m-2.36-8.508-.448 1.018v2.483h.814c0-.855 0-1.71.04-2.483zm0-1.425.448-.814v-.488c0-.244-.204-.326-.448-.326s-.448.082-.448.326v.488zm-.407 6.758c0 .732 0 1.506.04 2.238h.733c0-.732 0-1.506.04-2.238zm.04 3.826c0 .651 0 1.343.041 1.954h.652c0-.652.04-1.303.04-1.954zm.611 5.088c0-.651.04-1.302.04-1.994h-.61c0 .692.04 1.343.04 1.994zm-.04 2.687c0-.489.04-1.058.04-1.628h-.488c0 .57.04 1.099.04 1.628zm-.408.855c.041 2.035.122 3.338.204 3.297.04-.04.122-1.303.163-3.297zm.204-23.854c-.61 0-1.14.488-1.14 1.14 0 .61.489 1.14 1.14 1.14.61 0 1.14-.489 1.14-1.14 0-.652-.489-1.14-1.14-1.14m0 2.36c-.367 0-.692-.203-.774-.121-.122.081.163.651.774.651.61 0 .895-.57.773-.651-.081-.082-.407.122-.773.122m4.03 10.422c0 .407-.204.814-.448 1.099s-.53.488-.814.61c-.407-.366-.936-.61-1.466-.732.814-.163 1.588-.652 1.506-1.1 0-.732-.65-1.18-1.587-1.383-1.628-.326-4.274.244-5.82-1.792a2.15 2.15 0 0 1-.327-.895c-.04-.326-.04-.57 0-.855.082-.57.367-1.18.815-1.506.895-.692 1.79-.733 2.564-.814.407 0 1.018.407 1.262.814 0 .081-.04.122-.082.203-.203.285-.814.408-1.14.408-.61.04-.976-.611-1.75.244-.203.163-.244.57-.285.855-.04.325-.04.57.123.773.284.489 1.099.814 1.953.977.448.081.855.081 1.384.122.53 0 1.1.082 1.629.204.57.162 1.14.366 1.669.814.57.488.895 1.22.814 1.954m-5.7-6.961q0 .122.123.122.122 0 .122-.122t-.122-.122-.122.122m6.677 2.768a2.15 2.15 0 0 1-.326.895c-.366.489-.814.855-1.262 1.059a4 4 0 0 0-.936-.489c-.285-.122-.57-.244-.855-.325-.04 0-.081 0-.122-.041h.04c.855-.122 1.67-.489 1.954-.977.163-.203.163-.448.123-.773-.041-.285-.082-.692-.285-.855-.814-.855-1.14-.204-1.75-.244-.367 0-1.181-.204-1.181-.611.244-.407.895-.855 1.262-.814.732.081 1.628.122 2.564.814.448.366.774.977.814 1.506 0 .326.041.53-.04.855M17.14 7.327q0-.122-.122-.122t-.122.122.122.122c.04 0 .122-.04.122-.122"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:scale-110">
                                <path
                                    d="M27.148 19.5h-1.466v-3.013h-2.85v3.012h-1.424v-7.042h1.466v2.85h2.849v-2.85h1.465v7.042z"
                                    fill="var(--badge-fg)"
                                ></path>
                                <path d="M30.445 19.5H28.98v-7.043h1.465z" fill="var(--badge-fg)"></path>
                                <path
                                    d="M33.744 17.016V19.5h-1.466v-7.042h2.768c.53 0 .977.082 1.384.285s.692.488.937.814c.203.367.325.774.325 1.221 0 .692-.244 1.222-.692 1.629q-.733.61-1.954.61zm0-1.18h1.302c.367 0 .692-.082.896-.285.203-.163.285-.448.285-.774 0-.325-.082-.61-.285-.854-.204-.204-.489-.326-.855-.326h-1.343z"
                                    fill="var(--badge-fg)"
                                ></path>
                                <path
                                    d="M42.291 18.034h-2.564l-.489 1.465h-1.547l2.606-7.042h1.343l2.646 7.042h-1.547zm-2.157-1.18h1.75l-.895-2.647z"
                                    fill="var(--badge-fg)"
                                ></path>
                                <path
                                    d="M49.454 18.034H46.89l-.489 1.465h-1.547l2.606-7.042h1.343l2.646 7.042h-1.547zm-2.157-1.18h1.75l-.895-2.647z"
                                    fill="var(--badge-fg)"
                                ></path>
                            </g>
                        </svg>
                    </a>
                </li>
                <li className="border-cloud-grid md:border-r border-r max-md:border-t">
                    <a
                        href="https://lrvl.co/trust-gdpr"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-32 items-center justify-center p-6 select-none hover:bg-white/[0.03] lg:h-40"
                    >
                        <svg
                            viewBox="0 0 103 102"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="GDPR"
                            className="[--badge-fg-muted:#687076] [--badge-fg:#2B2F31] [--badge-line:#F1F3F5] dark:[--badge-fg-muted:#A1AFC5] dark:[--badge-fg:#F1F3F5] dark:[--badge-line:#2A2E3D] h-16 sm:h-20"
                        >
                            <text
                                fill="var(--badge-fg)"
                                xmlSpace="preserve"
                                font-size="22"
                                font-weight="bold"
                                letter-spacing="0em"
                                className="font-sans"
                            >
                                <tspan x="20.7003" y="58.5664">
                                    {'GDPR'}
                                </tspan>
                            </text>
                            <g className="origin-center animate-spin [animation-duration:8s] [animation-fill-mode:both] [animation-play-state:paused] [transform-box:fill-box] group-hover:[animation-play-state:running] [&>path]:origin-center [&>path]:animate-spin [&>path]:[animation-direction:reverse] [&>path]:[animation-duration:8s] [&>path]:[animation-fill-mode:both] [&>path]:[animation-play-state:paused] [&>path]:[transform-box:fill-box] [&>path]:group-hover:[animation-play-state:running]">
                                <path
                                    d="M51.2988 0L52.956 5.08874L58.3179 5.08891L53.9801 8.23414L55.6368 13.323L51.2988 10.1781L46.9608 13.3229L48.6176 8.23405L44.2798 5.08883L49.6417 5.08866L51.2988 0Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M51.2988 88.377L52.956 93.4656L58.3179 93.4659L53.9801 96.6111L55.6368 101.7L51.2988 98.5552L46.9608 101.7L48.6176 96.6111L44.2798 93.4659L49.6417 93.4656L51.2988 88.377Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M95.5815 44.1885L97.2387 49.2772L102.601 49.2774L98.2628 52.4226L99.9196 57.5114L95.5815 54.3666L91.2435 57.5114L92.9003 52.4226L88.5625 49.2774L93.9244 49.2772L95.5815 44.1885Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M7.01905 44.1885L8.6762 49.2772L14.0381 49.2774L9.70033 52.4226L11.3571 57.5114L7.01905 54.3666L2.68103 57.5114L4.33777 52.4226L0 49.2774L5.3619 49.2772L7.01905 44.1885Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M89.6753 22.0947L91.3325 27.1835L96.6943 27.1836L92.3566 30.3289L94.0133 35.4177L89.6753 32.2729L85.3373 35.4177L86.994 30.3289L82.6562 27.1836L88.0181 27.1835L89.6753 22.0947Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M73.439 5.89258L75.0961 10.9813L80.458 10.9815L76.1202 14.1267L77.777 19.2155L73.439 16.0707L69.101 19.2155L70.7577 14.1267L66.4199 10.9815L71.7818 10.9813L73.439 5.89258Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M29.1592 82.4854L30.8163 87.574L36.1782 87.5743L31.8405 90.7195L33.4972 95.8084L29.1592 92.6635L24.8212 95.8084L26.4779 90.7195L22.1401 87.5743L27.502 87.574L29.1592 82.4854Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M12.9224 66.2822L14.5795 71.371L19.9414 71.3711L15.6037 74.5164L17.2604 79.6053L12.9224 76.4604L8.58435 79.6053L10.2411 74.5164L5.90332 71.3711L11.2652 71.371L12.9224 66.2822Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M12.9224 22.0947L14.5795 27.1835L19.9414 27.1836L15.6037 30.3289L17.2604 35.4177L12.9224 32.2729L8.58435 35.4177L10.2411 30.3289L5.90332 27.1836L11.2652 27.1835L12.9224 22.0947Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M89.6753 66.2822L91.3325 71.371L96.6943 71.3711L92.3566 74.5164L94.0133 79.6053L89.6753 76.4604L85.3373 79.6053L86.994 74.5164L82.6562 71.3711L88.0181 71.371L89.6753 66.2822Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M29.1592 5.89258L30.8163 10.9813L36.1782 10.9815L31.8405 14.1267L33.4972 19.2155L29.1592 16.0707L24.8212 19.2155L26.4779 14.1267L22.1401 10.9815L27.502 10.9813L29.1592 5.89258Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M73.439 82.4854L75.0961 87.574L80.458 87.5743L76.1202 90.7195L77.777 95.8084L73.439 92.6635L69.101 95.8084L70.7577 90.7195L66.4199 87.5743L71.7818 87.574L73.439 82.4854Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                            </g>
                        </svg>
                    </a>
                </li>
                <li className="border-cloud-grid md:border-r border-r max-md:border-t">
                    <a
                        href="https://lrvl.co/trust-ccpa"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-32 items-center justify-center p-6 select-none hover:bg-white/[0.03] lg:h-40"
                    >
                        <svg
                            viewBox="0 0 90 82"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="CCPA"
                            className="[--badge-fg-muted:#687076] [--badge-fg:#2B2F31] [--badge-line:#F1F3F5] dark:[--badge-fg-muted:#A1AFC5] dark:[--badge-fg:#F1F3F5] dark:[--badge-line:#2A2E3D] h-13 sm:h-16"
                        >
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:scale-95">
                                <path
                                    d="M43.8989 0V26.6735L43.9281 26.6969V36.5066L36.5438 30.0516V7.32295H14.4814V30.7675L27.7656 51.0064L45.1174 61.646L53.5742 73.209H71.6799V60.7518L55.1901 46.3426H66.9343L79.8503 57.3738V81.3414H49.7315L39.7231 67.4904L22.0878 56.3744L6.31396 33.0234V0H43.8989Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.2"
                                ></path>
                                <path
                                    d="M86 14.0118H80.3544V4.14071C80.3544 3.04198 79.9161 1.98999 79.1388 1.2127C78.3585 0.435401 77.3007 0 76.1961 0H60.5216C59.42 0 58.3622 0.435401 57.579 1.2127C56.7988 1.98999 56.3605 3.04197 56.3605 4.14363V14.0147H50.7178V39.382H86V14.0147V14.0118ZM72.9116 13.6553H63.926V7.28496H72.9116V13.6553Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.2"
                                ></path>
                            </g>
                            <g className="origin-center transition-transform duration-200 ease-out group-hover:scale-105">
                                <text
                                    fill="var(--badge-fg)"
                                    xmlSpace="preserve"
                                    className="font-sans"
                                    font-size="22"
                                    font-weight="bold"
                                >
                                    <tspan x="14.0303" y="39.2695">
                                        {'CCPA'}
                                    </tspan>
                                </text>
                                <text
                                    fill="var(--badge-fg)"
                                    xmlSpace="preserve"
                                    className="font-sans"
                                    font-size="14"
                                    font-weight="500"
                                >
                                    <tspan x="3.18457" y="61.4513">
                                        {'COMPLIANT'}
                                    </tspan>
                                </text>
                            </g>
                        </svg>
                    </a>
                </li>
                <li className="border-cloud-grid max-md:border-t">
                    <a
                        href="https://lrvl.co/trust-dpf"
                        target="_blank"
                        rel="noopener"
                        className="group flex h-32 items-center justify-center p-6 select-none hover:bg-white/[0.03] lg:h-40"
                    >
                        <svg
                            viewBox="0 0 103 102"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="DPF"
                            className="[--badge-fg-muted:#687076] [--badge-fg:#2B2F31] [--badge-line:#F1F3F5] dark:[--badge-fg-muted:#A1AFC5] dark:[--badge-fg:#F1F3F5] dark:[--badge-line:#2A2E3D] h-16 sm:h-20"
                        >
                            <text
                                fill="var(--badge-fg)"
                                xmlSpace="preserve"
                                font-size="22"
                                font-weight="bold"
                                letter-spacing="0em"
                                className="font-sans"
                            >
                                <tspan x="29.8526" y="58.5664">
                                    {'DPF'}
                                </tspan>
                            </text>
                            <g className="origin-center animate-spin [animation-duration:8s] [animation-fill-mode:both] [animation-play-state:paused] [transform-box:fill-box] group-hover:[animation-play-state:running] [&>path]:origin-center [&>path]:animate-spin [&>path]:[animation-direction:reverse] [&>path]:[animation-duration:8s] [&>path]:[animation-fill-mode:both] [&>path]:[animation-play-state:paused] [&>path]:[transform-box:fill-box] [&>path]:group-hover:[animation-play-state:running]">
                                <path
                                    d="M51.2988 0L52.956 5.08874L58.3179 5.08891L53.9801 8.23414L55.6368 13.323L51.2988 10.1781L46.9608 13.3229L48.6176 8.23405L44.2798 5.08883L49.6417 5.08866L51.2988 0Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M51.2988 88.377L52.956 93.4656L58.3179 93.4659L53.9801 96.6111L55.6368 101.7L51.2988 98.5552L46.9608 101.7L48.6176 96.6111L44.2798 93.4659L49.6417 93.4656L51.2988 88.377Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M95.5815 44.1885L97.2387 49.2772L102.601 49.2774L98.2628 52.4226L99.9196 57.5114L95.5815 54.3666L91.2435 57.5114L92.9003 52.4226L88.5625 49.2774L93.9244 49.2772L95.5815 44.1885Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M7.01905 44.1885L8.6762 49.2772L14.0381 49.2774L9.70033 52.4226L11.3571 57.5114L7.01905 54.3666L2.68103 57.5114L4.33777 52.4226L0 49.2774L5.3619 49.2772L7.01905 44.1885Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M89.6753 22.0947L91.3325 27.1835L96.6943 27.1836L92.3566 30.3289L94.0133 35.4177L89.6753 32.2729L85.3373 35.4177L86.994 30.3289L82.6562 27.1836L88.0181 27.1835L89.6753 22.0947Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M73.439 5.89258L75.0961 10.9813L80.458 10.9815L76.1202 14.1267L77.777 19.2155L73.439 16.0707L69.101 19.2155L70.7577 14.1267L66.4199 10.9815L71.7818 10.9813L73.439 5.89258Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M29.1592 82.4854L30.8163 87.574L36.1782 87.5743L31.8405 90.7195L33.4972 95.8084L29.1592 92.6635L24.8212 95.8084L26.4779 90.7195L22.1401 87.5743L27.502 87.574L29.1592 82.4854Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M12.9224 66.2822L14.5795 71.371L19.9414 71.3711L15.6037 74.5164L17.2604 79.6053L12.9224 76.4604L8.58435 79.6053L10.2411 74.5164L5.90332 71.3711L11.2652 71.371L12.9224 66.2822Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M12.9224 22.0947L14.5795 27.1835L19.9414 27.1836L15.6037 30.3289L17.2604 35.4177L12.9224 32.2729L8.58435 35.4177L10.2411 30.3289L5.90332 27.1836L11.2652 27.1835L12.9224 22.0947Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M89.6753 66.2822L91.3325 71.371L96.6943 71.3711L92.3566 74.5164L94.0133 79.6053L89.6753 76.4604L85.3373 79.6053L86.994 74.5164L82.6562 71.3711L88.0181 71.371L89.6753 66.2822Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M29.1592 5.89258L30.8163 10.9813L36.1782 10.9815L31.8405 14.1267L33.4972 19.2155L29.1592 16.0707L24.8212 19.2155L26.4779 14.1267L22.1401 10.9815L27.502 10.9813L29.1592 5.89258Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                                <path
                                    d="M73.439 82.4854L75.0961 87.574L80.458 87.5743L76.1202 90.7195L77.777 95.8084L73.439 92.6635L69.101 95.8084L70.7577 90.7195L66.4199 87.5743L71.7818 87.574L73.439 82.4854Z"
                                    fill="var(--badge-fg-muted)"
                                    fillOpacity="0.4"
                                ></path>
                            </g>
                        </svg>
                    </a>
                </li>
            </ul>
        </section>
    );
}
