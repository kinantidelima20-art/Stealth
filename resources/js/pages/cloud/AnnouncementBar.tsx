export function AnnouncementBar({ onDismiss }: { onDismiss: () => void }) {
    return (
        <div className="lg:px-16">
            <div className="mx-auto w-full max-w-screen-xl border-rule lg:border-x">
                <div className="relative z-50 flex h-11 items-center justify-center gap-2 px-(--laravel-content-padding) sm:before:flex-1 lg:px-8 border-b border-white/10 bg-cloud">
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="hide-scrollbar min-w-0 scroll-fade-x overflow-x-auto overflow-y-hidden text-sm font-medium whitespace-nowrap text-white">
                            {'Laracon 2027 tickets are live. Nashville, Sept 21-22.'}
                        </span>
                        <a
                            href="https://laravel.com/laracon"
                            className="inline-flex shrink-0 items-center px-2.5 py-1 text-xs tracking-tight whitespace-nowrap border border-white/40 bg-transparent text-white hover:border-white/80 hover:bg-white/5"
                        >
                            {'Get tickets'}
                        </a>
                    </div>
                    <span className="flex shrink-0 grow justify-end">
                        <button
                            type="button"
                            className="-m-1.5 rounded-md p-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 text-white/50 hover:text-white focus-visible:outline-white"
                            data-dismiss=""
                            onClick={onDismiss}
                        >
                            <span className="sr-only">{'Dismiss'}</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                aria-hidden="true"
                                data-slot="icon"
                                className="size-5"
                            >
                                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"></path>
                            </svg>
                        </button>
                    </span>
                </div>
            </div>
        </div>
    );
}
