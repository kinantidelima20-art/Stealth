import { Head } from '@inertiajs/react';
import { HardDrive, Rocket, Shield, Users } from 'lucide-react';

import { UsageChart } from '../../components/blocks/UsageChart';
import type { UsageActivity } from '../../components/blocks/UsageChart';
import AppLayout from '../../layouts/AppLayout';

type Stats = {
  users: number;
  admins: number;
  buckets: number;
  services: number;
};

type AdminProps = {
  stats?: Stats;
  activity?: UsageActivity;
};

const CARDS = [
  {
    key: 'users',
    label: 'Users',
    icon: Users,
    description: 'Registered accounts',
  },
  {
    key: 'admins',
    label: 'Admins',
    icon: Shield,
    description: 'Platform administrators',
  },
  {
    key: 'buckets',
    label: 'Storage buckets',
    icon: HardDrive,
    description: 'Buckets created by customers',
  },
  {
    key: 'services',
    label: 'Canvas services',
    icon: Rocket,
    description: 'Saved deployment canvas entries',
  },
] as const;

export default function Admin({ stats, activity }: AdminProps) {
  return (
    <AppLayout>
      <Head title="Admin" />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Platform
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
          Overview
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Current platform totals across all accounts.
        </p>
      </header>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.key}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-muted-foreground">
                  {card.label}
                </span>
                <Icon
                  className="size-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-2xl font-semibold tracking-tight tabular-nums text-foreground">
                {stats?.[card.key] ?? 0}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {card.description}
              </p>
            </div>
          );
        })}
      </section>

      <section className="mt-8">
        <UsageChart
          title="Platform Activity"
          description="New users, storage buckets, and canvas services across all accounts."
          activity={activity}
        />
      </section>
    </AppLayout>
  );
}
