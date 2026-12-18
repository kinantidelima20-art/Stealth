import { Head, Link, router } from '@inertiajs/react';
import {
  AlertCircle,
  Brain,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  Eye,
  LoaderCircle,
  MessageSquare,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

import { ModelLogo } from '../../components/model-logo';
import { Button } from '../../components/ui/button';
import {
  ChatComposer,
  type ThinkingMode,
} from '../../components/ui/chat-composer';
import AppLayout from '../../layouts/AppLayout';
import { cn, postJSON } from '../../lib/utils';
import {
  AGENT_APPS,
  AGENT_CONNECTED_APPS,
  AGENT_DICTATION,
  AGENT_FOLDERS,
} from './agent-products';

type ThreadRow = {
  id: number;
  title: string;
  model_id?: number;
  updated_at: string;
};

type ModelOption = {
  id: number;
  model_id: string;
  name: string;
  provider_name: string;
  provider_type: string;
  is_default: boolean;
};

type ArtifactRow = {
  id: number;
  message_id: number;
  kind: string;
  title: string;
  content: string;
  created_at: string;
};

type MessageRow = {
  id: number;
  role: string;
  content: string;
  thinking?: string;
  status?: string;
  error_message?: string;
  model_name: string;
  created_at: string;
  artifacts: ArtifactRow[];
};

type AgentProps = {
  threads?: ThreadRow[];
  activeThread?: ThreadRow | null;
  messages?: MessageRow[];
  models?: ModelOption[];
  defaultModelId?: number;
};

type Notice = { tone: 'error' | 'success'; text: string };

const EMPTY_THREADS: ThreadRow[] = [];
const EMPTY_MESSAGES: MessageRow[] = [];
const EMPTY_MODELS: ModelOption[] = [];

const THINKING_STORAGE_KEY = 'stealth.agent.thinking';

function initialThinkingMode(): ThinkingMode {
  try {
    const stored = window.localStorage.getItem(THINKING_STORAGE_KEY);
    if (
      stored === 'default' ||
      stored === 'off' ||
      stored === 'low' ||
      stored === 'high' ||
      stored === 'max'
    ) {
      return stored;
    }
  } catch {
    // Storage can be unavailable in private browsing.
  }
  return 'default';
}

const interFont = {
  '--aui-font':
    "'Inter Variable', 'Inter', ui-sans-serif, system-ui, sans-serif",
} as CSSProperties;

function latestArtifact(messages: MessageRow[]): ArtifactRow | null {
  for (let i = messages.length - 1; i >= 0; i--) {
    const artifacts = messages[i].artifacts;
    if (artifacts.length > 0) return artifacts[artifacts.length - 1];
  }
  return null;
}

async function readEventStream(
  body: ReadableStream<Uint8Array>,
  onEvent: (event: string, data: string) => void,
) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  const flush = (raw: string) => {
    let event = 'message';
    const data: string[] = [];
    for (const line of raw.split('\n')) {
      if (line.startsWith('event:')) {
        event = line.slice(6).trim();
      } else if (line.startsWith('data:')) {
        data.push(line.slice(5).replace(/^ /, ''));
      }
    }
    if (data.length > 0) onEvent(event, data.join('\n'));
  };

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');
    let index = buffer.indexOf('\n\n');
    while (index >= 0) {
      flush(buffer.slice(0, index));
      buffer = buffer.slice(index + 2);
      index = buffer.indexOf('\n\n');
    }
  }
  buffer += decoder.decode().replace(/\r\n/g, '\n');
  if (buffer.trim()) flush(buffer);
}

