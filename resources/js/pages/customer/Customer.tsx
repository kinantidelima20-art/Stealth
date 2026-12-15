import { Head } from '@inertiajs/react';
import { LayoutDashboard } from 'lucide-react';

import AppLayout from '../../layouts/AppLayout';

export default function Customer() {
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
          This is where your apps, databases, and deployments will live.
        </p>
      </header>

      <section className="mt-8 rounded-xl border border-dashed border-border px-6 py-12">
        <div className="mx-auto max-w-sm text-center">
          <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
            <LayoutDashboard className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-sm font-semibold text-foreground">
            Nothing deployed yet
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Follow the docs to ship your first app, then its resources show up
            here.
          </p>
          <a
            href="https://laravel.com/cloud/docs"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-9 items-center rounded-md bg-foreground px-4 text-sm font-medium text-background outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring"
          >
            Read the docs
          </a>
        </div>
      </section>
    </AppLayout>
  );
}
