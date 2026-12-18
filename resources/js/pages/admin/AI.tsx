import { Head, router } from '@inertiajs/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  KeyRound,
  LoaderCircle,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';

import { ModelLogo } from '../../components/model-logo';
import { Button } from '../../components/ui/button';
import AppLayout from '../../layouts/AppLayout';
import { cn, postJSON } from '../../lib/utils';

type ProviderRow = {
  id: number;
  name: string;
  type: string;
  base_url: string;
  key_hint: string;
  active: boolean;
  model_count: number;
  enabled_count: number;
};

type ModelRow = {
  id: number;
  provider_id: number;
  provider_name: string;
  provider_type: string;
  model_id: string;
  display_name: string;
  enabled: boolean;
  is_default: boolean;
  manual: boolean;
  thinking: string;
};

type AIProps = {
  providers?: ProviderRow[];
  models?: ModelRow[];
};

type Notice = { tone: 'success' | 'error'; text: string };

type ProviderDraft = {
  id: number | null;
  name: string;
  type: 'openai' | 'anthropic';
  base_url: string;
  api_key: string;
  key_hint: string;
};

const PRESETS = [
  {
    key: 'openai',
    label: 'OpenAI',
    name: 'OpenAI',
    type: 'openai',
    baseUrl: 'https://api.openai.com/v1',
  },
  {
    key: 'anthropic',
    label: 'Anthropic',
    name: 'Anthropic',
    type: 'anthropic',
    baseUrl: 'https://api.anthropic.com',
  },
  {
    key: 'openrouter',
    label: 'OpenRouter',
    name: 'OpenRouter',
    type: 'openai',
    baseUrl: 'https://openrouter.ai/api/v1',
  },
  {
    key: 'deepseek',
    label: 'DeepSeek',
    name: 'DeepSeek',
    type: 'openai',
    baseUrl: 'https://api.deepseek.com/v1',
  },
  {
    key: 'kimi',
    label: 'Kimi',
    name: 'Kimi',
    type: 'openai',
    baseUrl: 'https://api.moonshot.ai/v1',
  },
  {
    key: 'custom',
    label: 'Custom',
    name: '',
    type: 'openai',
    baseUrl: '',
  },
] as const;

const INPUT_CLASS =
  'mt-1 h-10 w-full rounded-lg bg-background px-3 text-sm text-foreground ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring';

function emptyProvider(): ProviderDraft {
  return {
    id: null,
    name: '',
    type: 'openai',
    base_url: '',
    api_key: '',
    key_hint: '',
  };
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Request failed.';
}

function Toggle({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={cn(
        'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-foreground' : 'bg-muted ring-1 ring-border',
      )}
    >
      <span
        className={cn(
          'size-4 rounded-full bg-background shadow-sm transition-transform',
          checked ? 'translate-x-[18px]' : 'translate-x-0.5',
        )}
      />
    </button>
  );
}

