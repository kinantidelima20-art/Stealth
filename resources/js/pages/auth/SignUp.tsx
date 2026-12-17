import { Form, Link } from '@inertiajs/react';
import { useState } from 'react';

import { Button } from '../../components/ui/button';
import {
  AuthHeading,
  AuthShell,
  LegalFooter,
  PasswordField,
  SocialLogin,
  authLinkClass,
  fieldClass,
  labelClass,
} from './AuthShell';

type SignUpProps = {
  name: string;
};

export default function SignUp({ name }: SignUpProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthShell
      name={name}
      title={`Sign up — ${name}`}
      authLink={{ href: '/login', label: 'Log in' }}
    >
      <AuthHeading title={`Sign up to ${name}`} />
      <SocialLogin />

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
                className={fieldClass(errors.name)}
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
                className={fieldClass(errors.email)}
              />

              <PasswordField
                id="password"
                name="password"
                label="Password"
                autoComplete="new-password"
                error={errors.password}
                visible={showPassword}
                onToggle={() => setShowPassword((value) => !value)}
              />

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
                className={fieldClass(errors.password_confirmation)}
              />

              {error && (
                <p
                  role="alert"
                  className="mt-4 text-sm text-[#b42318] dark:text-[#f97066]"
                >
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={processing}
                variant="gradient"
                size="authSubmit"
                className="mt-4"
              >
                Sign up
              </Button>
            </div>
          );
        }}
      </Form>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-sm text-[#737373] dark:text-[#a1a1a1]">
            Already have an account?{' '}
            <Link href="/login" className={authLinkClass}>
              Log in
            </Link>
          </p>
        </div>

        <LegalFooter>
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
        </LegalFooter>
      </div>
    </AuthShell>
  );
}
