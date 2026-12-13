export function CustomersSection() {
    return (
        <section
            id="customers"
            aria-labelledby="customers-title"
            className="flex flex-col border-t py-16 lg:py-20 gap-10 border-rule px-(--laravel-content-padding) lg:px-(--minimal-gutter) pb-0 lg:pb-0 xl:[--minimal-gutter:2.5rem]"
        >
            <div className="flex flex-col gap-6">
                <div className="flex max-w-[48rem] flex-col gap-2">
                    <h2
                        id="customers-title"
                        className="text-2xl/[1.3] font-medium tracking-[-0.02em] text-pretty text-ink"
                    >
                        <span className="">{'See what thousands of developers have to say.'}</span>
                    </h2>
                </div>
            </div>
            <div className="@container flex flex-col divide-y overflow-hidden border-t border-rule divide-rule -mx-(--laravel-content-padding) lg:-mx-(--minimal-gutter)">
                <div className="group/marquee flex w-full">
                    <ul
                        role="list"
                        className="flex w-max shrink-0 group-hover/marquee:[animation-play-state:paused] motion-safe:animate-[quote-marquee_linear_infinite] motion-safe:will-change-transform"
                        style={{ animationDuration: '80s' } as React.CSSProperties}
                    >
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'I have never seen a website accomplishing something so complicated, so fast, so simple, so beautifully.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/christoffer-hallas.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Christoffer Hallas'}</p>
                                        <a
                                            href="https://x.com/hicsfh"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@hicsfh'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Cloud'}</strong>
                                        {
                                            " is amazing value if you just need a small server and a PostgreSQL DB. I only use $2 a month running my badge project. We've never had it this good."
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/peter-fox.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Peter Fox'}</p>
                                        <a
                                            href="https://x.com/peterfox"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@peterfox'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'For my small project I needed all: DB, cache, storage, and WebSockets — and everything worked on the first try with single clicks.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/siim-kallari.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Siim Kallari'}</p>
                                        <a
                                            href="https://x.com/Humunuk"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@Humunuk'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Setting up resources on '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' is like playing Lego blocks, you can just connect things. We used to install Nginx and MySQL manually on a server and get permission denied.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/edwin-encomienda.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Edwin Encomienda'}</p>
                                        <a
                                            href="https://x.com/edwinencomienda"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@edwinencomienda'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Cloud'}</strong>
                                        {
                                            " is absolutely goated. Smoothest infra DX I've ever experienced — everything I needed was right where it was supposed to be."
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/wogan-may.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Wogan May'}</p>
                                        <a
                                            href="https://x.com/WoganMay"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@WoganMay'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'I was stuck on a pretty complex problem, and the '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' support team went out of their way to deep dive into it with me. The bug was my own doing, but their tips helped me find it.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/mack-hankins.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Mack Hankins'}</p>
                                        <a
                                            href="https://x.com/mackhankins"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@mackhankins'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'Charging me $5 for my 0 user PHP apps? Yes, please, thank you very much. ‘Unlimited applications’ is a goated move from Laravel.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/michi-hoffmann.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Michi Hoffmann'}</p>
                                        <a
                                            href="https://x.com/cleptric"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@cleptric'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Loving the new managed queues on '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            '. Offloading the workload from the app server and allowing it to sleep is genius.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/andy-boulanger.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Andy Boulanger'}</p>
                                        <a
                                            href="https://x.com/serverdog"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@serverdog'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                    </ul>
                    <ul
                        role="list"
                        aria-hidden="true"
                        className="flex w-max shrink-0 group-hover/marquee:[animation-play-state:paused] motion-safe:animate-[quote-marquee_linear_infinite] motion-safe:will-change-transform motion-reduce:hidden"
                        style={{ animationDuration: '80s' } as React.CSSProperties}
                    >
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'I have never seen a website accomplishing something so complicated, so fast, so simple, so beautifully.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/christoffer-hallas.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Christoffer Hallas'}</p>
                                        <a
                                            href="https://x.com/hicsfh"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@hicsfh'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Cloud'}</strong>
                                        {
                                            " is amazing value if you just need a small server and a PostgreSQL DB. I only use $2 a month running my badge project. We've never had it this good."
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/peter-fox.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Peter Fox'}</p>
                                        <a
                                            href="https://x.com/peterfox"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@peterfox'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'For my small project I needed all: DB, cache, storage, and WebSockets — and everything worked on the first try with single clicks.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/siim-kallari.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Siim Kallari'}</p>
                                        <a
                                            href="https://x.com/Humunuk"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@Humunuk'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Setting up resources on '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' is like playing Lego blocks, you can just connect things. We used to install Nginx and MySQL manually on a server and get permission denied.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/edwin-encomienda.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Edwin Encomienda'}</p>
                                        <a
                                            href="https://x.com/edwinencomienda"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@edwinencomienda'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Cloud'}</strong>
                                        {
                                            " is absolutely goated. Smoothest infra DX I've ever experienced — everything I needed was right where it was supposed to be."
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/wogan-may.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Wogan May'}</p>
                                        <a
                                            href="https://x.com/WoganMay"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@WoganMay'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'I was stuck on a pretty complex problem, and the '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' support team went out of their way to deep dive into it with me. The bug was my own doing, but their tips helped me find it.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/mack-hankins.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Mack Hankins'}</p>
                                        <a
                                            href="https://x.com/mackhankins"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@mackhankins'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'Charging me $5 for my 0 user PHP apps? Yes, please, thank you very much. ‘Unlimited applications’ is a goated move from Laravel.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/michi-hoffmann.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Michi Hoffmann'}</p>
                                        <a
                                            href="https://x.com/cleptric"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@cleptric'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Loving the new managed queues on '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            '. Offloading the workload from the app server and allowing it to sleep is genius.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/andy-boulanger.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Andy Boulanger'}</p>
                                        <a
                                            href="https://x.com/serverdog"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@serverdog'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                    </ul>
                </div>
                <div className="group/marquee flex w-full">
                    <ul
                        role="list"
                        className="flex w-max shrink-0 group-hover/marquee:[animation-play-state:paused] motion-safe:animate-[quote-marquee_linear_infinite] motion-safe:will-change-transform motion-safe:[animation-direction:reverse]"
                        style={{ animationDuration: '90s' } as React.CSSProperties}
                    >
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'The preview environments in '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' have been amazing to work with. They work flawlessly, and with the fast hibernation, we barely pay for it even though we have over 15 preview environments.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/luis-dalmolin.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Luis Dalmolin'}</p>
                                        <a
                                            href="https://x.com/luisdalmolin"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@luisdalmolin'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Just deployed an app using '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {' and OMG, the deployment experience was incredibly fast and painless.'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/gmfer.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'gmfer'}</p>
                                        <a
                                            href="https://x.com/gmfer"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@gmfer'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            " is the closest thing to magic I've experienced in a hosting provider. It's really the Laravel of Cloud."
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/emma-de-silva.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Emma De Silva'}</p>
                                        <a
                                            href="https://x.com/EmmaDSCodes"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@EmmaDSCodes'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'Just shipped a huge update to my Laravel learning platform, running smoothly on'
                                        }{' '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {'. Deploys, SSL, env vars — everything just works. No DevOps headaches.'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/ludovic-guenet.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Ludovic Guénet'}</p>
                                        <a
                                            href="https://x.com/LudovicGuenet"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@LudovicGuenet'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Any AI agent + Laravel. You can deploy this on '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {' in a few clicks.'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/wilbur-powery.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Wilbur Powery'}</p>
                                        <a
                                            href="https://x.com/wilburpowery"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@wilburpowery'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Showed my friend Laravel and '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ', and he was already deploying his first app in less than a month. He was shocked by how easy it is and how tight the ecosystem is.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/camilo-martinez.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Camilo Martinez'}</p>
                                        <a
                                            href="https://x.com/cemart7"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@cemart7'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Laravel Boost + '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' CLI + Stripe CLI. You can pretty much build a full product without seeing a line of code.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/adib-hanna.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Adib Hanna'}</p>
                                        <a
                                            href="https://x.com/adibhanna"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@adibhanna'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {"I've switched all personal projects from DigitalOcean and love "}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {'!'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/charles-moore.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Charles Moore'}</p>
                                        <a
                                            href="https://x.com/charlesmooredev"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@charlesmooredev'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' just keeps getting better. Having web analytics directly in the dashboard is a really nice addition. Requests, visits, views, top pages, status codes — all in one place. No extra analytics setup needed.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/ludovic-guenet.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Ludovic Guénet'}</p>
                                        <a
                                            href="https://x.com/LudovicGuenet"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@LudovicGuenet'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                    </ul>
                    <ul
                        role="list"
                        aria-hidden="true"
                        className="flex w-max shrink-0 group-hover/marquee:[animation-play-state:paused] motion-safe:animate-[quote-marquee_linear_infinite] motion-safe:will-change-transform motion-safe:[animation-direction:reverse] motion-reduce:hidden"
                        style={{ animationDuration: '90s' } as React.CSSProperties}
                    >
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'The preview environments in '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' have been amazing to work with. They work flawlessly, and with the fast hibernation, we barely pay for it even though we have over 15 preview environments.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/luis-dalmolin.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Luis Dalmolin'}</p>
                                        <a
                                            href="https://x.com/luisdalmolin"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@luisdalmolin'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Just deployed an app using '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {' and OMG, the deployment experience was incredibly fast and painless.'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/gmfer.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'gmfer'}</p>
                                        <a
                                            href="https://x.com/gmfer"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@gmfer'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            " is the closest thing to magic I've experienced in a hosting provider. It's really the Laravel of Cloud."
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/emma-de-silva.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Emma De Silva'}</p>
                                        <a
                                            href="https://x.com/EmmaDSCodes"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@EmmaDSCodes'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {
                                            'Just shipped a huge update to my Laravel learning platform, running smoothly on'
                                        }{' '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {'. Deploys, SSL, env vars — everything just works. No DevOps headaches.'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/ludovic-guenet.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Ludovic Guénet'}</p>
                                        <a
                                            href="https://x.com/LudovicGuenet"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@LudovicGuenet'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Any AI agent + Laravel. You can deploy this on '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {' in a few clicks.'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/wilbur-powery.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Wilbur Powery'}</p>
                                        <a
                                            href="https://x.com/wilburpowery"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@wilburpowery'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Showed my friend Laravel and '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ', and he was already deploying his first app in less than a month. He was shocked by how easy it is and how tight the ecosystem is.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/camilo-martinez.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Camilo Martinez'}</p>
                                        <a
                                            href="https://x.com/cemart7"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@cemart7'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {'Laravel Boost + '}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' CLI + Stripe CLI. You can pretty much build a full product without seeing a line of code.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/adib-hanna.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Adib Hanna'}</p>
                                        <a
                                            href="https://x.com/adibhanna"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@adibhanna'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        {"I've switched all personal projects from DigitalOcean and love "}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {'!'}
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/charles-moore.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Charles Moore'}</p>
                                        <a
                                            href="https://x.com/charlesmooredev"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@charlesmooredev'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                        <li className="flex w-[100cqw] shrink-0 flex-col justify-between gap-8 border-l px-(--laravel-content-padding) py-10 sm:w-[calc(100cqw/2)] lg:w-[calc(100cqw/3)] lg:p-10 border-rule">
                            <figure className="contents">
                                <blockquote className="text-[15px]/[1.5] font-medium tracking-[-0.01em] text-pretty text-ink [&_strong]:font-medium [&_strong]:text-cloud">
                                    <p>
                                        {'“'}
                                        <strong>{'Laravel Cloud'}</strong>
                                        {
                                            ' just keeps getting better. Having web analytics directly in the dashboard is a really nice addition. Requests, visits, views, top pages, status codes — all in one place. No extra analytics setup needed.'
                                        }
                                        {'”'}
                                    </p>
                                </blockquote>
                                <figcaption className="flex items-center gap-3 text-sm/5">
                                    <img
                                        src="/images/cloud/testimonials/ludovic-guenet.avif"
                                        alt=""
                                        loading="lazy"
                                        className="size-9 shrink-0 bg-shade-light-3 object-cover dark:bg-shade-dark-3"
                                    />
                                    <div className="min-w-0">
                                        <p className="font-medium text-ink">{'Ludovic Guénet'}</p>
                                        <a
                                            href="https://x.com/LudovicGuenet"
                                            target="_blank"
                                            rel="noreferrer"
                                            tabIndex={-1}
                                            className="hover:text-ink text-shade-light-10 dark:text-shade-dark-10"
                                        >
                                            {'@LudovicGuenet'}
                                        </a>
                                    </div>
                                </figcaption>
                            </figure>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
}
