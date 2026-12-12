export function PricingSection() {
    return (
        <section
            id="pricing"
            aria-labelledby="pricing-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter)"
        >
            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 max-w-none">
                    <h2
                        id="pricing-title"
                        className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink block"
                    >
                        <span className="block text-2xl/[1.3] tracking-[-0.02em] text-balance">
                            {'Pricing that also scales to zero.'}
                        </span>{' '}
                        <span className="mt-4 block max-w-[44rem] text-[17px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-shade-light-9 dark:text-shade-dark-10 [&_strong]:text-current">
                            <strong className="font-medium text-ink">
                                {'Start your first month for free with $5 in usage credits to explore Laravel Cloud.'}
                            </strong>
                            {
                                ' Flex compute scales to zero, and your costs scale down too. Set a spending limit to get alerts, and choose to pause compute automatically when you reach it.'
                            }
                        </span>
                    </h2>
                </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                    href="https://cloud.laravel.com/sign-up"
                    className="minimal-button group relative inline-flex shrink-0 items-center justify-center gap-2 text-sm/none font-medium tracking-[-0.01em] whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 h-10 px-5 bg-shade-light-12 text-shade-light-1 hover:bg-shade-light-11 active:bg-shade-light-12 dark:bg-shade-dark-12 dark:text-shade-dark-1 dark:hover:bg-white dark:active:bg-shade-dark-11 rounded-xs max-sm:h-12 max-sm:w-full"
                >
                    {'Start building for free'}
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
                    href="/cloud/pricing"
                >
                    {'View pricing'}
                </a>
            </div>
        </section>
    );
}
