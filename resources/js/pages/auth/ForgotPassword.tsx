import { Form, Link, usePage } from '@inertiajs/react';

import { Button } from '../../components/ui/button';
import {
  AuthHeading,
  AuthShell,
  authLinkClass,
  fieldClass,
  labelClass,
} from './AuthShell';

type ForgotPasswordProps = {
  name: string;
  linkExpired?: boolean;
};

export default function ForgotPassword({
  name,
  linkExpired,
}: ForgotPasswordProps) {
  const { flash } = usePage();
  const status = typeof flash?.status === 'string' ? flash.status : undefined;

  return (
    <AuthShell name={name} title={`Forgot your password — ${name}`} centered>
      <AuthHeading
        title="Forgot your password?"
        description="Enter the email address associated with your account and we'll send you a link to reset your password."
      />

      {linkExpired && (
        <p
          role="alert"
          className="mb-4 text-sm text-[#b42318] dark:text-[#f97066]"
        >
          This password reset link has expired. Request a new one below.
        </p>
      )}

      {status && (
        <p
          role="status"
          className="mb-4 text-sm text-[#067647] dark:text-[#32d583]"
        >
          {status}
        </p>
      )}

      <Form action="/forgot-password" method="post" disableWhileProcessing>
        {({ processing, errors }) => (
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
            {errors.email && (
              <p
                role="alert"
                className="mt-2 text-sm text-[#b42318] dark:text-[#f97066]"
              >
                {errors.email}
              </p>
            )}

            <Button
              type="submit"
              disabled={processing}
              variant="gradient"
              size="authSubmit"
              className="mt-4"
            >
              Send reset link
            </Button>
          </div>
        )}
      </Form>

      <div className="mt-4 flex flex-col items-center gap-1.5">
        <p className="text-sm text-[#737373] dark:text-[#a1a1a1]">
          Remembered it?{' '}
          <Link href="/login" className={authLinkClass}>
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
