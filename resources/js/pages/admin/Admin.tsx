import { Head } from '@inertiajs/react';

type AdminProps = {
  avatarUrl: string;
};

export default function Admin({ avatarUrl }: AdminProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <Head title="Admin" />
      <img
        src={avatarUrl}
        alt="Admin avatar"
        width={96}
        height={96}
        className="size-24 rounded-full"
      />
      <p>hi there admin page</p>
    </div>
  );
}
