import { useEffect, useRef } from 'react';

export function FaqSection() {
    const rootRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const buttons = [...root.querySelectorAll<HTMLElement>('[data-faq-button]')];
        const cleanups: Array<() => void> = [];
        const setOpen = (btn: HTMLElement, open: boolean) => {
            btn.setAttribute('aria-expanded', String(open));
            btn.setAttribute('data-state', open ? 'open' : 'closed');
            const panel = root.querySelector<HTMLElement>(`#${CSS.escape(btn.getAttribute('aria-controls') || '')}`);
            if (!panel) return;
            panel.classList.toggle('grid-rows-[0fr]', !open);
            panel.classList.toggle('grid-rows-[1fr]', open);
            panel.classList.toggle('opacity-0', !open);
            panel.classList.toggle('opacity-100', open);
            if (open) panel.removeAttribute('inert');
            else panel.setAttribute('inert', '');
        };
        buttons.forEach((btn) => {
            const handler = () => {
                const willOpen = btn.getAttribute('aria-expanded') !== 'true';
                buttons.forEach((b) => setOpen(b, false));
                if (willOpen) setOpen(btn, true);
            };
            btn.addEventListener('click', handler);
            cleanups.push(() => btn.removeEventListener('click', handler));
        });
        return () => {
            cleanups.forEach((fn) => fn());
        };
    }, []);

    return (
        <section
            ref={rootRef}
            id="faq"
            aria-labelledby="faq-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter)"
        >
            <div className="flex flex-col gap-6">
                <div className="flex max-w-[48rem] flex-col gap-2">
                    <h2 id="faq-title" className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink">
                        <span className="">{'Everything you need to know about Cloud.'}</span>
                    </h2>
                </div>
            </div>
            <ul
                role="list"
                data-faq="cloud-faq"
                className="[&>li:last-child]:border-b-0 sm:[&:has(>li:hover:not([data-open]))>li:not(:hover)_button[aria-expanded=false]]:text-shade-light-10 dark:sm:[&:has(>li:hover:not([data-open]))>li:not(:hover)_button[aria-expanded=false]]:text-shade-dark-10 border-rule max-w-none"
            >
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-0"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="0"
                    >
                        {'What databases can I use with Laravel Cloud?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-0"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {'Laravel Cloud offers managed '}
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/databases/laravel-mysql"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {'MySQL'}
                                    </a>
                                    {' and '}
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/databases/postgres"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {'Serverless Postgres'}
                                    </a>
                                    {
                                        ' databases that autoscale with your needs. You can also connect any existing database that accepts public connections. For the best performance, keep it in the same AWS region as your Cloud resources. Enterprise customers can connect PlanetScale or use custom integrations with AWS services such as '
                                    }
                                    <a
                                        href="https://laravel.com/cloud/docs/resources/databases/rds"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {'RDS'}
                                    </a>
                                    {', Aurora, DSQL, and ElastiCache through '}
                                    <a href="/cloud/private-cloud">{'Laravel Private Cloud'}</a>
                                    {'. '}
                                    <a href="/cloud/contact">{'Contact us'}</a>
                                    {' to discuss options and pricing.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-1"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="1"
                    >
                        {'Which frameworks can I deploy on Laravel Cloud?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-1"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        'Laravel Cloud runs PHP, Node.js, Python, Ruby, Go, and Rust apps on the same managed infrastructure. That includes Laravel, Symfony, Rails, Django, FastAPI, Flask, Next.js, Nuxt, Express, Hono, Go, Axum, and Actix Web. Push your repo, and Laravel Cloud detects the framework, configures the runtime, and deploys it with autoscaling and managed databases. '
                                    }
                                    <a href="/cloud/frameworks">{'See all supported frameworks'}</a>
                                    {'.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-2"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="2"
                    >
                        {'Can I try Laravel Cloud for free?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-2"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        "Yes. Every new organization gets $5 in free usage credits, and your first month on the Starter plan is free. Credits top up automatically each month, and you only ever pay for usage beyond them. Your apps and databases scale to zero when idle, so you're never charged for compute time while they're not in use. Set a "
                                    }
                                    <a
                                        href="https://laravel.com/cloud/docs/billing-alerts"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        {'spending limit'}
                                    </a>
                                    {
                                        ' to cap your monthly bill: you get alerts at 50%, 80%, and 90%, and you can choose to pause compute when you reach it. View detailed pricing '
                                    }
                                    <a href="https://laravel.com/cloud/pricing">{'here'}</a>
                                    {'.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-3"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="3"
                    >
                        {'Is Laravel Cloud pricing per site or per application?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-3"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        "No. Laravel Cloud plans aren't priced per site or per application. Every plan includes unlimited applications in your organization, and every plan includes custom domains."
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-4"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="4"
                    >
                        {'Can I set spending limits?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-4"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        "Yes, Laravel Cloud allows users to set up monthly spending limits at the org level. You'll receive notifications at 50%, 80%, and 90% of your chosen amount, so you'll always have a heads-up well before you reach the ceiling. You can also choose to pause compute automatically when you hit your limit. It resumes when you raise the limit or your next billing cycle begins."
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-5"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="5"
                    >
                        {'Is Laravel Cloud serverless?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-5"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        'No. Laravel Cloud runs on dedicated AWS EC2 servers, providing predictable performance and costs.'
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-6"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="6"
                    >
                        {'Does Laravel Cloud support a Virtual Private Cloud (VPC)?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-6"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        'Yes. Laravel Cloud offers Virtual Private Cloud (VPC) support, with dedicated network isolation and advanced DDoS protection for more security and networking control. '
                                    }
                                    <a href="/cloud/contact">{'Contact us'}</a>
                                    {' to discuss VPC support and pricing.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-7"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="7"
                    >
                        {'How does autoscaling work on Laravel Cloud?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-7"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        'On Laravel Cloud, you set the maximum number of application replicas, and Laravel Cloud adds and removes replicas within that limit based on CPU usage. Unlike serverless platforms, you have complete control over your scaling limits, and you pay for replicas only while they run. That gives you both flexibility and cost predictability.'
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-8"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="8"
                    >
                        {'Can I use AI agents with Laravel Cloud?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-8"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        'Yes. AI agents can manage your Laravel Cloud apps through the Laravel Cloud MCP server and the Cloud CLI: they can trigger deployments, read logs and metrics, run commands, and create and attach databases, caches, and other resources. Deleting core infrastructure still needs your confirmation in the Laravel Cloud dashboard.'
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
                <li className="group/question border-b border-rule">
                    <button
                        type="button"
                        aria-expanded="false"
                        aria-controls="_R_19rf_-answer-9"
                        data-state="closed"
                        className="group flex w-full items-center justify-between gap-6 py-4 text-left text-base/[24px] font-medium text-ink transition-[color] duration-200 ease-out motion-reduce:transition-none max-sm:items-start"
                        data-faq-button="9"
                    >
                        {'How does Laravel Cloud compare to other hosting platforms?'}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            className="size-4 shrink-0 text-shade-light-9 max-sm:mt-1 sm:group-hover/question:text-ink dark:text-shade-dark-10 dark:sm:group-hover/question:text-ink dark:sm:group-aria-expanded:text-ink"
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
                    <div
                        id="_R_19rf_-answer-9"
                        role="region"
                        inert
                        className="grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none grid-rows-[0fr] opacity-0"
                    >
                        <div className="min-h-0 overflow-hidden">
                            <div className="flex flex-col gap-3 pb-6 text-[15px]/[1.5] text-pretty text-shade-light-10 md:w-2/3 md:pr-16 dark:text-shade-dark-10 [&_a]:inline-link [&_li]:ml-5 [&_ol]:list-decimal [&_strong]:font-medium [&_strong]:text-ink [&_ul]:list-disc [&_code]:rounded-xs [&_code]:bg-slate-light-3 [&_code]:px-1 [&_code]:py-0.5 [&_code]:align-baseline [&_code]:font-mono [&_code]:text-[0.875em] [&_code]:text-ink dark:[&_code]:bg-slate-dark-3">
                                <p>
                                    {
                                        'Our comparison guides cover deployments, scaling, background workers, databases, and pricing on Laravel Cloud and on Heroku, Render, Railway, Cloudways, VPS hosting, Laravel Forge, and Laravel Vapor. '
                                    }
                                    <a href="/cloud/comparisons">{'Compare Laravel Cloud'}</a>
                                    {'.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </li>
            </ul>
        </section>
    );
}
