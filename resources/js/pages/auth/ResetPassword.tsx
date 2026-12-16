import { Form, Head } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { AuthShell, inputClass, labelClass } from './AuthShell';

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
    <AuthShell name={name}>
      <Head title={`Reset your password — ${name}`} />
      <div className="mb-6">
        <h1 className="text-center text-2xl font-semibold text-balance">
          Reset your password
        </h1>
        <p className="mt-3 text-center text-sm leading-relaxed text-[#737373] dark:text-[#a1a1a1]">
          Enter a new password for your account.
        </p>
      </div>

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
              className={`${inputClass} ${errors.email ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`}
            />

            <label
              htmlFor="password"
              className="mt-4 mb-2 block text-sm font-medium select-none"
            >
              New password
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
              className="mt-4 mb-2 block text-sm font-medium select-none"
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
              className={`${inputClass} ${errors.password_confirmation ? 'ring-red-500 focus:ring-red-500 dark:ring-red-400' : ''}`}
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
