export function Footer() {
    return (
        <footer className="border-t pb-8 pt-8 border-rule">
            <div className="flex flex-col gap-16">
                <nav aria-label="Footer" className="flex flex-col">
                    <div className="flex flex-col gap-y-10 xl:grid xl:grid-cols-[213px_minmax(0,1fr)]">
                        <div className="px-(--laravel-content-padding) lg:px-(--minimal-gutter)">
                            <div className="flex flex-col gap-3.5">
                                <a
                                    aria-label="Laravel"
                                    className="-mx-1 self-start p-1 text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                    href="/"
                                >
                                    <svg
                                        viewBox="-0.316 -0.316 29.632 29.776"
                                        preserveAspectRatio="none"
                                        overflow="visible"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                        aria-hidden="true"
                                        className="size-6"
                                    >
                                        <path
                                            d="M22.9 16.1275L28.5 13.0164V6.7942L22.9 3.68309L17.3 6.7942V13.0164M28.5 6.7942L22.9 9.90531M17.3 6.7942L22.9 9.90531M17.3 13.0164L22.9 16.1275M17.3 13.0164L6.1 19.2386M11.7 16.1275V3.68309L6.1 0.571979L0.5 3.68309V22.3498L11.7 28.572L22.9 22.3498V16.1275M22.9 16.1275V9.90531M22.9 16.1275L11.7 22.3498M6.1 6.7942V19.2386L11.7 22.3498M0.5 3.68309L6.1 6.7942M11.7 28.572V22.3498M6.1 6.7942L11.7 3.68309"
                                            stroke="currentColor"
                                            strokeWidth="1.8975"
                                        ></path>
                                    </svg>
                                </a>
                                <p className="text-sm text-pretty text-shade-light-10 dark:text-shade-dark-10">
                                    {'Build and scale ambitious applications.'}
                                </p>
                            </div>
                        </div>
                        <div className="px-(--laravel-content-padding) lg:px-(--minimal-gutter) xl:[--minimal-gutter:2.5rem]">
                            <div className="grid grid-cols-2 gap-x-18 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Platform'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/network"
                                            >
                                                <span className="hover-underline">{'Network'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/app-resources"
                                            >
                                                <span className="hover-underline">{'App resources'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/managed-databases-and-cache"
                                            >
                                                <span className="hover-underline">{'Databases and cache'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/preview-environments"
                                            >
                                                <span className="hover-underline">{'Preview environments'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/monitoring"
                                            >
                                                <span className="hover-underline">{'Monitoring'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Scale'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/autoscaling"
                                            >
                                                <span className="hover-underline">{'Autoscaling'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/scale-to-zero"
                                            >
                                                <span className="hover-underline">{'Scale to zero'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/managed-queues"
                                            >
                                                <span className="hover-underline">{'Managed queues'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/private-cloud"
                                            >
                                                <span className="hover-underline">{'Private Cloud'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/enterprise"
                                            >
                                                <span className="hover-underline">{'Enterprise'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Developers'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                href="https://laravel.com/cloud/docs"
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                            >
                                                <span className="hover-underline">{'Documentation'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="https://laravel.com/cloud/docs/changelog"
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                            >
                                                <span className="hover-underline">{'Changelog'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/deploy-a-laravel-app"
                                            >
                                                <span className="hover-underline">{'Deploy a Laravel app'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/cloud-writer-program"
                                            >
                                                <span className="hover-underline">{'Writer program'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/contact"
                                            >
                                                <span className="hover-underline">{'Contact sales'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Resources'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/pricing"
                                            >
                                                <span className="hover-underline">{'Pricing'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/comparisons"
                                            >
                                                <span className="hover-underline">{'Compare Laravel Cloud'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/migrations"
                                            >
                                                <span className="hover-underline">{'Migration guides'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/customer-stories"
                                            >
                                                <span className="hover-underline">{'Customer stories'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud/events"
                                            >
                                                <span className="hover-underline">{'Events'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-y-10 xl:grid xl:grid-cols-[213px_minmax(0,1fr)] mt-12 border-rule">
                        <div className="px-(--laravel-content-padding) lg:px-(--minimal-gutter)"></div>
                        <div className="px-(--laravel-content-padding) lg:px-(--minimal-gutter) xl:[--minimal-gutter:2.5rem]">
                            <div className="grid grid-cols-2 gap-x-18 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Products'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/cloud"
                                            >
                                                <span className="hover-underline">{'Cloud'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="https://forge.laravel.com"
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                            >
                                                <span className="hover-underline">{'Forge'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                href="https://nightwatch.laravel.com"
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                            >
                                                <span className="hover-underline">{'Nightwatch'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Frameworks'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/rust"
                                            >
                                                <span className="hover-underline">{'Laravel Rust'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/go"
                                            >
                                                <span className="hover-underline">{'Laravel Go'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/php"
                                            >
                                                <span className="hover-underline">{'Laravel PHP'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/inertia"
                                            >
                                                <span className="hover-underline">{'Inertia'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                                <div className="flex flex-col gap-4">
                                    <p className="flex h-6 items-center text-sm font-medium tracking-[-0.01em] text-shade-light-12 dark:text-shade-dark-12">
                                        {'Company'}
                                    </p>
                                    <ul role="list" className="flex flex-col">
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/blog"
                                            >
                                                <span className="hover-underline">{'Blog'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/community"
                                            >
                                                <span className="hover-underline">{'Community'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/partners"
                                            >
                                                <span className="hover-underline">{'Partners'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/team#positions"
                                            >
                                                <span className="hover-underline">{'Careers'}</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a
                                                className="flex min-h-8 w-fit items-center text-sm font-medium tracking-[-0.01em] text-shade-light-11 hover:text-shade-light-12 dark:text-shade-dark-11 dark:hover:text-shade-dark-12"
                                                href="/team"
                                            >
                                                <span className="hover-underline">{'About us'}</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>
                <div className="flex flex-col gap-y-4 text-shade-light-10 dark:text-shade-dark-10 text-[13px]/[normal] xl:grid xl:grid-cols-[213px_minmax(0,1fr)]">
                    <p className="px-(--laravel-content-padding) max-xl:order-last lg:px-(--minimal-gutter)">
                        {'© '}
                        {'2026'}
                        {' Laravel'}
                    </p>
                    <div className="px-(--laravel-content-padding) lg:px-(--minimal-gutter) xl:[--minimal-gutter:2.5rem]">
                        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
                            <div className="flex gap-6">
                                <a
                                    className="hit-area-1 hover:text-shade-light-12 dark:hover:text-shade-dark-12"
                                    href="/cloud/legal/terms"
                                >
                                    {'Legal'}
                                </a>
                                <a
                                    href="https://trust.laravel.com/?product=cloud"
                                    className="hit-area-1 hover:text-shade-light-12 dark:hover:text-shade-dark-12"
                                >
                                    {'Trust'}
                                </a>
                                <a
                                    href="https://status.laravel.cloud"
                                    className="hit-area-1 hover:text-shade-light-12 dark:hover:text-shade-dark-12"
                                >
                                    {'Status'}
                                </a>
                                <a
                                    href="https://laravel.com/cloud/docs/abuse"
                                    className="hit-area-1 hover:text-shade-light-12 dark:hover:text-shade-dark-12"
                                >
                                    {'Report abuse'}
                                </a>
                                <a
                                    href="/cdn-cgi/l/email-protection#d3b0bfbca6b793bfb2a1b2a5b6bffdb0bcbe"
                                    className="hit-area-1 hover:text-shade-light-12 dark:hover:text-shade-dark-12"
                                >
                                    {'Support'}
                                </a>
                            </div>
                            <div className="flex gap-5">
                                <a
                                    href="https://www.linkedin.com/company/laravel"
                                    className="flex text-shade-light-9 hover:text-shade-light-12 dark:text-shade-dark-9 dark:hover:text-shade-dark-12"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                        className="size-4"
                                    >
                                        <path
                                            fill="currentColor"
                                            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                                        ></path>
                                    </svg>
                                    <span className="sr-only">
                                        {'Laravel on '}
                                        {'LinkedIn'}
                                    </span>
                                </a>
                                <a
                                    href="https://x.com/laravel"
                                    className="flex text-shade-light-9 hover:text-shade-light-12 dark:text-shade-dark-9 dark:hover:text-shade-dark-12"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                        className="size-4"
                                    >
                                        <path
                                            d="M13.969 10.1571L22.7069 0H20.6363L13.0491 8.81931L6.9893 0H0L9.16366 13.3364L0 23.9877H2.07073L10.083 14.6742L16.4826 23.9877H23.4719L13.9684 10.1571H13.969ZM11.1328 13.4538L10.2043 12.1258L2.81684 1.55881H5.99736L11.9592 10.0867L12.8876 11.4147L20.6373 22.4998H17.4567L11.1328 13.4544V13.4538Z"
                                            fill="currentColor"
                                        ></path>
                                    </svg>
                                    <span className="sr-only">
                                        {'Laravel on '}
                                        {'X'}
                                    </span>
                                </a>
                                <a
                                    href="https://www.reddit.com/r/laravel"
                                    className="flex text-shade-light-9 hover:text-shade-light-12 dark:text-shade-dark-9 dark:hover:text-shade-dark-12"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        aria-hidden="true"
                                        className="size-4"
                                    >
                                        <path
                                            fill="currentColor"
                                            d="M8 0C12.4183 2.57702e-07 16 3.58172 16 8C16 12.4183 12.4183 16 8 16C3.58172 16 2.57711e-07 12.4183 0 8C0 3.58172 3.58172 0 8 0ZM11.3398 3.16309C11.0124 3.16309 10.7316 3.35016 10.6006 3.63086L8.66406 3.21875C8.60793 3.2094 8.55166 3.21902 8.50488 3.24707C8.4581 3.27514 8.42985 3.32179 8.41113 3.37793L7.82129 6.16602C6.57702 6.20352 5.46376 6.5688 4.65918 7.1582C4.45333 6.96171 4.16326 6.83106 3.85449 6.83105C3.20894 6.83105 2.68467 7.35447 2.68457 8C2.68457 8.47702 2.9655 8.87918 3.37695 9.06641C3.35824 9.17869 3.34961 9.30121 3.34961 9.42285C3.34995 11.2191 5.43631 12.6689 8.01855 12.6689C10.6006 12.6688 12.6872 11.2191 12.6875 9.42285C12.6875 9.30121 12.6779 9.18845 12.6592 9.07617C13.0428 8.88903 13.333 8.47718 13.333 8C13.3329 7.35447 12.8086 6.83105 12.1631 6.83105C11.845 6.8311 11.5642 6.95239 11.3584 7.1582C10.5632 6.58752 9.45936 6.21286 8.24316 6.16602L8.77637 3.66797L10.5068 4.0332C10.5257 4.47284 10.8908 4.82811 11.3398 4.82812C11.7983 4.82812 12.1729 4.4536 12.1729 3.99512C12.1726 3.53682 11.7982 3.16309 11.3398 3.16309ZM9.69336 10.7227C9.77756 10.6388 9.91783 10.6387 10.002 10.7227C10.0675 10.8162 10.0676 10.948 9.9834 11.0322C9.41261 11.6029 8.3269 11.6396 8.00879 11.6396C7.69056 11.6396 6.59554 11.5936 6.03418 11.0322C5.94998 10.948 5.95001 10.8069 6.03418 10.7227C6.11839 10.6384 6.25954 10.6384 6.34375 10.7227C6.69931 11.0782 7.46652 11.21 8.01855 11.21C8.57057 11.2099 9.32852 11.0781 9.69336 10.7227ZM6.16602 8C6.6243 8.00023 6.99805 8.37467 6.99805 8.83301C6.99801 9.29132 6.62428 9.66579 6.16602 9.66602C5.70756 9.66602 5.33305 9.29146 5.33301 8.83301C5.33301 8.37453 5.70754 8 6.16602 8ZM9.83301 8C10.2915 8 10.666 8.37453 10.666 8.83301C10.666 9.29146 10.2915 9.66602 9.83301 9.66602C9.37475 9.66578 9.00102 9.29131 9.00098 8.83301C9.00098 8.37467 9.37472 8.00023 9.83301 8Z"
                                        ></path>
                                    </svg>
                                    <span className="sr-only">
                                        {'Laravel on '}
                                        {'Reddit'}
                                    </span>
                                </a>
                                <a
                                    href="https://github.com/laravel"
                                    className="flex text-shade-light-9 hover:text-shade-light-12 dark:text-shade-dark-9 dark:hover:text-shade-dark-12"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                        className="size-4"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            clipRule="evenodd"
                                            d="M0 12.305C0 17.74 3.438 22.352 8.207 23.979C8.807 24.092 9.027 23.712 9.027 23.386C9.027 23.094 9.016 22.32 9.01 21.293C5.671 22.037 4.967 19.643 4.967 19.643C4.422 18.223 3.635 17.845 3.635 17.845C2.545 17.081 3.718 17.096 3.718 17.096C4.921 17.183 5.555 18.364 5.555 18.364C6.626 20.244 8.364 19.702 9.048 19.386C9.157 18.591 9.468 18.049 9.81 17.741C7.145 17.431 4.344 16.376 4.344 11.661C4.344 10.318 4.811 9.219 5.579 8.359C5.456 8.048 5.044 6.797 5.696 5.103C5.696 5.103 6.704 4.773 8.996 6.364C9.954 6.091 10.98 5.955 12.001 5.95C13.02 5.955 14.047 6.091 15.005 6.364C17.295 4.772 18.302 5.103 18.302 5.103C18.956 6.797 18.544 8.048 18.421 8.359C19.191 9.219 19.655 10.318 19.655 11.661C19.655 16.387 16.849 17.428 14.175 17.732C14.606 18.112 14.99 18.862 14.99 20.011C14.99 21.656 14.975 22.982 14.975 23.386C14.975 23.715 15.191 24.098 15.8 23.977C20.565 22.347 24 17.738 24 12.305C24 5.508 18.627 0 12 0C5.373 0 0 5.508 0 12.305Z"
                                            fill="currentColor"
                                        ></path>
                                    </svg>
                                    <span className="sr-only">
                                        {'Laravel on '}
                                        {'GitHub'}
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