export default function Agent({
  threads = EMPTY_THREADS,
  activeThread = null,
  messages: initialMessages = EMPTY_MESSAGES,
  models = EMPTY_MODELS,
}: AgentProps) {
  const [threadList, setThreadList] = useState<ThreadRow[]>(threads);
  const [currentThread, setCurrentThread] = useState<ThreadRow | null>(
    activeThread,
  );
  const [messages, setMessages] = useState<MessageRow[]>(initialMessages);
  const [artifact, setArtifact] = useState<ArtifactRow | null>(() =>
    latestArtifact(initialMessages),
  );
  const [notice, setNotice] = useState<Notice | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [selectedModelId, setSelectedModelId] = useState<number>(
    () => models[0]?.id ?? 0,
  );
  const [thinkingMode, setThinkingMode] =
    useState<ThinkingMode>(initialThinkingMode);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const streamAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    streamAbortRef.current?.abort();
    streamAbortRef.current = null;
    setStreaming(false);
    setThreadList(threads);
    setCurrentThread(activeThread);
    setMessages(initialMessages);
    setArtifact(latestArtifact(initialMessages));
    const last = initialMessages[initialMessages.length - 1];
    const failedNotice =
      last?.role === 'assistant' &&
      last.status === 'error' &&
      last.error_message
        ? last.error_message
        : null;
    setNotice(failedNotice ? { tone: 'error', text: failedNotice } : null);
    if (
      activeThread &&
      last?.role === 'assistant' &&
      last.status === 'streaming'
    ) {
      setStreaming(true);
      void runStream(
        `/agent/threads/${activeThread.id}/stream`,
        undefined,
        last.id,
      );
    }
  }, [threads, activeThread, initialMessages]);

  useEffect(
    () => () => {
      streamAbortRef.current?.abort();
    },
    [],
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, streaming]);

  const orderedModels = useMemo(() => {
    const preferred = currentThread?.model_id ?? 0;
    if (!preferred) return models;
    const index = models.findIndex((model) => model.id === preferred);
    if (index <= 0) return models;
    return [
      models[index],
      ...models.slice(0, index),
      ...models.slice(index + 1),
    ];
  }, [models, currentThread?.model_id]);

  useEffect(() => {
    if (orderedModels[0]) setSelectedModelId(orderedModels[0].id);
  }, [currentThread?.id, orderedModels]);

  const chatModels = useMemo(
    () =>
      orderedModels.map((model) => ({
        id: String(model.id),
        name: model.name,
        description: model.provider_name,
        Logo: function ChatModelLogo() {
          return (
            <ModelLogo
              modelId={model.model_id}
              providerType={model.provider_type}
              className="size-4"
            />
          );
        },
      })),
    [orderedModels],
  );

  function changeThinkingMode(mode: ThinkingMode) {
    setThinkingMode(mode);
    try {
      window.localStorage.setItem(THINKING_STORAGE_KEY, mode);
    } catch {
      // Storage can be unavailable in private browsing.
    }
  }

  function startNewChat() {
    if (streaming) return;
    setCurrentThread(null);
    setMessages([]);
    setArtifact(null);
    setNotice(null);
    window.history.replaceState({}, '', '/agent');
  }

  async function deleteThread(thread: ThreadRow) {
    if (streaming) return;
    if (!window.confirm(`Delete "${thread.title}"?`)) return;
    try {
      await postJSON(`/agent/threads/${thread.id}/delete`, {});
      setThreadList((current) =>
        current.filter((item) => item.id !== thread.id),
      );
      if (currentThread?.id === thread.id) {
        setCurrentThread(null);
        setMessages([]);
        setArtifact(null);
        window.history.replaceState({}, '', '/agent');
      }
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Could not delete chat.',
      });
    }
  }

  async function runStream(
    url: string,
    body: unknown,
    assistantId: number,
    userTempId?: number,
  ) {
    streamAbortRef.current?.abort();
    const controller = new AbortController();
    streamAbortRef.current = controller;
    const active = () =>
      !controller.signal.aborted && streamAbortRef.current === controller;
    const isGet = body === undefined;
    let started = false;
    let failed = false;
    let finished = false;
    let currentAssistantId = assistantId;

    const normalizeMessage = (message: MessageRow): MessageRow => ({
      ...message,
      artifacts: message.artifacts ?? [],
    });

    const replaceAssistant = (message: MessageRow) => {
      const previousId = currentAssistantId;
      const next = normalizeMessage(message);
      setMessages((current) =>
        current.map((item) => (item.id === previousId ? next : item)),
      );
      currentAssistantId = next.id;
    };

    const applySavedUser = (savedUser: MessageRow) => {
      const savedUserRow = normalizeMessage(savedUser);
      const targetId = userTempId ?? savedUser.id;
      setMessages((current) =>
        current.map((item) => (item.id === targetId ? savedUserRow : item)),
      );
    };

    const applySavedThread = (savedThread: ThreadRow) => {
      setCurrentThread(savedThread);
      setThreadList((current) => [
        savedThread,
        ...current.filter((item) => item.id !== savedThread.id),
      ]);
      window.history.replaceState({}, '', `/agent?thread=${savedThread.id}`);
    };

    try {
      const response = await fetch(url, {
        method: isGet ? 'GET' : 'POST',
        credentials: 'same-origin',
        headers: {
          Accept: 'text/event-stream',
          ...(isGet ? {} : { 'Content-Type': 'application/json' }),
        },
        body: isGet ? undefined : JSON.stringify(body),
        signal: controller.signal,
      });

      if (!active()) return;
      if (response.status === 204) {
        router.reload();
        return;
      }
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(data.error ?? 'Request failed.');
      }
      if (!response.body) {
        throw new Error('The response stream is unavailable.');
      }
      started = true;

      await readEventStream(response.body, (event, data) => {
        if (!active() || finished) return;
        if (event === 'start' || event === 'snapshot') {
          try {
            const payload = JSON.parse(data) as {
              thread?: ThreadRow;
              message?: MessageRow;
              user_message?: MessageRow;
            };
            if (payload.user_message) applySavedUser(payload.user_message);
            if (payload.thread) applySavedThread(payload.thread);
            if (payload.message) replaceAssistant(payload.message);
          } catch {
            // Ignore a malformed start event and keep the stream alive.
          }
          return;
        }
        if (event === 'token') {
          try {
            const payload = JSON.parse(data) as { text?: string };
            if (payload.text) {
              const targetId = currentAssistantId;
              setMessages((current) =>
                current.map((item) =>
                  item.id === targetId
                    ? { ...item, content: item.content + payload.text }
                    : item,
                ),
              );
            }
          } catch {
            // Ignore a malformed token event and keep the stream alive.
          }
          return;
        }
        if (event === 'thinking') {
          try {
            const payload = JSON.parse(data) as { text?: string };
            if (payload.text) {
              const targetId = currentAssistantId;
              setMessages((current) =>
                current.map((item) =>
                  item.id === targetId
                    ? {
                        ...item,
                        thinking: (item.thinking ?? '') + payload.text,
                      }
                    : item,
                ),
              );
            }
          } catch {
            // Ignore a malformed thinking event and keep the stream alive.
          }
          return;
        }
        if (event === 'error') {
          failed = true;
          let text = 'The model request failed.';
          let payload: {
            message?: string;
            thread?: ThreadRow;
            user_message?: MessageRow;
            assistant?: MessageRow;
          } = {};
          try {
            payload = JSON.parse(data);
            if (payload.message) text = payload.message;
          } catch {
            // Use the fallback message.
          }
          setNotice({ tone: 'error', text });
          if (payload.user_message) applySavedUser(payload.user_message);
          if (payload.thread) applySavedThread(payload.thread);
          if (payload.assistant) {
            replaceAssistant(payload.assistant);
          } else {
            const targetId = currentAssistantId;
            setMessages((current) =>
              current.filter((item) => item.id !== targetId),
            );
          }
          return;
        }
        if (event === 'done') {
          finished = true;
          try {
            const payload = JSON.parse(data) as {
              thread?: ThreadRow;
              message?: MessageRow;
              user_message?: MessageRow;
            };
            if (payload.user_message) applySavedUser(payload.user_message);
            if (payload.message) {
              const finalMessage = normalizeMessage(payload.message);
              replaceAssistant(finalMessage);
              if (finalMessage.artifacts.length > 0) {
                setArtifact(
                  finalMessage.artifacts[finalMessage.artifacts.length - 1],
                );
              }
            }
            if (payload.thread) applySavedThread(payload.thread);
          } catch {
            setNotice({
              tone: 'error',
              text: 'Could not read the final response.',
            });
          }
        }
      });

      if (!active()) return;
      if (!started) throw new Error('Request failed.');
      if (!finished && !failed) {
        throw new Error('The model response ended unexpectedly.');
      }
    } catch (error) {
      if (!active()) return;
      setNotice({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Request failed.',
      });
      const targetId = currentAssistantId;
      setMessages((current) =>
        current.filter((item) => {
          if (!started && item.id === userTempId) return false;
          if (item.id === targetId) {
            return item.content !== '' || (item.thinking ?? '') !== '';
          }
          return true;
        }),
      );
    } finally {
      if (streamAbortRef.current === controller) {
        streamAbortRef.current = null;
        setStreaming(false);
      }
    }
  }

  async function sendMessage(message: string, details: { model: string }) {
    if (streaming) return;
    const modelId = Number(details.model) || 0;
    if (modelId === 0) return;
    const modelOption = models.find((model) => model.id === modelId);
    const stamp = Date.now();
    const userId = -stamp;
    const assistantId = -stamp - 1;
    const now = new Date().toISOString();

    setMessages((current) => [
      ...current,
      {
        id: userId,
        role: 'user',
        content: message,
        model_name: '',
        created_at: now,
        artifacts: [],
      },
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        model_name: modelOption?.model_id ?? '',
        created_at: now,
        artifacts: [],
      },
    ]);
    setNotice(null);
    setStreaming(true);

    await runStream(
      '/agent/messages',
      {
        thread_id: currentThread?.id ?? 0,
        model_id: modelId,
        content: message,
        thinking: thinkingMode,
      },
      assistantId,
      userId,
    );
  }

  async function regenerate(message: MessageRow) {
    if (streaming || !currentThread) return;
    const index = messages.findIndex((item) => item.id === message.id);
    if (index < 0) return;
    const retained = messages.slice(0, index);
    const stamp = Date.now();
    const assistantId = -stamp;
    const now = new Date().toISOString();

    setMessages([
      ...retained,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        model_name: message.model_name,
        created_at: now,
        artifacts: [],
      },
    ]);
    setArtifact(latestArtifact(retained));
    setNotice(null);
    setStreaming(true);

    await runStream(
      `/agent/threads/${currentThread.id}/regenerate`,
      { model_id: selectedModelId, thinking: thinkingMode },
      assistantId,
    );
  }

  async function saveEdit(message: MessageRow) {
    if (streaming || !currentThread || message.id <= 0) return;
    const content = editValue.trim();
    if (!content) return;
    const index = messages.findIndex((item) => item.id === message.id);
    if (index < 0) return;

    const retained = messages
      .slice(0, index + 1)
      .map((item) => (item.id === message.id ? { ...item, content } : item));
    const stamp = Date.now();
    const assistantId = -stamp;
    const now = new Date().toISOString();

    setEditingId(null);
    setEditValue('');
    setMessages([
      ...retained,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        model_name: message.model_name,
        created_at: now,
        artifacts: [],
      },
    ]);
    setArtifact(latestArtifact(messages.slice(0, index)));
    setNotice(null);
    setStreaming(true);

    await runStream(
      `/agent/messages/${message.id}/edit`,
      { content, model_id: selectedModelId, thinking: thinkingMode },
      assistantId,
    );
  }

  async function copyMessage(message: MessageRow) {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopiedId(message.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === message.id ? null : current));
      }, 1500);
    } catch {
      // Clipboard access can be blocked by the browser.
    }
  }

  const hasConversation = messages.length > 0;
  const hasThreads = threadList.length > 0;

  const composer = (
    <ChatComposer
      key={currentThread?.id ?? 'new'}
      models={chatModels}
      folders={AGENT_FOLDERS}
      apps={AGENT_APPS}
      connectedApps={AGENT_CONNECTED_APPS}
      dictation={AGENT_DICTATION}
      placeholder={
        streaming ? 'Waiting for the response...' : 'Start by typing...'
      }
      thinking={thinkingMode}
      onThinkingChange={changeThinkingMode}
      onModelChange={(model) => setSelectedModelId(Number(model.id) || 0)}
      onSend={(message, details) => void sendMessage(message, details)}
    />
  );

  return (
    <AppLayout>
      <Head title="AI Agent" />
      <header>
        <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
          Workspace
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
          AI Agent
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Start a conversation with your AI agent.
        </p>
      </header>

      {notice && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1">{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss message"
            className="grid size-5 shrink-0 place-items-center rounded text-current/70 outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {models.length === 0 ? (
        <section className="mt-8 flex min-h-[60vh] items-center justify-center rounded-xl border border-dashed border-border px-4 py-16">
          <div className="max-w-sm text-center">
            <span className="mx-auto grid size-10 place-items-center rounded-full bg-muted text-muted-foreground ring-1 ring-border">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-sm font-semibold text-foreground">
              No AI models are available yet
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              An administrator needs to connect a provider and enable at least
              one model before you can chat.
            </p>
          </div>
        </section>
      ) : (
        <div
          className={cn(
            'mt-8 flex items-start gap-4',
            hasThreads && 'min-h-[60vh]',
          )}
        >
          {hasThreads && (
            <aside className="hidden w-60 shrink-0 flex-col rounded-xl border border-border bg-muted/20 md:flex">
              <div className="flex items-center justify-between gap-2 px-3 py-3">
                <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                  Chats
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={startNewChat}
                  disabled={streaming}
                  className="inline-flex items-center gap-1 disabled:opacity-50"
                >
                  <Plus className="size-3" aria-hidden="true" />
                  New
                </Button>
              </div>
              <div className="max-h-[60vh] space-y-0.5 overflow-y-auto px-2 pb-3">
                {threadList.map((thread) => {
                  const active = currentThread?.id === thread.id;
                  return (
                    <div
                      key={thread.id}
                      className={cn(
                        'group flex items-center gap-1 rounded-md pr-1 transition-colors',
                        active
                          ? 'bg-accent text-accent-foreground'
                          : 'hover:bg-accent/60',
                      )}
                    >
                      <Link
                        href={`/agent?thread=${thread.id}`}
                        className="flex min-w-0 flex-1 items-center gap-2 px-2 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <MessageSquare
                          className="size-3.5 shrink-0 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <span className="truncate">{thread.title}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => void deleteThread(thread)}
                        disabled={streaming}
                        aria-label={`Delete ${thread.title}`}
                        title="Delete chat"
                        className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground opacity-0 outline-none hover:bg-background hover:text-red-600 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-40"
                      >
                        <Trash2 className="size-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>
          )}

          <div className="min-w-0 flex-1">
            {hasThreads && !hasConversation && (
              <div className="mb-3 flex items-center gap-2 md:hidden">
                <select
                  aria-label="Choose chat"
                  value={currentThread?.id ?? 0}
                  disabled={streaming}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (value === 0) {
                      startNewChat();
                    } else {
                      router.visit(`/agent?thread=${value}`);
                    }
                  }}
                  className="h-8 min-w-0 flex-1 rounded-md bg-background px-2 text-sm text-foreground ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value={0}>New chat</option>
                  {threadList.map((thread) => (
                    <option key={thread.id} value={thread.id}>
                      {thread.title}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  size="iconSm"
                  aria-label="New chat"
                  onClick={startNewChat}
                  disabled={streaming}
                >
                  <Plus className="size-4" aria-hidden="true" />
                </Button>
              </div>
            )}

            {!hasConversation ? (
              <section className="flex min-h-[60vh] items-center justify-center rounded-xl border border-dashed border-border px-4 py-16">
                <div className="w-full" style={interFont}>
                  {composer}
                </div>
              </section>
            ) : (
              <section className="flex overflow-hidden rounded-xl border border-border bg-background">
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="min-h-0 max-h-[60vh] flex-1 overflow-y-auto">
                    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
                      {messages.map((message, index) => {
                        const isUser = message.role === 'user';
                        const streamingNow =
                          streaming &&
                          !isUser &&
                          (message.id < 0 || message.status === 'streaming');
                        const pending = streamingNow && message.content === '';
                        const editing = editingId === message.id;
                        const isLast = index === messages.length - 1;
                        return (
                          <div key={message.id} className="space-y-1.5">
                            <div
                              className={cn(
                                'flex gap-3',
                                isUser ? 'justify-end' : 'justify-start',
                              )}
                            >
                              {!isUser && (
                                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-muted text-foreground ring-1 ring-border">
                                  <ModelLogo
                                    modelId={message.model_name}
                                    className="size-4"
                                  />
                                </span>
                              )}
                              {isUser && editing ? (
                                <div className="w-full max-w-[85%] rounded-xl bg-foreground p-2.5 text-background">
                                  <textarea
                                    aria-label="Edit message"
                                    value={editValue}
                                    onChange={(event) =>
                                      setEditValue(event.target.value)
                                    }
                                    rows={3}
                                    className="w-full resize-y rounded-lg border border-background/20 bg-transparent px-3 py-2 text-sm leading-6 text-background outline-none focus-visible:border-background/50"
                                  />
                                  <div className="mt-2 flex justify-end gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingId(null);
                                        setEditValue('');
                                      }}
                                      className="h-7 rounded-md px-2.5 text-xs font-medium text-background/70 outline-none hover:text-background focus-visible:ring-2 focus-visible:ring-background/50"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      disabled={
                                        streaming || editValue.trim() === ''
                                      }
                                      onClick={() => void saveEdit(message)}
                                      className="h-7 rounded-md bg-background px-2.5 text-xs font-medium text-foreground outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-background/50 disabled:opacity-40"
                                    >
                                      Save & regenerate
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div
                                  className={cn(
                                    'min-w-0 max-w-[85%] rounded-xl px-4 py-3 text-sm leading-6',
                                    isUser
                                      ? 'bg-foreground text-background'
                                      : 'bg-muted/50 text-foreground ring-1 ring-border',
                                  )}
                                >
                                  {isUser ? (
                                    <p className="whitespace-pre-wrap break-words">
                                      {message.content}
                                    </p>
                                  ) : (
                                    <>
                                      {message.thinking ? (
                                        <ThinkingBlock
                                          content={message.thinking}
                                          streaming={streamingNow}
                                          hasAnswer={message.content.length > 0}
                                        />
                                      ) : null}
                                      {pending && !message.thinking ? (
                                        <span className="inline-flex items-center gap-2 text-muted-foreground">
                                          <LoaderCircle
                                            className="size-4 animate-spin"
                                            aria-hidden="true"
                                          />
                                          Thinking...
                                        </span>
                                      ) : message.content ? (
                                        <MessageContent
                                          content={message.content}
                                        />
                                      ) : null}
                                    </>
                                  )}
                                </div>
                              )}
                            </div>

                            {!pending && message.id > 0 && !editing && (
                              <div
                                className={cn(
                                  'flex items-center gap-0.5 px-1',
                                  isUser ? 'justify-end' : 'justify-start',
                                )}
                              >
                                {isUser ? (
                                  <MessageAction
                                    label="Edit message"
                                    disabled={streaming}
                                    onClick={() => {
                                      setEditingId(message.id);
                                      setEditValue(message.content);
                                    }}
                                  >
                                    <Pencil
                                      className="size-3.5"
                                      aria-hidden="true"
                                    />
                                  </MessageAction>
                                ) : (
                                  <>
                                    <MessageAction
                                      label={
                                        copiedId === message.id
                                          ? 'Copied'
                                          : 'Copy message'
                                      }
                                      onClick={() => void copyMessage(message)}
                                    >
                                      {copiedId === message.id ? (
                                        <Check
                                          className="size-3.5"
                                          aria-hidden="true"
                                        />
                                      ) : (
                                        <Copy
                                          className="size-3.5"
                                          aria-hidden="true"
                                        />
                                      )}
                                    </MessageAction>
                                    {isLast && currentThread && (
                                      <MessageAction
                                        label="Regenerate reply"
                                        disabled={streaming}
                                        onClick={() => void regenerate(message)}
                                      >
                                        <RotateCcw
                                          className="size-3.5"
                                          aria-hidden="true"
                                        />
                                      </MessageAction>
                                    )}
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        );
                      })}
                      <div ref={bottomRef} />
                    </div>
                  </div>
                  <div className="shrink-0 px-4 pb-4">
                    <div className="mx-auto max-w-3xl" style={interFont}>
                      {composer}
                    </div>
                  </div>
                </div>

                {artifact && (
                  <ArtifactPanel
                    artifact={artifact}
                    onClose={() => setArtifact(null)}
                  />
                )}
              </section>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}

function MessageAction({
  label,
  onClick,
  disabled = false,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className="grid size-7 place-items-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
    </button>
  );
}

function ThinkingBlock({
  content,
  streaming,
  hasAnswer,
}: {
  content: string;
  streaming: boolean;
  hasAnswer: boolean;
}) {
  const [open, setOpen] = useState(streaming && !hasAnswer);

  useEffect(() => {
    if (streaming && hasAnswer) setOpen(false);
  }, [streaming, hasAnswer]);

  const active = streaming && !hasAnswer;

  return (
    <div className={cn(hasAnswer && 'mb-2 border-b border-border/70 pb-2')}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-1.5 rounded-md py-0.5 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {active ? (
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Brain className="size-3.5" aria-hidden="true" />
        )}
        {active ? 'Thinking…' : 'Thought process'}
        <ChevronDown
          className={cn('size-3.5 transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div className="mt-2 max-h-64 overflow-y-auto border-l-2 border-border pl-3 text-xs leading-5 break-words whitespace-pre-wrap text-muted-foreground">
          {content}
        </div>
      )}
    </div>
  );
}

function MessageContent({ content }: { content: string }) {
  const blocks = content
    .split(/(```[\s\S]*?```)/g)
    .filter((block) => block.length > 0);

  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        const match = block.match(/^```([^\n]*)\n?([\s\S]*?)```$/);
        if (match) {
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-lg bg-background p-3 font-mono text-xs leading-5 text-foreground ring-1 ring-border"
            >
              <code>{match[2].replace(/\n$/, '')}</code>
            </pre>
          );
        }
        const text = block.trim();
        if (!text) return null;
        return (
          <p key={index} className="whitespace-pre-wrap break-words">
            {text}
          </p>
        );
      })}
    </div>
  );
}

function ArtifactPanel({
  artifact,
  onClose,
}: {
  artifact: ArtifactRow;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'preview' | 'code'>('preview');

  useEffect(() => {
    setTab('preview');
  }, [artifact.id, artifact.kind]);

  const isHTML = artifact.kind === 'html';

  return (
    <aside
      aria-label={`Artifact: ${artifact.title}`}
      className="fixed inset-x-3 top-16 bottom-3 z-50 flex flex-col overflow-hidden rounded-xl border border-border bg-background shadow-xl lg:static lg:inset-auto lg:z-auto lg:w-[420px] lg:shrink-0 lg:rounded-none lg:border-0 lg:border-l lg:shadow-none"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
            {isHTML ? 'HTML artifact' : 'Word document'}
          </p>
          <h2 className="truncate text-sm font-semibold text-foreground">
            {artifact.title}
          </h2>
        </div>
        <a
          href={`/agent/artifacts/${artifact.id}/download`}
          className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-foreground ring-1 ring-border outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Download className="size-3.5" aria-hidden="true" />
          Download
        </a>
        <Button
          type="button"
          variant="ghost"
          size="iconSm"
          onClick={onClose}
          aria-label="Close artifact panel"
          title="Close preview"
          className="text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <X className="size-4" aria-hidden="true" />
        </Button>
      </div>

      {isHTML && (
        <div
          role="tablist"
          aria-label="Artifact view"
          className="flex gap-1 border-b border-border px-3 py-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'preview'}
            onClick={() => setTab('preview')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
              tab === 'preview'
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Eye className="size-3.5" aria-hidden="true" />
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'code'}
            onClick={() => setTab('code')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring',
              tab === 'code'
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Code2 className="size-3.5" aria-hidden="true" />
            Code
          </button>
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-hidden bg-muted/20">
        {isHTML ? (
          tab === 'preview' ? (
            <iframe
              title={artifact.title}
              sandbox="allow-scripts allow-forms allow-modals"
              srcDoc={artifact.content}
              className="h-full w-full border-0 bg-white"
            />
          ) : (
            <pre className="h-full overflow-auto p-4 font-mono text-xs leading-5 whitespace-pre-wrap text-foreground">
              {artifact.content}
            </pre>
          )
        ) : (
          <div className="h-full overflow-auto p-5">
            <div className="rounded-lg border border-border bg-background p-5 shadow-sm">
              <DocxPreview content={artifact.content} />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

function DocxPreview({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  return (
    <div className="space-y-2 text-sm leading-6 text-foreground">
      {lines.map((raw, index) => {
        const line = raw.trim();
        if (!line) return <div key={index} className="h-2" />;
        const heading = line.match(/^(#{1,3})\s+(.+)$/);
        if (heading) {
          const level = heading[1].length;
          return (
            <p
              key={index}
              className={cn(
                'font-semibold tracking-tight',
                level === 1 ? 'text-xl' : level === 2 ? 'text-lg' : 'text-base',
              )}
            >
              {heading[2]}
            </p>
          );
        }
        const bullet = line.match(/^[-*]\s+(.+)$/);
        if (bullet) {
          return (
            <p key={index} className="pl-4">
              • {bullet[1]}
            </p>
          );
        }
        return (
          <p key={index} className="whitespace-pre-wrap">
            {line}
          </p>
        );
      })}
    </div>
  );
}
