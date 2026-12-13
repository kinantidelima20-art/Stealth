export function GetStartedSection() {
    return (
        <section
            id="get-started"
            aria-labelledby="get-started-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) lg:pb-28"
        >
            <div className="flex flex-col gap-6">
                <div className="flex max-w-[48rem] flex-col gap-4">
                    <h2
                        id="get-started-title"
                        className="text-[28px]/[1.2] font-medium tracking-[-0.03em] text-pretty text-shade-light-12 sm:text-[32px]/[1.2] dark:text-shade-dark-12"
                    >
                        <span className="">{'Ready to ship?'}</span>
                    </h2>
                    <p className="max-w-[37.25rem] text-[17px]/[1.5] tracking-[-0.01em] text-pretty text-muted dark:text-shade-dark-11">
                        <strong className="font-medium text-ink">{'Free to start, impossible to outgrow.'}</strong>
                        {" Let's build the incredible together."}
                    </p>
                </div>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3 max-sm:*:w-full max-sm:[&_.minimal-button]:h-12 max-sm:[&_.minimal-button]:w-full">
                <a
                    href="https://cloud.laravel.com/sign-up"
                    className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 bg-shade-light-12 text-shade-light-1 hover:bg-shade-light-11 active:bg-shade-light-12 dark:bg-shade-dark-12 dark:text-shade-dark-1 dark:hover:bg-white dark:active:bg-shade-dark-11 rounded-xs"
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
                    className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 border border-shade-light-6 bg-shade-light-1 text-shade-light-12 hover:bg-shade-light-2 focus-visible:bg-shade-light-2 active:bg-shade-light-3 dark:border-shade-dark-4 dark:bg-shade-dark-1 dark:text-shade-dark-12 dark:hover:bg-shade-dark-3 dark:focus-visible:bg-shade-dark-3 dark:active:bg-shade-dark-4 rounded-xs"
                    href="/cloud/contact"
                >
                    {'Contact sales'}
                </a>
            </div>
        </section>
    );
}
