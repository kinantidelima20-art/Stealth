import { Form, Link, usePage } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { useState } from 'react';

import { Button } from '../../components/ui/button';
import {
  AuthHeading,
  AuthShell,
  LegalFooter,
  PasswordField,
  SocialLogin,
  authLinkClass,
  authUnderlineLinkClass,
  fieldClass,
  labelClass,
} from './AuthShell';

type LoginProps = {
  name: string;
};

export default function Login({ name }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const { flash } = usePage();
  const status = typeof flash?.status === 'string' ? flash.status : undefined;

  return (
    <AuthShell
      name={name}
      title={`Sign in to ${name}`}
      authLink={{ href: '/sign-up', label: 'Sign up' }}
    >
      <AuthHeading title={`Sign in to ${name}`} />
      <SocialLogin />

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
              <label htmlFor="email" className={labelClass}>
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
                autoComplete="current-password"
                error={errors.password}
                visible={showPassword}
                onToggle={() => setShowPassword((value) => !value)}
              />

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
                  {remember && <Check className="size-3" strokeWidth={3} />}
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

              <Button
                type="submit"
                disabled={processing}
                variant="gradient"
                size="authSubmit"
                className="mt-4"
              >
                Sign in
              </Button>
            </div>
          );
        }}
      </Form>

      <div className="mt-4 flex flex-col items-center gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <p className="text-sm text-[#737373] dark:text-[#a1a1a1]">
            Don&apos;t have an account?{' '}
            <Link href="/sign-up" className={authLinkClass}>
              Sign up
            </Link>
          </p>
          <p className="text-sm">
            <Link href="/forgot-password" className={authUnderlineLinkClass}>
              Trouble signing in?
            </Link>
          </p>
        </div>

        <LegalFooter>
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
        </LegalFooter>
      </div>
    </AuthShell>
  );
}
