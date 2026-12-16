import { Head } from '@inertiajs/react';
import {
  Check,
  Copy,
  Database,
  Globe,
  LoaderCircle,
  Plus,
  Rocket,
  Server,
  Trash2,
} from 'lucide-react';
import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';

import AppLayout from '../../layouts/AppLayout';
import { Button } from '../../components/ui/button';
import { cn } from '../../lib/utils';

type ServiceKind = 'postgres' | 'redis' | 'app';
type ServiceStatus = 'draft' | 'deployed';

type DeploymentService = {
  id: number;
  name: string;
  kind: ServiceKind;
  x: number;
  y: number;
  status: ServiceStatus;
  connection: string;
};

type DeploymentsProps = {
  services: DeploymentService[];
};

const KIND_META: Record<
  ServiceKind,
  {
    label: string;
    icon: typeof Database;
    className: string;
  }
> = {
  postgres: {
    label: 'Postgres',
    icon: Database,
    className: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  redis: {
    label: 'Redis',
    icon: Server,
    className: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
  },
  app: {
    label: 'App',
    icon: Globe,
    className: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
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

export default function Deployments({ services: initial }: DeploymentsProps) {
  const [services, setServices] = useState<DeploymentService[]>(initial ?? []);
  const [adding, setAdding] = useState<ServiceKind | null>(null);
  const [deploying, setDeploying] = useState(false);
  const [dragging, setDragging] = useState<number | null>(null);
  const [copied, setCopied] = useState<number | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    lastX: number;
    lastY: number;
  } | null>(null);

  const hasDraft = services.some((service) => service.status === 'draft');
  const canvasWidth = Math.max(
    920,
    ...services.map((service) => service.x + 300),
  );
  const canvasHeight = Math.max(
    620,
    ...services.map((service) => service.y + 240),
  );

  async function addService(kind: ServiceKind) {
    setAdding(kind);
    setFailure(null);
    try {
      const count = services.length;
      const x = 72 + (count % 3) * 280;
      const y = 72 + Math.floor(count / 3) * 190;
      const created = (await postJSON('/customer/deployments/services', {
        kind,
        x,
        y,
      })) as DeploymentService;
      setServices((current) => [...current, created]);
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    } finally {
      setAdding(null);
    }
  }

  async function deployAll() {
    if (services.length === 0) return;
    setDeploying(true);
    setFailure(null);
    try {
      const data = await postJSON('/customer/deployments/deploy');
      const updated = (data.services ?? []) as DeploymentService[];
      if (Array.isArray(updated) && updated.length > 0) {
        setServices(updated);
      } else {
        setServices((current) =>
          current.map((service) => ({ ...service, status: 'deployed' })),
        );
      }
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    } finally {
      setDeploying(false);
    }
  }

  async function removeService(id: number) {
    setFailure(null);
    try {
      await postJSON(`/customer/deployments/services/${id}/delete`, {});
      setServices((current) => current.filter((service) => service.id !== id));
    } catch (error) {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    }
  }

  function startDrag(
    event: ReactPointerEvent<HTMLDivElement>,
    service: DeploymentService,
  ) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      id: service.id,
      startX: event.clientX,
      startY: event.clientY,
      originX: service.x,
      originY: service.y,
      lastX: service.x,
      lastY: service.y,
    };
    setDragging(service.id);
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    const x = Math.max(
      0,
      Math.min(2000, Math.round(drag.originX + event.clientX - drag.startX)),
    );
    const y = Math.max(
      0,
      Math.min(2000, Math.round(drag.originY + event.clientY - drag.startY)),
    );
    drag.lastX = x;
    drag.lastY = y;
    setServices((current) =>
      current.map((service) =>
        service.id === drag.id ? { ...service, x, y } : service,
      ),
    );
  }

  function endDrag(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;
    setDragging(null);
    if (
      event.currentTarget.hasPointerCapture(event.pointerId) &&
      drag.lastX === drag.originX &&
      drag.lastY === drag.originY
    ) {
      return;
    }
    void postJSON(`/customer/deployments/services/${drag.id}/move`, {
      x: drag.lastX,
      y: drag.lastY,
    }).catch((error) => {
      setFailure(error instanceof Error ? error.message : 'Request failed.');
    });
  }

  async function copyConnection(service: DeploymentService) {
    try {
      await navigator.clipboard.writeText(service.connection);
      setCopied(service.id);
      window.setTimeout(() => {
        setCopied((current) => (current === service.id ? null : current));
      }, 1500);
    } catch {
      setFailure('Could not copy connection string.');
    }
  }

  return (
    <AppLayout>
      <Head title="Deployments" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <header>
          <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
            Canvas
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
            Deployments
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Arrange services on the canvas, then deploy Postgres, Redis, and
            apps together.
          </p>
        </header>
        <Button
          type="button"
          onClick={deployAll}
          disabled={deploying || services.length === 0}
          className="self-start sm:self-auto"
        >
          {deploying ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Rocket className="size-4" aria-hidden="true" />
          )}
          {hasDraft ? 'Deploy' : 'Redeploy'}
        </Button>
      </div>

      {failure && (
        <p
          role="alert"
          className="mt-4 rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {failure}
        </p>
      )}

      <section className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-2.5">
          <span className="mr-auto text-xs font-medium text-muted-foreground">
            {services.length === 0
              ? 'Canvas is empty'
              : `${services.length} service${services.length === 1 ? '' : 's'}`}
          </span>
          {(
            [
              ['postgres', 'Postgres'],
              ['redis', 'Redis'],
              ['app', 'App'],
            ] as Array<[ServiceKind, string]>
          ).map(([kind, label]) => {
            const Icon = KIND_META[kind].icon;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => addService(kind)}
                disabled={adding !== null || services.length >= 12}
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                {adding === kind ? (
                  <LoaderCircle
                    className="size-3.5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Plus className="size-3.5" aria-hidden="true" />
                )}
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </button>
            );
          })}
        </div>

        <div className="overflow-auto">
          <div
            className="relative"
            style={{
              width: canvasWidth,
              height: canvasHeight,
              backgroundImage:
                'radial-gradient(circle, var(--border) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          >
            {services.length === 0 && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="max-w-xs text-center">
                  <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
                    <Rocket className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 text-sm font-semibold text-foreground">
                    Nothing on the canvas
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add Postgres, Redis, or an App above to start building your
                    stack.
                  </p>
                </div>
              </div>
            )}

            {services.map((service) => {
              const meta = KIND_META[service.kind] ?? KIND_META.app;
              const Icon = meta.icon;
              const deployed = service.status === 'deployed';
              return (
                <div
                  key={service.id}
                  style={{ left: service.x, top: service.y }}
                  className={cn(
                    'absolute z-10 w-64 select-none rounded-xl border border-border bg-background shadow-sm transition-shadow',
                    dragging === service.id &&
                      'z-20 shadow-xl ring-1 ring-ring',
                  )}
                >
                  <div
                    onPointerDown={(event) => startDrag(event, service)}
                    onPointerMove={moveDrag}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    className="flex cursor-grab touch-none items-center gap-3 rounded-t-xl border-b border-border px-3.5 py-3 active:cursor-grabbing"
                  >
                    <span
                      className={cn(
                        'grid size-9 shrink-0 place-items-center rounded-lg',
                        meta.className,
                      )}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-foreground">
                        {service.name}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {meta.label}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium',
                        deployed
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'bg-muted text-muted-foreground',
                      )}
                    >
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          deployed ? 'bg-emerald-500' : 'bg-muted-foreground',
                        )}
                      />
                      {deployed ? 'Live' : 'Draft'}
                    </span>
                  </div>

                  <div className="space-y-3 p-3.5">
                    {deployed ? (
                      <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 py-1.5 pr-1 pl-2.5">
                        <code className="min-w-0 flex-1 truncate font-mono text-[11px] text-muted-foreground">
                          {service.connection}
                        </code>
                        <button
                          type="button"
                          onClick={() => copyConnection(service)}
                          aria-label="Copy connection string"
                          className="grid size-7 shrink-0 place-items-center rounded text-muted-foreground outline-none hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {copied === service.id ? (
                            <Check className="size-3.5" aria-hidden="true" />
                          ) : (
                            <Copy className="size-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        Not deployed yet. Click Deploy to bring this service
                        online.
                      </p>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-wide text-muted-foreground/70 uppercase">
                        {service.kind}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeService(service.id)}
                        aria-label={`Delete ${service.name}`}
                        className="grid size-7 place-items-center rounded text-muted-foreground outline-none transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}
