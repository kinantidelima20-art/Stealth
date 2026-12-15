import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Check, Eye, EyeOff, Lock } from 'lucide-react';
import { useState } from 'react';

type LoginProps = {
  name: string;
};

function GoogleIcon() {
  return (
    <svg
      width="15"
      height="18"
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      style={{ display: 'block' }}
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg
      width="15"
      height="18"
      viewBox="0 0 15 18"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M7.31054 4.48641C8.0927 4.48641 9.07315 3.95762 9.65701 3.25258C10.1858 2.61363 10.5714 1.72131 10.5714 0.82899C10.5714 0.707811 10.5604 0.586631 10.5383 0.487484C9.66803 0.520533 8.62148 1.07135 7.99355 1.80944C7.49781 2.37128 7.04614 3.25258 7.04614 4.15592C7.04614 4.28811 7.06818 4.42031 7.07919 4.46438C7.13427 4.47539 7.22241 4.48641 7.31054 4.48641ZM4.55646 17.8162C5.62504 17.8162 6.09874 17.1001 7.43172 17.1001C8.78672 17.1001 9.08416 17.7941 10.2739 17.7941C11.4417 17.7941 12.2238 16.7145 12.9619 15.657C13.7881 14.4452 14.1296 13.2554 14.1517 13.2003C14.0746 13.1783 11.8382 12.2639 11.8382 9.69713C11.8382 7.47183 13.6009 6.46935 13.7 6.39223C12.5323 4.71775 10.7586 4.67369 10.2739 4.67369C8.96298 4.67369 7.8944 5.46686 7.22241 5.46686C6.49533 5.46686 5.53691 4.71775 4.40223 4.71775C2.24303 4.71775 0.0507812 6.5024 0.0507812 9.87339C0.0507812 11.9665 0.865989 14.1808 1.86847 15.6129C2.72775 16.8247 3.47686 17.8162 4.55646 17.8162Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="15"
      height="18"
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M15.9971 0C7.16448 0 0.000411782 7.2028 0.000411782 16.0894C-0.0237699 19.4347 1.01764 22.7039 2.97925 25.4405C4.94085 28.1772 7.72472 30.2447 10.9422 31.3543C11.742 31.5016 12.0336 31.0049 12.0336 30.5788C12.0336 30.1968 12.0201 29.1854 12.0121 27.8426C7.56255 28.8148 6.62367 25.6857 6.62367 25.6857C5.89643 23.8275 4.84742 23.332 4.84742 23.332C3.39479 22.3338 4.95755 22.3537 4.95755 22.3537C5.46809 22.4277 5.95449 22.6158 6.37926 22.9033C6.80402 23.1908 7.15581 23.5702 7.40751 24.0121C8.83429 26.4702 11.1514 25.7623 12.0632 25.3489C12.1338 24.5372 12.4934 23.7757 13.079 23.198C9.52646 22.7925 5.78999 21.4123 5.78999 15.2469C5.76383 13.6557 6.35196 12.1137 7.43643 10.93C6.94808 9.54089 7.004 8.02324 7.59332 6.67232C7.59332 6.67232 8.93642 6.23961 11.9918 8.32169C14.611 7.59909 17.3826 7.59909 20.0018 8.32169C23.0554 6.23961 24.396 6.67232 24.396 6.67232C24.9865 8.02285 25.0434 9.54066 24.5554 10.93C25.64 12.1134 26.2276 13.6558 26.2 15.2469C26.2 21.4273 22.4598 22.7907 18.8962 23.1859C19.2798 23.5803 19.5746 24.0493 19.7617 24.5626C19.9488 25.0759 20.0239 25.6219 19.9822 26.1654C19.9822 28.3163 19.9625 30.0514 19.9625 30.5788C19.9625 31.0091 20.2504 31.5094 21.0626 31.3525C24.2777 30.2411 27.0591 28.1731 29.0189 25.437C30.9787 22.7009 32.0191 19.4331 31.9951 16.0894C31.9951 7.2028 24.8322 0 15.9971 0Z" />
    </svg>
  );
}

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
                  <GitHubIcon />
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
