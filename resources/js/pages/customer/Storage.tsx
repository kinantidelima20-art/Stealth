import { Form, Head, Link, router, usePage } from '@inertiajs/react';
import {
  Check,
  Copy,
  Globe,
  HardDrive,
  KeyRound,
  Lock,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';

import AppLayout from '../../layouts/AppLayout';
import { formatBytes, formatDate } from '../../lib/format';

type BucketRow = {
  id: number;
  name: string;
  bucket: string;
  public: boolean;
  usage_bytes: number;
  created_at: string;
};

type Credential = {
  access_key: string;
  created_at: string;
};

type StorageProps = {
  buckets: BucketRow[];
  credential: Credential | null;
  usageBytes: number;
  quotaBytes: number;
  endpoint: string;
  region: string;
};

type RevealedSecret = {
  accessKey: string;
  secretKey: string;
  endpoint: string;
  region: string;
};

async function postJSON(url: string, body?: unknown) {
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await response.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;
  if (!response.ok) {
    throw new Error(
      typeof data.error === 'string' ? data.error : 'Request failed.',
    );
  }
  return data;
}

export default function Storage({
  buckets,
  credential,
  usageBytes,
  quotaBytes,
  endpoint,
  region,
}: StorageProps) {
  const page = usePage();
  const errors = (page.props.errors ?? {}) as Record<string, string>;
  const list = buckets ?? [];
  const [secret, setSecret] = useState<RevealedSecret | null>(null);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  const [confirmRevoke, setConfirmRevoke] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const percent = Math.min(100, (usageBytes / quotaBytes) * 100);

  async function rotate() {
    setBusy(true);
    setFailure(null);
    try {
      const data = await postJSON('/customer/storage/credentials/rotate');
      setSecret({
        accessKey: String(data.accessKey ?? ''),
        secretKey: String(data.secretKey ?? ''),
        endpoint: String(data.endpoint ?? endpoint),
        region: String(data.region ?? region),
      });
      setConfirmRevoke(false);
      router.reload();
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    } finally {
      setBusy(false);
    }
  }

  async function revoke() {
    setBusy(true);
    setFailure(null);
    try {
      await postJSON('/customer/storage/credentials/revoke');
      setConfirmRevoke(false);
      router.reload();
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    } finally {
      setBusy(false);
    }
  }

  async function copySecret() {
    if (!secret) return;
    await navigator.clipboard.writeText(secret.secretKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <AppLayout>
      <Head title="Storage" />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Deploy
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
          Storage
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          S3-compatible buckets stored on this server. Point any S3 client —
          aws-cli, rclone, or an SDK — at the endpoint below with your own
          access key.
        </p>
      </header>

      <section className="mt-8 rounded-xl border border-border px-6 py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
            <HardDrive className="size-4 text-muted-foreground" />
            Usage
          </h2>
          <p className="text-sm text-muted-foreground">
            {formatBytes(usageBytes)} of {formatBytes(quotaBytes)} used
          </p>
        </div>
        <div
          className="mt-3 h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={Math.round(percent)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Storage usage"
        >
          <div
            className="h-full rounded-full bg-foreground"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Uploads are rejected before they would exceed your quota or the 512 MB
          per-file limit.
        </p>
      </section>

      <section className="mt-6 rounded-xl border border-border px-6 py-5">
        <h2 className="inline-flex items-center gap-2 text-sm font-medium text-foreground">
          <KeyRound className="size-4 text-muted-foreground" />
          S3 access key
        </h2>
        {failure && (
          <p
            role="alert"
            className="mt-3 text-sm text-red-600 dark:text-red-400"
          >
            {failure}
          </p>
        )}
        {secret ? (
          <div className="mt-4 rounded-lg bg-muted/60 px-4 py-4">
            <p className="text-sm font-medium text-foreground">
              Copy your secret key now — it will not be shown again.
            </p>
            <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-[120px_1fr]">
              <dt className="text-muted-foreground">Access key</dt>
              <dd className="font-mono break-all text-foreground">
                {secret.accessKey}
              </dd>
              <dt className="text-muted-foreground">Secret key</dt>
              <dd className="flex items-center gap-2 font-mono break-all text-foreground">
                <span className="min-w-0 flex-1">{secret.secretKey}</span>
                <button
                  type="button"
                  onClick={copySecret}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {copied ? (
                    <Check className="size-3.5" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </dd>
              <dt className="text-muted-foreground">Endpoint</dt>
              <dd className="font-mono break-all text-foreground">
                {secret.endpoint}
              </dd>
              <dt className="text-muted-foreground">Region</dt>
              <dd className="font-mono text-foreground">{secret.region}</dd>
            </dl>
            <button
              type="button"
              onClick={() => setSecret(null)}
              className="mt-4 rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              I saved it
            </button>
          </div>
        ) : credential ? (
          <div className="mt-3">
            <p className="text-sm text-muted-foreground">
              Access key{' '}
              <span className="font-mono text-foreground">
                {credential.access_key}
              </span>{' '}
              · endpoint{' '}
              <span className="font-mono text-foreground">{endpoint}</span> ·
              region <span className="font-mono text-foreground">{region}</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              The secret is only shown when a key is generated or rotated.
              Rotating immediately revokes the previous secret.
            </p>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={rotate}
                className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                <RefreshCw className="size-4" />
                Rotate secret
              </button>
              {confirmRevoke ? (
                <>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={revoke}
                    className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                  >
                    Confirm revoke
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmRevoke(false)}
                    className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmRevoke(true)}
                  className="rounded-md px-3 py-1.5 text-sm font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Revoke key
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-3">
            <p className="text-sm text-muted-foreground">
              Generate a key pair to use this storage from S3 clients. The
              secret is shown once.
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={rotate}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              <KeyRound className="size-4" />
              Generate access key
            </button>
          </div>
        )}
      </section>

      <section className="mt-6 rounded-xl border border-border px-6 py-5">
        <h2 className="text-sm font-medium text-foreground">New bucket</h2>
        <Form action="/customer/storage/buckets" method="post" className="mt-4">
          {({ processing }) => (
            <div className="flex flex-wrap items-start gap-3">
              <div className="min-w-56 flex-1">
                <label
                  htmlFor="bucket-name"
                  className="text-sm font-medium text-foreground"
                >
                  Bucket name
                </label>
                <input
                  id="bucket-name"
                  name="name"
                  required
                  placeholder="photos"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-1 h-10 w-full rounded-lg bg-background px-3 text-sm text-foreground ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  3–42 lowercase letters, numbers, and hyphens.
                </p>
                {errors.name && (
                  <p
                    role="alert"
                    className="mt-1 text-sm text-red-600 dark:text-red-400"
                  >
                    {errors.name}
                  </p>
                )}
              </div>
              <label className="mt-6 flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  name="public"
                  value="1"
                  className="size-4"
                />
                Public bucket
              </label>
              <button
                type="submit"
                disabled={processing}
                className="mt-6 h-10 rounded-lg bg-foreground px-4 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
              >
                Create bucket
              </button>
            </div>
          )}
        </Form>
      </section>

      <section className="mt-6 overflow-hidden rounded-xl border border-border">
        {list.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <HardDrive className="mx-auto size-8 text-muted-foreground" />
            <h2 className="mt-3 text-sm font-semibold text-foreground">
              No buckets yet
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Create your first bucket above, then upload files into it.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    Bucket
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Visibility
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Size
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Created
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {list.map((bucket) => (
                  <tr key={bucket.id} className="hover:bg-muted/40">
                    <td className="px-4 py-3">
                      <Link
                        href={`/customer/storage/${bucket.bucket}`}
                        className="font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {bucket.name}
                      </Link>
                      <span className="block font-mono text-xs text-muted-foreground">
                        {bucket.bucket}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-foreground">
                        {bucket.public ? (
                          <Globe className="size-4 text-muted-foreground" />
                        ) : (
                          <Lock className="size-4 text-muted-foreground" />
                        )}
                        {bucket.public ? 'Public' : 'Private'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatBytes(bucket.usage_bytes)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {formatDate(bucket.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            router.post(
                              `/customer/storage/buckets/${bucket.bucket}/toggle-public`,
                              {},
                              { preserveScroll: true },
                            )
                          }
                          className="rounded-md px-2 py-1 text-xs font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {bucket.public ? 'Make private' : 'Make public'}
                        </button>
                        {deleting === bucket.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                router.post(
                                  `/customer/storage/buckets/${bucket.bucket}/delete`,
                                  {},
                                )
                              }
                              className="rounded-md bg-red-600 px-2 py-1 text-xs font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              Confirm delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleting(null)}
                              className="rounded-md px-2 py-1 text-xs font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setDeleting(bucket.id)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-600 outline-none ring-1 ring-red-200 focus-visible:ring-2 focus-visible:ring-ring dark:text-red-400 dark:ring-red-900"
                          >
                            <Trash2 className="size-3.5" />
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AppLayout>
  );
}
