import { Form, Head, Link } from '@inertiajs/react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useState } from 'react';

import { AppleIcon, GitHubLogo, GoogleIcon } from '../../components/BrandLogos';
import {
  AuthShell,
  inputClass,
  labelClass,
  submitButtonClass,
} from './AuthShell';

type SignUpProps = {
  name: string;
};

const socialButtonClass =
  'flex h-10 w-full items-center justify-center gap-2 rounded-[8px] bg-white px-4 text-sm font-medium text-[#171717] ring-1 ring-black/10 outline-none hover:bg-neutral-100 focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:bg-[#0f0f0f] dark:text-[#f5f5f5] dark:ring-white/15 dark:hover:bg-neutral-800/60 dark:focus-visible:ring-[#005aeb]/70';

export default function SignUp({ name }: SignUpProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthShell name={name} authLink={{ href: '/login', label: 'Log in' }}>
      <Head title={`Sign up — ${name}`} />
      <div className="mb-6">
        <h1 className="text-center text-2xl font-semibold text-balance">
          Sign up to {name}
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
        action="/sign-up"
        method="post"
        resetOnError={['password', 'password_confirmation']}
        disableWhileProcessing
      >
        {({ processing, errors }) => {
          const error =
            errors.name ??
            errors.email ??
            errors.password ??
            errors.password_confirmation;

          return (
            <div className="flex w-full flex-col">
              <label htmlFor="name" className={labelClass}>
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                autoCapitalize="words"
                spellCheck={false}
                aria-invalid={Boolean(errors.name)}
                className={`${inputClass} ${errors.name ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`}
              />

              <label htmlFor="email" className={`${labelClass} mt-4`}>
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

              <label htmlFor="password" className={`${labelClass} mt-4`}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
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
                htmlFor="password_confirmation"
                className={`${labelClass} mt-4`}
              >
                Confirm password
              </label>
              <input
                id="password_confirmation"
                name="password_confirmation"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                autoCorrect="off"
                spellCheck={false}
                aria-invalid={Boolean(errors.password_confirmation)}
                className={`${inputClass} ${errors.password_confirmation ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`}
              />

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
                className={submitButtonClass}
              >
                Sign up
              </button>
            </div>
          );
        }}
      </Form>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-sm text-[#737373] dark:text-[#a1a1a1]">
            Already have an account?{' '}
            <Link
              href="/login"
              className="font-medium text-[#193cb8] outline-none hover:text-[#171717] focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#51a2ff] dark:hover:text-[#f5f5f5] dark:focus-visible:ring-[#005aeb]/70"
            >
              Log in
            </Link>
          </p>
        </div>

        <div className="mx-auto mt-4 w-[90%] px-8 text-center sm:px-0">
          <p className="text-sm leading-relaxed text-balance">
            By continuing, I agree to the{' '}
            <a
              href="https://www.cloudflare.com/terms/"
              target="_blank"
              rel="noreferrer"
              className="text-[#737373] underline decoration-[0.0625em] underline-offset-[0.15em] outline-none focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#a1a1a1]"
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              href="https://www.cloudflare.com/privacy-policy/"
              target="_blank"
              rel="noreferrer"
              className="text-[#737373] underline decoration-[0.0625em] underline-offset-[0.15em] outline-none focus-visible:ring-2 focus-visible:ring-[#056dff]/60 dark:text-[#a1a1a1]"
            >
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </AuthShell>
  );
}
