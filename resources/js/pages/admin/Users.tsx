import { Head, Link } from '@inertiajs/react';
import { BadgeCheck, Users as UsersIcon } from 'lucide-react';

import AppLayout from '../../layouts/AppLayout';
import { formatBytes, formatDate } from '../../lib/format';

type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  email_verified_at: string | null;
  created_at: string;
  storage_bytes: number;
};

type Pagination = {
  current_page: number;
  last_page: number;
  total: number;
  prev_page_url: string;
  next_page_url: string;
};

type UsersProps = {
  users: UserRow[];
  pagination?: Pagination;
};

export default function Users({ users, pagination }: UsersProps) {
  const list = users ?? [];
  const page = pagination;

  return (
    <AppLayout>
      <Head title="Users" />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Platform
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
          Users
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Everyone with an account on this platform.{' '}
          {page?.total ?? list.length}{' '}
          {(page?.total ?? list.length) === 1 ? 'user' : 'users'} registered.
        </p>
      </header>

      {list.length === 0 ? (
        <section className="mt-8 rounded-xl border border-dashed border-border px-6 py-12">
          <div className="mx-auto max-w-sm text-center">
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
              <UsersIcon className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-sm font-semibold text-foreground">
              No users yet
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Accounts show up here as soon as someone signs up.
            </p>
          </div>
        </section>
      ) : (
        <section className="mt-8 overflow-hidden rounded-xl border border-border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    User
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Role
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Storage
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Joined
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {list.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/40">
                    <td className="px-4 py-3">
                      <span className="block min-w-0">
                        <span className="block truncate font-medium text-foreground">
                          {user.name}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {user.email}
                        </span>
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          user.role === 'admin'
                            ? 'inline-flex rounded-sm bg-foreground px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-background uppercase'
                            : 'inline-flex rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-muted-foreground uppercase'
                        }
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {user.email_verified_at ? (
                        <span className="inline-flex items-center gap-1.5 text-foreground">
                          <BadgeCheck
                            className="size-4 text-muted-foreground"
                            aria-hidden="true"
                          />
                          Verified
                        </span>
                      ) : (
                        <span className="text-muted-foreground">
                          Unverified
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {formatBytes(user.storage_bytes ?? 0)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {formatDate(user.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {page && page.last_page > 1 && (
        <nav
          aria-label="Users pagination"
          className="mt-4 flex items-center justify-between gap-4 text-sm"
        >
          {page.prev_page_url ? (
            <Link
              href={page.prev_page_url}
              className="font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              Previous
            </Link>
          ) : (
            <span className="text-muted-foreground">Previous</span>
          )}
          <span className="text-muted-foreground">
            Page {page.current_page} of {page.last_page}
          </span>
          {page.next_page_url ? (
            <Link
              href={page.next_page_url}
              className="font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
            >
              Next
            </Link>
          ) : (
            <span className="text-muted-foreground">Next</span>
          )}
        </nav>
      )}
    </AppLayout>
  );
}
