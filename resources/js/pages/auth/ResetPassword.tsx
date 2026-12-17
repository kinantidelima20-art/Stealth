import { Form } from '@inertiajs/react';
import { useState } from 'react';

import { Button } from '../../components/ui/button';
import {
  AuthHeading,
  AuthShell,
  PasswordField,
  fieldClass,
  labelClass,
} from './AuthShell';

type ResetPasswordProps = {
  name: string;
  token: string;
  email: string;
};

export default function ResetPassword({
  name,
  token,
  email,
}: ResetPasswordProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthShell name={name} title={`Reset your password — ${name}`}>
      <AuthHeading
        title="Reset your password"
        description="Enter a new password for your account."
      />

      <Form
        action="/reset-password"
        method="post"
        resetOnError={['password', 'password_confirmation']}
        disableWhileProcessing
      >
        {({ processing, errors }) => (
          <div className="flex w-full flex-col">
            <input type="hidden" name="token" value={token} readOnly />

            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              readOnly
              defaultValue={email}
              aria-invalid={Boolean(errors.email)}
              className={fieldClass(errors.email)}
            />

            <PasswordField
              id="password"
              name="password"
              label="New password"
              autoComplete="new-password"
              error={errors.password}
              visible={showPassword}
              onToggle={() => setShowPassword((value) => !value)}
            />
            {errors.password && (
              <p
                role="alert"
                className="mt-2 text-sm text-[#b42318] dark:text-[#f97066]"
              >
                {errors.password}
              </p>
            )}

            <label
              htmlFor="password_confirmation"
              className={`${labelClass} mt-4`}
            >
              Confirm new password
            </label>
            <input
              id="password_confirmation"
              name="password_confirmation"
              type="password"
              autoComplete="new-password"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={Boolean(errors.password_confirmation)}
              className={fieldClass(errors.password_confirmation)}
            />
            {errors.password_confirmation && (
              <p
                role="alert"
                className="mt-2 text-sm text-[#b42318] dark:text-[#f97066]"
              >
                {errors.password_confirmation}
              </p>
            )}

            {errors.email && (
              <p
                role="alert"
                className="mt-4 text-sm text-[#b42318] dark:text-[#f97066]"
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
              Reset password
            </Button>
          </div>
        )}
      </Form>
    </AuthShell>
  );
}
