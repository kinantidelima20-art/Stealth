import { Form, Head, Link, router } from '@inertiajs/react';
import {
  Check,
  ChevronRight,
  Copy,
  Download,
  Eye,
  File as FileIcon,
  Folder,
  Globe,
  Lock,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';

import AppLayout from '../../layouts/AppLayout';
import { formatBytes, formatDate } from '../../lib/format';

type Bucket = {
  id: number;
  name: string;
  bucket: string;
  public: boolean;
  usage_bytes: number;
  created_at: string;
};

type Entry = {
  name: string;
  path: string;
  folder: boolean;
  size: number;
  content_type?: string;
  updated_at?: string;
};

type StorageBucketProps = {
  bucket: Bucket;
  entries: Entry[];
  folder: string;
  query: string;
  usageBytes: number;
  quotaBytes: number;
};

const imageExtensions = /\.(png|jpe?g|gif|webp|svg|avif)$/i;

async function postJSON(url: string, body: unknown) {
  const response = await fetch(url, {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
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

export default function StorageBucket({
  bucket,
  entries,
  folder,
  query,
  usageBytes,
  quotaBytes,
}: StorageBucketProps) {
  const list = entries ?? [];
  const showPath = `/customer/storage/${bucket.bucket}`;
  const fileInput = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ name: string; url: string } | null>(
    null,
  );
  const [deleting, setDeleting] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const segments = folder ? folder.split('/').filter(Boolean) : [];

  async function uploadOne(file: File, targetFolder: string, name: string) {
    setUploading(name);
    const presigned = await postJSON(`${showPath}/uploads`, {
      folder: targetFolder,
      name,
      size: file.size,
    });
    const headers = (presigned.headers ?? {}) as Record<string, string>;
    const response = await fetch(String(presigned.url), {
      method: String(presigned.method ?? 'PUT'),
      headers,
      body: file,
    });
    if (!response.ok) {
      throw new Error(`Upload of ${name} failed (${response.status}).`);
    }
  }

  async function uploadFiles(files: FileList | File[]) {
    const pending = Array.from(files);
    if (pending.length === 0) return;
    setFailure(null);
    try {
      for (const file of pending) {
        await uploadOne(file, folder, file.name);
      }
      router.reload();
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Upload failed.');
      router.reload();
    } finally {
      setUploading(null);
    }
  }

  async function createFolder() {
    const name = window.prompt('Folder name');
    if (!name || name.includes('/') || name.includes('\\')) return;
    const target = folder ? `${folder}/${name}` : name;
    setFailure(null);
    try {
      await uploadOne(new File([], '.keep'), target, '.keep');
      router.reload();
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Upload failed.');
    } finally {
      setUploading(null);
    }
  }

  async function downloadURL(entry: Entry): Promise<string> {
    const data = await postJSON(`${showPath}/downloads`, { path: entry.path });
    return String(data.url ?? '');
  }

  async function open(entry: Entry) {
    setFailure(null);
    try {
      const url = await downloadURL(entry);
      window.open(url, '_blank', 'noopener');
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    }
  }

  async function showPreview(entry: Entry) {
    setFailure(null);
    try {
      const url = await downloadURL(entry);
      setPreview({ name: entry.name, url });
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    }
  }

  async function copyURL(entry: Entry) {
    setFailure(null);
    try {
      const url = await downloadURL(entry);
      await navigator.clipboard.writeText(url);
      setCopied(entry.path);
      setTimeout(() => setCopied(null), 2000);
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    }
  }

  async function remove(entry: Entry) {
    setFailure(null);
    try {
      await postJSON(`${showPath}/delete-object`, {
        path: entry.path,
        folder: entry.folder,
      });
      setDeleting(null);
      router.reload();
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    }
  }

  return (
    <AppLayout>
      <Head title={`${bucket.name} · Storage`} />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Storage
        </p>
        <h1 className="mt-1 inline-flex items-center gap-2 text-2xl font-semibold tracking-tight text-foreground">
          {bucket.name}
          <span className="inline-flex items-center gap-1 rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
            {bucket.public ? (
              <Globe className="size-3.5" />
            ) : (
              <Lock className="size-3.5" />
            )}
            {bucket.public ? 'Public' : 'Private'}
          </span>
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          {formatBytes(usageBytes)} of {formatBytes(quotaBytes)} quota used.{' '}
          {bucket.public
            ? 'Anyone with a file URL can download from this bucket.'
            : 'Downloads use temporary links that expire after 15 minutes.'}
        </p>
      </header>

      <nav
        aria-label="Breadcrumb"
        className="mt-6 flex flex-wrap items-center gap-1 text-sm"
      >
        <Link
          href={showPath}
          className="font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          {bucket.name}
        </Link>
        {segments.map((segment, index) => {
          const target = segments.slice(0, index + 1).join('/');
          return (
            <span key={target} className="inline-flex items-center gap-1">
              <ChevronRight className="size-4 text-muted-foreground" />
              <Link
                href={`${showPath}?folder=${encodeURIComponent(target)}`}
                className="text-muted-foreground outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                {segment}
              </Link>
            </span>
          );
        })}
        {query && (
          <span className="ml-2 text-muted-foreground">
            Search results for “{query}”
          </span>
        )}
      </nav>

      {failure && (
        <p role="alert" className="mt-4 text-sm text-red-600 dark:text-red-400">
          {failure}
        </p>
      )}

      <section
        onDragOver={(event) => {
          event.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragOver(false);
          if (event.dataTransfer.files.length > 0) {
            void uploadFiles(event.dataTransfer.files);
          }
        }}
        className={`mt-4 rounded-xl border border-dashed px-6 py-8 text-center ${
          dragOver ? 'border-foreground bg-muted/60' : 'border-border'
        }`}
      >
        <Upload className="mx-auto size-8 text-muted-foreground" />
        <p className="mt-3 text-sm font-medium text-foreground">
          {uploading ? `Uploading ${uploading}…` : 'Drop files here to upload'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Files go straight to storage, up to 512 MB each. Existing names are
          never overwritten.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={uploading !== null}
            onClick={() => fileInput.current?.click()}
            className="rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            Choose files
          </button>
          <button
            type="button"
            disabled={uploading !== null}
            onClick={() => void createFolder()}
            className="inline-flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          >
            <Plus className="size-4" />
            New folder
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          multiple
          className="sr-only"
          onChange={(event) => {
            if (event.target.files) void uploadFiles(event.target.files);
            event.target.value = '';
          }}
        />
      </section>

      <Form method="get" action={showPath} className="mt-6">
        {({ processing }) => (
          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="q"
                defaultValue={query}
                placeholder="Search this bucket…"
                aria-label="Search this bucket"
                className="h-10 w-full rounded-lg bg-background pr-3 pl-9 text-sm text-foreground ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
              <input type="hidden" name="folder" value={folder} />
            </div>
            <button
              type="submit"
              disabled={processing}
              className="h-10 rounded-lg bg-foreground px-4 text-sm font-medium text-background outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
            >
              Search
            </button>
            {query && (
              <Link
                href={`${showPath}?folder=${encodeURIComponent(folder)}`}
                className="text-sm font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
              >
                Clear
              </Link>
            )}
          </div>
        )}
      </Form>

      <section className="mt-4 overflow-hidden rounded-xl border border-border">
        {list.length === 0 ? (
          <div className="px-6 py-12 text-center">
            {query ? (
              <>
                <Search className="mx-auto size-8 text-muted-foreground" />
                <h2 className="mt-3 text-sm font-semibold text-foreground">
                  No matches
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Nothing in this bucket matches “{query}”.
                </p>
              </>
            ) : (
              <>
                <Folder className="mx-auto size-8 text-muted-foreground" />
                <h2 className="mt-3 text-sm font-semibold text-foreground">
                  This folder is empty
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Upload your first file above.
                </p>
              </>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-medium">
                    Name
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Size
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Modified
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {list.map((entry) => (
                  <tr key={entry.path} className="hover:bg-muted/40">
                    <td className="px-4 py-3">
                      {entry.folder ? (
                        <Link
                          href={`${showPath}?folder=${encodeURIComponent(entry.path)}`}
                          className="inline-flex items-center gap-2 font-medium text-foreground outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Folder className="size-4 shrink-0 text-muted-foreground" />
                          {entry.name}
                        </Link>
                      ) : (
                        <span className="inline-flex min-w-0 items-center gap-2 font-medium text-foreground">
                          <FileIcon className="size-4 shrink-0 text-muted-foreground" />
                          <span className="truncate">{entry.name}</span>
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {entry.folder ? '—' : formatBytes(entry.size)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                      {entry.updated_at ? formatDate(entry.updated_at) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      {deleting === entry.path ? (
                        <span className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void remove(entry)}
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
                        </span>
                      ) : (
                        <span className="inline-flex flex-wrap items-center gap-1">
                          {!entry.folder &&
                            imageExtensions.test(entry.name) && (
                              <button
                                type="button"
                                onClick={() => void showPreview(entry)}
                                title="Preview"
                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Eye className="size-3.5" />
                                Preview
                              </button>
                            )}
                          {!entry.folder && (
                            <>
                              <button
                                type="button"
                                onClick={() => void open(entry)}
                                title="Download"
                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Download className="size-3.5" />
                                Download
                              </button>
                              <button
                                type="button"
                                onClick={() => void copyURL(entry)}
                                title={
                                  bucket.public
                                    ? 'Copy public URL'
                                    : 'Copy temporary URL (expires in 15 minutes)'
                                }
                                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {copied === entry.path ? (
                                  <Check className="size-3.5" />
                                ) : (
                                  <Copy className="size-3.5" />
                                )}
                                {copied === entry.path ? 'Copied' : 'Copy URL'}
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => setDeleting(entry.path)}
                            title={
                              entry.folder
                                ? 'Delete folder and contents'
                                : 'Delete file'
                            }
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-600 outline-none ring-1 ring-red-200 focus-visible:ring-2 focus-visible:ring-ring dark:text-red-400 dark:ring-red-900"
                          >
                            <Trash2 className="size-3.5" />
                            Delete
                          </button>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview of ${preview.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setPreview(null)}
        >
          <figure
            className="max-h-full max-w-3xl rounded-xl bg-background p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <figcaption className="truncate text-sm font-medium text-foreground">
                {preview.name}
              </figcaption>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close preview"
                className="rounded-md p-1 text-foreground outline-none ring-1 ring-border focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="size-4" />
              </button>
            </div>
            <img
              src={preview.url}
              alt={preview.name}
              className="mt-3 max-h-[70vh] w-auto rounded-lg object-contain"
            />
          </figure>
        </div>
      )}
    </AppLayout>
  );
}
