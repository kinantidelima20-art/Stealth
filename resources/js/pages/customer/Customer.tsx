import { Head, Link } from '@inertiajs/react';
import { HardDrive, LayoutDashboard, Rocket } from 'lucide-react';

import AppLayout from '../../layouts/AppLayout';
import { formatBytes } from '../../lib/format';

type Summary = {
  buckets: number;
  services: number;
  usageBytes: number;
  quotaBytes: number;
};

type CustomerProps = {
  summary?: Summary;
};

export default function Customer({ summary }: CustomerProps) {
  const buckets = summary?.buckets ?? 0;
  const services = summary?.services ?? 0;
  const usageBytes = summary?.usageBytes ?? 0;
  const quotaBytes = summary?.quotaBytes ?? 0;
  const empty = buckets === 0 && services === 0;

  return (
    <AppLayout>
      <Head title="Overview" />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Workspace
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
          Overview
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Your storage buckets and saved deployment canvas at a glance.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/storage"
          className="rounded-xl border border-border bg-card p-4 outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">
              Storage
            </span>
            <HardDrive
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-foreground">
            {formatBytes(usageBytes)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {buckets} {buckets === 1 ? 'bucket' : 'buckets'}
            {quotaBytes > 0 ? ` · ${formatBytes(quotaBytes)} quota` : ''}
          </p>
        </Link>
        <Link
          href="/deployments"
          className="rounded-xl border border-border bg-card p-4 outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-muted-foreground">
              Deployments
            </span>
            <Rocket
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-foreground">
            {services}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {services === 1
              ? 'service saved on your canvas'
              : 'services saved on your canvas'}
          </p>
        </Link>
      </section>

      {empty && (
        <section className="mt-6 rounded-xl border border-dashed border-border px-6 py-12">
          <div className="mx-auto max-w-sm text-center">
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
              <LayoutDashboard className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-sm font-semibold text-foreground">
              Your workspace is empty
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Create a storage bucket or add services to your deployment canvas
              to get started.
            </p>
            <div className="mt-5 flex justify-center gap-2">
              <Link
                href="/storage"
                className="inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring"
              >
                Open storage
              </Link>
              <Link
                href="/deployments"
                className="inline-flex h-9 items-center rounded-md border border-border px-4 text-sm font-medium text-foreground outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
              >
                Open canvas
              </Link>
            </div>
          </div>
        </section>
      )}
    </AppLayout>
  );
}
