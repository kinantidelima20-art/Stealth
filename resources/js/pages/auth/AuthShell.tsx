import { Head, Link } from '@inertiajs/react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import type { ReactNode } from 'react';

import { AppleIcon, GitHubLogo, GoogleIcon } from '../../components/BrandLogos';
import { Button } from '../../components/ui/button';

export const inputClass =
  'h-10 w-full rounded-[8px] bg-white px-4 text-sm text-[#171717] ring-1 ring-black/10 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:focus:ring-[#005aeb]/70';

export const labelClass = 'mb-2 block text-sm font-medium select-none';

export const authLinkClass =
  'font-medium text-[#193cb8] outline-none hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#51a2ff] dark:hover:text-[#f5f5f5] dark:focus-visible:ring-[#005aeb]/70';

export const authUnderlineLinkClass =
  'font-medium text-[#193cb8] underline decoration-[0.0625em] underline-offset-[0.15em] outline-none hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#51a2ff] dark:hover:text-[#f5f5f5] dark:focus-visible:ring-[#005aeb]/70';

export function fieldClass(error?: string) {
  return `${inputClass} ${error ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`;
}

export function AuthShell({
  name,
  title,
  centered,
  authLink,
  children,
}: {
  name: string;
  title: string;
  centered?: boolean;
  authLink?: { href: string; label: string };
  children: ReactNode;
}) {
  const headerLink = authLink ?? { href: '/sign-up', label: 'Sign up' };
  return (
    <div className="relative min-h-screen bg-white font-sans text-[#171717] dark:bg-[#0f0f0f] dark:text-[#f5f5f5]">
      <Head title={title} />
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

export function AuthHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-6">
      <h1 className="text-center text-2xl font-semibold text-balance">
        {title}
      </h1>
      {description && (
        <p className="mt-3 text-center text-sm leading-relaxed text-[#737373] dark:text-[#a1a1a1]">
          {description}
        </p>
      )}
    </div>
  );
}

export function SocialLogin() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <div className="grid w-full grid-cols-2 gap-2 min-[360px]:grid-cols-3">
          <Button
            type="button"
            aria-label="Continue with Google"
            variant="social"
            size="full"
            className="min-w-0 px-3"
          >
            <GoogleIcon />
            Google
          </Button>
          <Button
            type="button"
            aria-label="Continue with Apple"
            variant="social"
            size="full"
            className="min-w-0 px-3"
          >
            <AppleIcon />
            Apple
          </Button>
          <Button
            type="button"
            aria-label="Continue with GitHub"
            variant="social"
            size="full"
            className="min-w-0 px-3"
          >
            <GitHubLogo
              width="15"
              height="18"
              aria-hidden="true"
              focusable="false"
            />
            GitHub
          </Button>
        </div>
        <Button type="button" variant="social" size="full">
          <Lock className="size-[18px]" aria-hidden="true" />
          Continue with SSO
        </Button>
      </div>

      <div className="my-5 flex items-center gap-4" aria-hidden="true">
        <div className="h-px flex-1 bg-[#e9e9e9] dark:bg-[#262626]" />
        <span className="text-xs font-medium tracking-wider text-[#737373] uppercase dark:text-[#a1a1a1]">
          or
        </span>
        <div className="h-px flex-1 bg-[#e9e9e9] dark:bg-[#262626]" />
      </div>
    </>
  );
}

export function PasswordField({
  id,
  name,
  label,
  autoComplete,
  error,
  visible,
  onToggle,
}: {
  id: string;
  name: string;
  label: string;
  autoComplete: string;
  error?: string;
  visible: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <label htmlFor={id} className={`${labelClass} mt-4`}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          autoComplete={autoComplete}
          autoCorrect="off"
          spellCheck={false}
          aria-invalid={Boolean(error)}
          className={`${fieldClass(error)} pr-11`}
        />
        <button
          type="button"
          aria-label={visible ? 'Hide' : 'Show'}
          onClick={onToggle}
          className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:focus-visible:ring-[#005aeb]/70"
        >
          {visible ? (
            <EyeOff className="size-5" aria-hidden="true" />
          ) : (
            <Eye className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}

export function LegalFooter({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto mt-4 w-[90%] px-8 text-center sm:px-0">
      <p className="text-sm leading-relaxed text-balance">{children}</p>
    </div>
  );
}
