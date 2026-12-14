import { Head } from '@inertiajs/react';

type CustomerProps = {
  avatarUrl: string;
};

export default function Customer({ avatarUrl }: CustomerProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
      <Head title="Customer" />
      <img
        src={avatarUrl}
        alt="Customer avatar"
        width={96}
        height={96}
        className="size-24 rounded-full"
      />
      <p>hi there is customer page</p>
    </div>
  );
}