export default function AI({ providers, models }: AIProps) {
  const providerList = providers ?? [];
  const modelList = models ?? [];
  const [tab, setTab] = useState<'providers' | 'models'>('providers');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [draft, setDraft] = useState<ProviderDraft>(emptyProvider);

  const [search, setSearch] = useState('');
  const [modelProvider, setModelProvider] = useState(
    providerList[0] ? String(providerList[0].id) : '',
  );
  const [modelId, setModelId] = useState('');
  const [modelDisplayName, setModelDisplayName] = useState('');
  const [editingModel, setEditingModel] = useState<number | null>(null);
  const [editName, setEditName] = useState('');

  const selectedProvider =
    modelProvider || (providerList[0] ? String(providerList[0].id) : '');
  const query = search.trim().toLowerCase();
  const filteredModels = modelList.filter((model) => {
    if (!query) return true;
    return (
      model.model_id.toLowerCase().includes(query) ||
      model.display_name.toLowerCase().includes(query) ||
      model.provider_name.toLowerCase().includes(query)
    );
  });

  async function run(key: string, action: () => Promise<string | void>) {
    if (busy) return;
    setBusy(key);
    setNotice(null);
    try {
      const message = await action();
      if (message) setNotice({ tone: 'success', text: message });
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(null);
    }
  }

  function openCreate() {
    setDraft(emptyProvider());
    setFormOpen(true);
    setNotice(null);
  }

  function openEdit(provider: ProviderRow) {
    setDraft({
      id: provider.id,
      name: provider.name,
      type: provider.type === 'anthropic' ? 'anthropic' : 'openai',
      base_url: provider.base_url,
      api_key: '',
      key_hint: provider.key_hint,
    });
    setFormOpen(true);
    setNotice(null);
    setTab('providers');
    window.setTimeout(() => {
      document
        .getElementById('provider-form')
        ?.scrollIntoView({ block: 'start' });
    }, 0);
  }

  function applyPreset(preset: (typeof PRESETS)[number]) {
    setDraft((current) => ({
      ...current,
      name: preset.key === 'custom' ? current.name : preset.name,
      type: preset.type,
      base_url: preset.key === 'custom' ? '' : preset.baseUrl,
    }));
  }

  async function saveProvider(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    setBusy('provider-form');
    setNotice(null);
    try {
      const path = draft.id
        ? `/admin/ai/providers/${draft.id}`
        : '/admin/ai/providers';
      const saved = (await postJSON(path, {
        name: draft.name,
        type: draft.type,
        base_url: draft.base_url,
        api_key: draft.api_key,
      })) as { id?: number };
      const id = draft.id ?? saved.id;
      if (!id) throw new Error('Provider saved, but its ID is missing.');

      let testMessage = 'Connection successful.';
      let testFailure: string | null = null;
      try {
        const result = (await postJSON(
          `/admin/ai/providers/${id}/test`,
          {},
        )) as { message?: string };
        testMessage = result.message ?? testMessage;
      } catch (error) {
        testFailure = errorMessage(error);
      }

      setFormOpen(false);
      setDraft(emptyProvider());
      if (testFailure) {
        setNotice({
          tone: 'error',
          text: `Provider saved, but the connection test failed: ${testFailure}`,
        });
      } else {
        setNotice({
          tone: 'success',
          text: `Provider saved. ${testMessage}`,
        });
      }
      router.reload();
    } catch (error) {
      setNotice({ tone: 'error', text: errorMessage(error) });
    } finally {
      setBusy(null);
    }
  }

  async function testProvider(provider: ProviderRow) {
    await run(`test-${provider.id}`, async () => {
      const result = (await postJSON(
        `/admin/ai/providers/${provider.id}/test`,
        {},
      )) as { message?: string };
      return `${provider.name}: ${result.message ?? 'Connection successful.'}`;
    });
  }

  async function refreshProvider(provider: ProviderRow) {
    await run(`refresh-${provider.id}`, async () => {
      const result = (await postJSON(
        `/admin/ai/providers/${provider.id}/refresh`,
        {},
      )) as { added?: number; removed?: number };
      router.reload();
      return `Models refreshed for ${provider.name}: ${result.added ?? 0} added, ${result.removed ?? 0} removed.`;
    });
  }

  async function toggleProvider(provider: ProviderRow) {
    await run(`active-${provider.id}`, async () => {
      await postJSON(`/admin/ai/providers/${provider.id}/toggle-active`, {});
      router.reload();
    });
  }

  async function deleteProvider(provider: ProviderRow) {
    if (
      !window.confirm(
        `Delete ${provider.name} and all of its models? This cannot be undone.`,
      )
    ) {
      return;
    }
    await run(`delete-${provider.id}`, async () => {
      await postJSON(`/admin/ai/providers/${provider.id}/delete`, {});
      router.reload();
    });
  }

  async function addModel(event: FormEvent) {
    event.preventDefault();
    if (!selectedProvider) {
      setNotice({ tone: 'error', text: 'Choose a provider first.' });
      return;
    }
    await run('model-add', async () => {
      await postJSON('/admin/ai/models', {
        provider_id: Number(selectedProvider),
        model_id: modelId,
        display_name: modelDisplayName,
      });
      setModelId('');
      setModelDisplayName('');
      router.reload();
      return 'Model added. Enable it to make it available.';
    });
  }

  async function saveDisplayName(model: ModelRow) {
    await run(`name-${model.id}`, async () => {
      await postJSON(`/admin/ai/models/${model.id}/display-name`, {
        display_name: editName,
      });
      setEditingModel(null);
      router.reload();
    });
  }

  async function toggleModel(model: ModelRow) {
    await run(`enabled-${model.id}`, async () => {
      await postJSON(`/admin/ai/models/${model.id}/toggle-enabled`, {});
      router.reload();
    });
  }

  async function updateThinking(model: ModelRow, thinking: string) {
    await run(`thinking-${model.id}`, async () => {
      await postJSON(`/admin/ai/models/${model.id}/thinking`, { thinking });
      router.reload();
    });
  }

  async function setDefaultModel(model: ModelRow) {
    await run(`default-${model.id}`, async () => {
      await postJSON(`/admin/ai/models/${model.id}/default`, {});
      router.reload();
    });
  }

  async function deleteModel(model: ModelRow) {
    if (!window.confirm(`Delete ${model.model_id}?`)) return;
    await run(`delete-model-${model.id}`, async () => {
      await postJSON(`/admin/ai/models/${model.id}/delete`, {});
      router.reload();
    });
  }

  return (
    <AppLayout>
      <Head title="AI" />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Platform
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
          AI
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Connect model providers and choose which models customers can use in
          chat. API keys are encrypted at rest and never sent back to the
          browser.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="AI settings"
        className="mt-6 flex gap-4 border-b border-border"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'providers'}
          onClick={() => {
            setTab('providers');
            setNotice(null);
          }}
          className={cn(
            '-mb-px border-b-2 px-1 pt-2 pb-3 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
            tab === 'providers'
              ? 'border-foreground text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground',
          )}
        >
          Providers
          <span className="ml-1.5 rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {providerList.length}
          </span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'models'}
          onClick={() => {
            setTab('models');
            setNotice(null);
          }}
          className={cn(
            '-mb-px border-b-2 px-1 pt-2 pb-3 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
            tab === 'models'
              ? 'border-foreground text-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground',
          )}
        >
          Models
          <span className="ml-1.5 rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            {modelList.length}
          </span>
        </button>
      </div>

      {notice && (
        <div
          role={notice.tone === 'error' ? 'alert' : 'status'}
          className={cn(
            'mt-5 flex items-start gap-2 rounded-lg border px-4 py-3 text-sm',
            notice.tone === 'error'
              ? 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300',
          )}
        >
          {notice.tone === 'error' ? (
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
          ) : (
            <CheckCircle2
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
          )}
          <span className="min-w-0 flex-1">{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="grid size-5 shrink-0 place-items-center rounded text-current/70 outline-none hover:bg-black/5 hover:text-current focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-white/10"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {tab === 'providers' && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-2xl text-sm text-muted-foreground">
              Use an OpenAI-compatible endpoint for OpenAI, OpenRouter,
              DeepSeek, Kimi, Ollama, or vLLM, or connect Anthropic directly.
            </p>
            {!formOpen && (
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={openCreate}
                className="inline-flex items-center gap-1.5"
              >
                <Plus className="size-4" aria-hidden="true" />
                Add provider
              </Button>
            )}
          </div>

          {formOpen && (
            <section
              id="provider-form"
              className="mt-5 scroll-mt-4 rounded-xl border border-border bg-card p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-sm font-semibold text-foreground">
                    {draft.id ? 'Edit provider' : 'Add provider'}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Choose a preset or enter any OpenAI-compatible or Anthropic
                    endpoint.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="iconSm"
                  aria-label="Close provider form"
                  onClick={() => {
                    setFormOpen(false);
                    setDraft(emptyProvider());
                  }}
                >
                  <X className="size-4" aria-hidden="true" />
                </Button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Presets
                </span>
                {PRESETS.map((preset) => (
                  <Button
                    key={preset.key}
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => applyPreset(preset)}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>

              <form
                onSubmit={saveProvider}
                className="mt-5 grid gap-4 md:grid-cols-2"
              >
                <div>
                  <label
                    htmlFor="provider-name"
                    className="text-sm font-medium text-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="provider-name"
                    required
                    maxLength={80}
                    value={draft.name}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    placeholder="OpenAI"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="provider-type"
                    className="text-sm font-medium text-foreground"
                  >
                    Type
                  </label>
                  <select
                    id="provider-type"
                    value={draft.type}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        type: event.target.value as 'openai' | 'anthropic',
                      }))
                    }
                    className={INPUT_CLASS}
                  >
                    <option value="openai">OpenAI-compatible</option>
                    <option value="anthropic">Anthropic</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="provider-base-url"
                    className="text-sm font-medium text-foreground"
                  >
                    Base URL
                  </label>
                  <input
                    id="provider-base-url"
                    type="url"
                    required
                    maxLength={500}
                    value={draft.base_url}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        base_url: event.target.value,
                      }))
                    }
                    placeholder="https://api.openai.com/v1"
                    className={INPUT_CLASS}
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Models are fetched from{' '}
                    <code className="font-mono">/models</code>, or{' '}
                    <code className="font-mono">/v1/models</code> for Anthropic.
                  </p>
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="provider-api-key"
                    className="text-sm font-medium text-foreground"
                  >
                    API key
                  </label>
                  <input
                    id="provider-api-key"
                    type="password"
                    autoComplete="off"
                    maxLength={1000}
                    value={draft.api_key}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        api_key: event.target.value,
                      }))
                    }
                    placeholder={
                      draft.id
                        ? draft.key_hint
                          ? `Leave blank to keep ${draft.key_hint}`
                          : 'Leave blank to keep the current key'
                        : 'sk-...'
                    }
                    className={INPUT_CLASS}
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    {draft.id ? 'Leave blank to keep the existing key. ' : ''}
                    Stored encrypted; only the last four characters are shown.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 md:col-span-2">
                  <Button
                    type="submit"
                    variant="default"
                    size="default"
                    disabled={busy === 'provider-form'}
                    className="inline-flex items-center gap-2 disabled:opacity-50"
                  >
                    {busy === 'provider-form' ? (
                      <LoaderCircle
                        className="size-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : null}
                    Save &amp; test connection
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    onClick={() => {
                      setFormOpen(false);
                      setDraft(emptyProvider());
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </section>
          )}

          {providerList.length === 0 && !formOpen ? (
            <section className="mt-5 rounded-xl border border-dashed border-border px-6 py-12">
              <div className="mx-auto max-w-sm text-center">
                <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
                  <KeyRound className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-sm font-semibold text-foreground">
                  No providers yet
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Add a provider and fetch its models to start configuring the
                  AI chat.
                </p>
              </div>
            </section>
          ) : providerList.length > 0 ? (
            <section className="mt-5 overflow-hidden rounded-xl border border-border">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[980px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                      <th scope="col" className="px-4 py-3 font-medium">
                        Provider
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Base URL
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        API key
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Models
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Active
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {providerList.map((provider) => {
                      const testKey = `test-${provider.id}`;
                      const refreshKey = `refresh-${provider.id}`;
                      return (
                        <tr key={provider.id} className="hover:bg-muted/40">
                          <td className="px-4 py-3">
                            <span className="block truncate font-medium text-foreground">
                              {provider.name}
                            </span>
                            <span className="mt-1 inline-flex rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                              {provider.type === 'anthropic'
                                ? 'Anthropic'
                                : 'OpenAI-compatible'}
                            </span>
                          </td>
                          <td className="max-w-[260px] px-4 py-3">
                            <span
                              title={provider.base_url}
                              className="block truncate font-mono text-xs text-muted-foreground"
                            >
                              {provider.base_url}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                            {provider.key_hint || 'No key'}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {provider.enabled_count} / {provider.model_count}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Toggle
                                checked={provider.active}
                                onChange={() => void toggleProvider(provider)}
                                disabled={Boolean(busy)}
                                label={
                                  provider.active
                                    ? `Disable ${provider.name}`
                                    : `Enable ${provider.name}`
                                }
                              />
                              <span className="text-xs text-muted-foreground">
                                {provider.active ? 'Active' : 'Disabled'}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <Button
                                type="button"
                                variant="outline"
                                size="xs"
                                disabled={Boolean(busy)}
                                onClick={() => void testProvider(provider)}
                                className="inline-flex items-center gap-1 disabled:opacity-50"
                              >
                                {busy === testKey ? (
                                  <LoaderCircle
                                    className="size-3 animate-spin"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Zap className="size-3" aria-hidden="true" />
                                )}
                                Test
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                size="xs"
                                disabled={Boolean(busy)}
                                onClick={() => void refreshProvider(provider)}
                                className="inline-flex items-center gap-1 disabled:opacity-50"
                              >
                                {busy === refreshKey ? (
                                  <LoaderCircle
                                    className="size-3 animate-spin"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <RefreshCw
                                    className="size-3"
                                    aria-hidden="true"
                                  />
                                )}
                                Refresh
                              </Button>
                              <Button
                                type="button"
                                variant="outline"
                                size="xs"
                                disabled={Boolean(busy)}
                                onClick={() => openEdit(provider)}
                                className="inline-flex items-center gap-1 disabled:opacity-50"
                              >
                                <Pencil className="size-3" aria-hidden="true" />
                                Edit
                              </Button>
                              <Button
                                type="button"
                                variant="ghostDanger"
                                size="xs"
                                disabled={Boolean(busy)}
                                onClick={() => void deleteProvider(provider)}
                                className="inline-flex items-center gap-1 disabled:opacity-50"
                              >
                                <Trash2 className="size-3" aria-hidden="true" />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
        </div>
      )}

      {tab === 'models' && (
        <div className="mt-6">
          <p className="max-w-2xl text-sm text-muted-foreground">
            Newly fetched models start disabled. Enable the ones customers may
            use and pick one default model for new chats.
          </p>

          <section className="mt-5 rounded-xl border border-border bg-card p-5">
            <h2 className="text-sm font-semibold text-foreground">
              Add a model manually
            </h2>
            <p className="mt-1 text-xs text-muted-foreground">
              For providers without a models endpoint. Manual models are kept
              across refreshes and start disabled.
            </p>
            {providerList.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">
                Add a provider first, then fetch or add its models.
              </p>
            ) : (
              <form
                onSubmit={addModel}
                className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto]"
              >
                <div>
                  <label
                    htmlFor="model-provider"
                    className="text-xs font-medium text-foreground"
                  >
                    Provider
                  </label>
                  <select
                    id="model-provider"
                    value={selectedProvider}
                    onChange={(event) => setModelProvider(event.target.value)}
                    className={INPUT_CLASS}
                  >
                    {providerList.map((provider) => (
                      <option key={provider.id} value={String(provider.id)}>
                        {provider.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="model-id"
                    className="text-xs font-medium text-foreground"
                  >
                    Model ID
                  </label>
                  <input
                    id="model-id"
                    required
                    maxLength={200}
                    value={modelId}
                    onChange={(event) => setModelId(event.target.value)}
                    placeholder="gpt-4o-mini"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label
                    htmlFor="model-display-name"
                    className="text-xs font-medium text-foreground"
                  >
                    Display name{' '}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="model-display-name"
                    maxLength={200}
                    value={modelDisplayName}
                    onChange={(event) =>
                      setModelDisplayName(event.target.value)
                    }
                    placeholder="GPT-4o mini"
                    className={INPUT_CLASS}
                  />
                </div>
                <Button
                  type="submit"
                  variant="default"
                  size="default"
                  disabled={busy === 'model-add'}
                  className="mt-1 inline-flex items-center justify-center gap-1.5 md:col-span-2 xl:col-span-1 xl:mt-6 disabled:opacity-50"
                >
                  {busy === 'model-add' ? (
                    <LoaderCircle
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Plus className="size-4" aria-hidden="true" />
                  )}
                  Add model
                </Button>
              </form>
            )}
          </section>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search models, providers..."
                aria-label="Search models"
                className="h-10 w-full rounded-lg bg-background pr-3 pl-9 text-sm text-foreground ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            <span className="text-xs text-muted-foreground">
              {filteredModels.length}{' '}
              {filteredModels.length === 1 ? 'model' : 'models'}
            </span>
          </div>

          {modelList.length === 0 ? (
            <section className="mt-5 rounded-xl border border-dashed border-border px-6 py-12">
              <div className="mx-auto max-w-sm text-center">
                <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
                  <Star className="size-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-sm font-semibold text-foreground">
                  No models yet
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Refresh a provider to fetch its models, or add one manually
                  above.
                </p>
              </div>
            </section>
          ) : (
            <section className="mt-5 overflow-hidden rounded-xl border border-border">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1020px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                      <th scope="col" className="px-4 py-3 font-medium">
                        Model
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Provider
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Enabled
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Thinking
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Default
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredModels.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-10 text-center text-sm text-muted-foreground"
                        >
                          No models match your search.
                        </td>
                      </tr>
                    ) : (
                      filteredModels.map((model) => {
                        const editing = editingModel === model.id;
                        const nameBusy = busy === `name-${model.id}`;
                        const enabledBusy = busy === `enabled-${model.id}`;
                        const thinkingBusy = busy === `thinking-${model.id}`;
                        const defaultBusy = busy === `default-${model.id}`;
                        return (
                          <tr key={model.id} className="hover:bg-muted/40">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <span className="grid size-8 shrink-0 place-items-center rounded-md bg-muted text-foreground ring-1 ring-border">
                                  <ModelLogo
                                    modelId={model.model_id}
                                    providerType={model.provider_type}
                                    className="size-4"
                                  />
                                </span>
                                <div className="min-w-0">
                                  {editing ? (
                                    <div className="flex items-center gap-1.5">
                                      <input
                                        autoFocus
                                        maxLength={200}
                                        value={editName}
                                        onChange={(event) =>
                                          setEditName(event.target.value)
                                        }
                                        onKeyDown={(event) => {
                                          if (event.key === 'Enter') {
                                            event.preventDefault();
                                            void saveDisplayName(model);
                                          }
                                          if (event.key === 'Escape') {
                                            setEditingModel(null);
                                          }
                                        }}
                                        aria-label={`Display name for ${model.model_id}`}
                                        placeholder={model.model_id}
                                        className="h-8 w-48 rounded-md bg-background px-2 text-sm text-foreground ring-1 ring-border outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                                      />
                                      <Button
                                        type="button"
                                        variant="default"
                                        size="iconSm"
                                        disabled={nameBusy}
                                        onClick={() =>
                                          void saveDisplayName(model)
                                        }
                                        aria-label="Save display name"
                                      >
                                        {nameBusy ? (
                                          <LoaderCircle
                                            className="size-3.5 animate-spin"
                                            aria-hidden="true"
                                          />
                                        ) : (
                                          <Check
                                            className="size-3.5"
                                            aria-hidden="true"
                                          />
                                        )}
                                      </Button>
                                      <Button
                                        type="button"
                                        variant="outline"
                                        size="iconSm"
                                        onClick={() => setEditingModel(null)}
                                        aria-label="Cancel display name edit"
                                      >
                                        <X
                                          className="size-3.5"
                                          aria-hidden="true"
                                        />
                                      </Button>
                                    </div>
                                  ) : (
                                    <>
                                      <span className="block max-w-[280px] truncate font-medium text-foreground">
                                        {model.display_name || model.model_id}
                                      </span>
                                      <span className="block max-w-[280px] truncate font-mono text-xs text-muted-foreground">
                                        {model.model_id}
                                      </span>
                                    </>
                                  )}
                                  {model.manual && (
                                    <span className="mt-1 inline-flex rounded-sm bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                                      Manual
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="block text-foreground">
                                {model.provider_name}
                              </span>
                              <span className="block text-xs text-muted-foreground">
                                {model.provider_type === 'anthropic'
                                  ? 'Anthropic'
                                  : 'OpenAI-compatible'}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <Toggle
                                  checked={model.enabled}
                                  onChange={() => void toggleModel(model)}
                                  disabled={Boolean(busy)}
                                  label={
                                    model.enabled
                                      ? `Disable ${model.model_id}`
                                      : `Enable ${model.model_id}`
                                  }
                                />
                                <span className="text-xs text-muted-foreground">
                                  {model.enabled ? 'Enabled' : 'Disabled'}
                                </span>
                                {enabledBusy && (
                                  <LoaderCircle
                                    className="size-3.5 animate-spin text-muted-foreground"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <select
                                  aria-label={`Thinking setting for ${model.model_id}`}
                                  value={model.thinking || 'default'}
                                  disabled={Boolean(busy)}
                                  onChange={(event) =>
                                    void updateThinking(
                                      model,
                                      event.target.value,
                                    )
                                  }
                                  className="h-8 rounded-md bg-background px-2 text-xs text-foreground ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                                >
                                  <option value="default">Default</option>
                                  <option value="off">Off</option>
                                  <option value="low">Low</option>
                                  <option value="high">High</option>
                                  <option value="max">Max</option>
                                </select>
                                {thinkingBusy && (
                                  <LoaderCircle
                                    className="size-3.5 animate-spin text-muted-foreground"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              {model.is_default ? (
                                <span className="inline-flex items-center gap-1 rounded-sm bg-foreground px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide text-background uppercase">
                                  <Star
                                    className="size-3 fill-current"
                                    aria-hidden="true"
                                  />
                                  Default
                                </span>
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="xs"
                                  disabled={Boolean(busy)}
                                  onClick={() => void setDefaultModel(model)}
                                  className="inline-flex items-center gap-1 disabled:opacity-50"
                                  title="Set as the default model and enable it"
                                >
                                  {defaultBusy ? (
                                    <LoaderCircle
                                      className="size-3 animate-spin"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <Star
                                      className="size-3"
                                      aria-hidden="true"
                                    />
                                  )}
                                  Set default
                                </Button>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1.5">
                                {!editing && (
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="iconSm"
                                    disabled={Boolean(busy)}
                                    onClick={() => {
                                      setEditingModel(model.id);
                                      setEditName(model.display_name);
                                    }}
                                    aria-label={`Edit display name for ${model.model_id}`}
                                    title="Edit display name"
                                  >
                                    <Pencil
                                      className="size-3.5"
                                      aria-hidden="true"
                                    />
                                  </Button>
                                )}
                                <Button
                                  type="button"
                                  variant="ghostDanger"
                                  size="iconSm"
                                  disabled={Boolean(busy)}
                                  onClick={() => void deleteModel(model)}
                                  aria-label={`Delete ${model.model_id}`}
                                  title="Delete model"
                                >
                                  <Trash2
                                    className="size-3.5"
                                    aria-hidden="true"
                                  />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )}
    </AppLayout>
  );
}
