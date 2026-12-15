import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

export const inputClass =
  'h-10 w-full rounded-[8px] bg-white px-4 text-sm text-[#171717] ring-1 ring-black/10 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:focus:ring-[#005aeb]/70';

export const submitButtonClass =
  'mt-4 flex h-10 w-full items-center justify-center rounded-[8px] bg-[linear-gradient(to_bottom,#2a83ff,#056dff)] px-4 text-sm font-medium text-white ring-1 ring-[#0458d6] outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#056dff]/60 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[linear-gradient(to_bottom,#2170ef,#005aeb)] dark:ring-[#004bb8] dark:focus-visible:ring-[#005aeb]/70';

export const labelClass = 'mb-2 block text-sm font-medium select-none';

export function AuthShell({
  name,
  centered,
  authLink,
  children,
}: {
  name: string;
  centered?: boolean;
  authLink?: { href: string; label: string };
  children: ReactNode;
}) {
  const headerLink = authLink ?? { href: '/sign-up', label: 'Sign up' };
  return (
    <div className="relative min-h-screen bg-white font-sans text-[#171717] dark:bg-[#0f0f0f] dark:text-[#f5f5f5]">
      <header className="absolute inset-x-0 top-5 z-10 flex items-center justify-between px-4">
        <Link
          href="/"
          aria-label={name}
          className="m-1.5 flex items-center gap-2"
        >
          <svg
            viewBox="0 0.17 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="size-5"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M20 13.5029L13.334 20.1699H0V6.83691L6.66602 0.169922H20V13.5029ZM6.66602 5.50488H14.666V13.5049H16V4.16992H6.66602V5.50488ZM6.66602 13.5029H13.332V6.83691H6.66602V13.5029ZM6.66602 2.83594H17.332V13.5029H18.666V1.50195H6.66602V2.83594Z"
              className="fill-[#11181c] dark:fill-white"
            />
          </svg>
          <span className="text-base font-semibold">{name}</span>
        </Link>
        <Link
          href={headerLink.href}
          className="flex h-9 items-center rounded-[8px] bg-white px-3 text-sm font-medium text-[#171717] ring-1 ring-black/10 outline-none hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:hover:bg-neutral-800/60"
        >
          {headerLink.label}
        </Link>
      </header>

      <main
        className={`flex min-h-screen w-full justify-center ${centered ? 'items-center' : ''}`}
      >
        <div
          className={`flex w-full max-w-md flex-col ${centered ? 'py-24' : 'pt-16 lg:min-h-0 lg:pt-24'}`}
        >
          <div
            className={
              centered ? 'px-4 sm:px-12' : 'px-4 pt-8 sm:px-12 sm:py-6'
            }
          >
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
