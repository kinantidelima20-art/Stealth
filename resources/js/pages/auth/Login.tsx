import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Check, Eye, EyeOff, Lock } from 'lucide-react';
import { AppleIcon, GitHubLogo, GoogleIcon } from '../../components/BrandLogos';
import { useState } from 'react';

type LoginProps = {
  name: string;
};

const socialButtonClass =
  'flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-white px-4 text-sm font-medium text-[#171717] ring-1 ring-black/10 outline-none hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:hover:bg-neutral-800/60 dark:focus-visible:ring-[#005aeb]/70';

const inputClass =
  'h-10 w-full rounded-[8px] bg-white px-4 text-sm text-[#171717] ring-1 ring-black/10 outline-none placeholder:text-neutral-400 focus:ring-2 focus:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:focus:ring-[#005aeb]/70';

export default function Login({ name }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const { flash } = usePage();
  const status = typeof flash?.status === 'string' ? flash.status : undefined;

  return (
    <div className="relative min-h-screen bg-white font-sans text-[#171717] dark:bg-[#0f0f0f] dark:text-[#f5f5f5]">
      <Head title={`Sign in to ${name}`} />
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
          href="/sign-up"
          className="flex h-9 items-center rounded-[8px] bg-white px-3 text-sm font-medium text-[#171717] ring-1 ring-black/10 outline-none hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:hover:bg-neutral-800/60"
        >
          Sign up
        </Link>
      </header>

      <main className="flex min-h-screen w-full justify-center">
        <div className="flex w-full max-w-md flex-col pt-16 lg:min-h-0 lg:pt-24">
          <div className="px-4 pt-8 sm:px-12 sm:py-6">
            <div className="mb-6">
              <h1 className="text-center text-2xl font-semibold text-balance">
                Sign in to {name}
              </h1>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex w-full flex-row gap-2">
                <button
                  type="button"
                  aria-label="Continue with Google"
                  className={`${socialButtonClass} flex-1`}
                >
                  <GoogleIcon />
                  Google
                </button>
                <button
                  type="button"
                  aria-label="Continue with Apple"
                  className={`${socialButtonClass} flex-1`}
                >
                  <AppleIcon />
                  Apple
                </button>
                <button
                  type="button"
                  aria-label="Continue with GitHub"
                  className={`${socialButtonClass} flex-1`}
                >
                  <GitHubLogo
                    width="15"
                    height="18"
                    aria-hidden="true"
                    focusable="false"
                  />
                  GitHub
                </button>
              </div>
              <button type="button" className={socialButtonClass}>
                <Lock className="size-[18px]" aria-hidden="true" />
                Continue with SSO
              </button>
            </div>

            <div className="my-5 flex items-center gap-4" aria-hidden="true">
              <div className="h-px flex-1 bg-[#e9e9e9] dark:bg-[#262626]" />
              <span className="text-xs font-medium tracking-wider text-[#737373] uppercase dark:text-[#a1a1a1]">
                or
              </span>
              <div className="h-px flex-1 bg-[#e9e9e9] dark:bg-[#262626]" />
            </div>

            <Form
              action="/login"
              method="post"
              resetOnError={['password']}
              disableWhileProcessing
            >
              {({ processing, errors }) => {
                const error = errors.email ?? errors.password;

                return (
                  <div className="flex w-full flex-col">
                    <label
                      htmlFor="email"
                      className="mb-2 text-sm font-medium select-none"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      autoCapitalize="off"
                      spellCheck={false}
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputClass} ${errors.email ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`}
                    />

                    <label
                      htmlFor="password"
                      className="mt-4 mb-2 text-sm font-medium select-none"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        autoCorrect="off"
                        spellCheck={false}
                        aria-invalid={Boolean(errors.password)}
                        className={`${inputClass} pr-11 ${errors.password ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`}
                      />
                      <button
                        type="button"
                        aria-label={showPassword ? 'Hide' : 'Show'}
                        onClick={() => setShowPassword((value) => !value)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer p-0.5 outline-none focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:focus-visible:ring-[#005aeb]/70"
                      >
                        {showPassword ? (
                          <EyeOff className="size-5" aria-hidden="true" />
                        ) : (
                          <Eye className="size-5" aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <label
                      htmlFor="remember"
                      className="mt-9 flex cursor-pointer items-center gap-2 text-sm select-none"
                    >
                      <input
                        id="remember"
                        name="remember"
                        type="checkbox"
                        value="true"
                        checked={remember}
                        onChange={(event) => setRemember(event.target.checked)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex size-5 shrink-0 items-center justify-center rounded-[5px] ${
                          remember
                            ? 'bg-black text-white dark:bg-white dark:text-black'
                            : 'ring-1 ring-black/25 dark:ring-white/30'
                        }`}
                      >
                        {remember && (
                          <Check className="size-3" strokeWidth={3} />
                        )}
                      </span>
                      Save email and login method on this device
                    </label>

                    {status && (
                      <p
                        role="status"
                        className="mt-4 text-sm text-[#067647] dark:text-[#32d583]"
                      >
                        {status}
                      </p>
                    )}

                    {error && (
                      <p
                        role="alert"
                        className="mt-4 text-sm text-[#b42318] dark:text-[#f97066]"
                      >
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={processing}
                      className="mt-4 flex h-10 w-full items-center justify-center rounded-[8px] bg-[linear-gradient(to_bottom,#2a83ff,#056dff)] px-4 text-sm font-medium text-white ring-1 ring-[#0458d6] outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-[#056dff]/60 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[linear-gradient(to_bottom,#2170ef,#005aeb)] dark:ring-[#004bb8] dark:focus-visible:ring-[#005aeb]/70"
                    >
                      Sign in
                    </button>
                  </div>
                );
              }}
            </Form>

            <div className="mt-4 flex flex-col items-center gap-4">
              <div className="flex flex-col items-center gap-1.5">
                <p className="text-sm text-[#737373] dark:text-[#a1a1a1]">
                  Don&apos;t have an account?{' '}
                  <Link
                    href="/sign-up"
                    className="font-medium text-[#193cb8] outline-none hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#51a2ff] dark:hover:text-[#f5f5f5] dark:focus-visible:ring-[#005aeb]/70"
                  >
                    Sign up
                  </Link>
                </p>
                <p className="text-sm">
                  <Link
                    href="/forgot-password"
                    className="font-medium text-[#193cb8] underline decoration-[0.0625em] underline-offset-[0.15em] outline-none hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#51a2ff] dark:hover:text-[#f5f5f5] dark:focus-visible:ring-[#005aeb]/70"
                  >
                    Trouble signing in?
                  </Link>
                </p>
              </div>

              <div className="mx-auto mt-4 w-[90%] px-8 text-center sm:px-0">
                <p className="text-sm leading-relaxed text-balance">
                  By continuing, I agree to {name}&apos;s{' '}
                  <span className="text-[#737373] underline decoration-[0.0625em] underline-offset-[0.15em] dark:text-[#a1a1a1]">
                    terms
                  </span>
                  ,{' '}
                  <span className="text-[#737373] underline decoration-[0.0625em] underline-offset-[0.15em] dark:text-[#a1a1a1]">
                    privacy policy
                  </span>
                  , and{' '}
                  <span className="text-[#737373] underline decoration-[0.0625em] underline-offset-[0.15em] dark:text-[#a1a1a1]">
                    cookie policy
                  </span>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
