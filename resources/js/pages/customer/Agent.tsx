import { Head, Link, router } from '@inertiajs/react';
import 'highlight.js/styles/github-dark.css';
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
  Paperclip,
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
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react';

import { ModelLogo } from '../../components/model-logo';
import { Button } from '../../components/ui/button';
import {
  ChatComposer,
  type ThinkingMode,
} from '../../components/ui/chat-composer';
import AppLayout from '../../layouts/AppLayout';
import { renderMarkdown } from '../../lib/agent-markdown';
import { cn, postJSON } from '../../lib/utils';
import {
  AGENT_APPS,
  AGENT_CONNECTED_APPS,
  AGENT_DICTATION,
} from './agent-products';
import './agent-markdown.css';

type ThreadRow = {
  id: number;
  public_id?: string;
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

type AttachmentRow = {
  name: string;
  size: number;
};

type PendingAttachment = AttachmentRow & {
  content: string;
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
  attachments?: AttachmentRow[];
};

type AgentProps = {
  threads?: ThreadRow[];
  hasMoreThreads?: boolean;
  activeThread?: ThreadRow | null;
  messages?: MessageRow[];
  hasMoreMessages?: boolean;
  models?: ModelOption[];
  defaultModelId?: number;
};

type Notice = { tone: 'error' | 'success'; text: string };

// toolLabel is the progress line shown while the agent runs one site tool.
function toolLabel(name: string): string {
  switch (name) {
    case 'write_file':
      return 'Writing site files…';
    case 'read_file':
      return 'Reading site files…';
    case 'list_files':
      return 'Checking site files…';
    case 'publish_site':
      return 'Publishing the site…';
    default:
      return 'Working on the site…';
  }
}

const EMPTY_THREADS: ThreadRow[] = [];
const EMPTY_MESSAGES: MessageRow[] = [];
const EMPTY_MODELS: ModelOption[] = [];

const THINKING_STORAGE_KEY = 'stealth.agent.thinking';
const STREAM_RECONNECT_ATTEMPTS = 6;
const MAX_ATTACHMENTS = 10;
const MAX_ATTACHMENT_BYTES = 1 << 20;
const MAX_ATTACHMENT_TOTAL_BYTES = 4 << 20;

function isTextFile(bytes: Uint8Array): boolean {
  const sample = bytes;
  if (sample.includes(0)) return false;
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(sample);
    return true;
  } catch {
    return false;
  }
}

function previewCSP(html: string): string {
  const meta =
    `<meta http-equiv="Content-Security-Policy" content="` +
    `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; ` +
    `img-src data: blob:; font-src data:; media-src data: blob:; ` +
    `connect-src 'none'; form-action 'none'; base-uri 'none'; frame-src 'none'; object-src 'none'">`;
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (match) => match + meta);
  }
  if (/<html[^>]*>/i.test(html)) {
    return html.replace(
      /<html[^>]*>/i,
      (match) => `${match}<head>${meta}</head>`,
    );
  }
  return meta + html;
}

function waitForReconnect(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    let timer = 0;
    const finish = () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('online', finish);
      signal.removeEventListener('abort', finish);
      resolve();
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') finish();
    };
    timer = window.setTimeout(finish, ms);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('online', finish);
    signal.addEventListener('abort', finish, { once: true });
  });
}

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

function threadHref(thread: ThreadRow): string {
  return thread.public_id
    ? `/agent/chat/${thread.public_id}`
    : `/agent?thread=${thread.id}`;
}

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
  hasMoreThreads = false,
  activeThread = null,
  messages: initialMessages = EMPTY_MESSAGES,
  hasMoreMessages = false,
  models = EMPTY_MODELS,
}: AgentProps) {
  const [threadList, setThreadList] = useState<ThreadRow[]>(threads);
  const [moreThreads, setMoreThreads] = useState(hasMoreThreads);
  const [threadsPage, setThreadsPage] = useState(1);
  const [loadingMoreThreads, setLoadingMoreThreads] = useState(false);
  const [currentThread, setCurrentThread] = useState<ThreadRow | null>(
    activeThread,
  );
  const [messages, setMessages] = useState<MessageRow[]>(initialMessages);
  const [moreMessages, setMoreMessages] = useState(hasMoreMessages);
  const [loadingMoreMessages, setLoadingMoreMessages] = useState(false);
  const [artifact, setArtifact] = useState<ArtifactRow | null>(() =>
    latestArtifact(initialMessages),
  );
  const [notice, setNotice] = useState<Notice | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [reconnecting, setReconnecting] = useState(false);
  const [toolStatus, setToolStatus] = useState<string | null>(null);
  const [selectedModelId, setSelectedModelId] = useState<number>(
    () => models[0]?.id ?? 0,
  );
  const [thinkingMode, setThinkingMode] =
    useState<ThinkingMode>(initialThinkingMode);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [pendingAttachments, setPendingAttachments] = useState<
    PendingAttachment[]
  >([]);
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const folderInputRef = useRef<HTMLInputElement>(null);
  const streamAbortRef = useRef<AbortController | null>(null);
  const activeThreadIdRef = useRef<number | null>(activeThread?.id ?? null);
  const stoppingRef = useRef(false);
  const skipAutoScrollRef = useRef(false);

  useEffect(() => {
    streamAbortRef.current?.abort();
    streamAbortRef.current = null;
    stoppingRef.current = false;
    setStreaming(false);
    setReconnecting(false);
    setMoreThreads(hasMoreThreads);
    setThreadsPage(1);
    setMoreMessages(hasMoreMessages);
    activeThreadIdRef.current = activeThread?.id ?? null;
    setThreadList(threads);
    setCurrentThread(activeThread);
    setMessages(initialMessages);
    setArtifact(latestArtifact(initialMessages));
    setPendingAttachments([]);
    setSelectedFolder(null);
    if (activeThread) {
      window.history.replaceState({}, '', threadHref(activeThread));
    }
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
    if (skipAutoScrollRef.current) {
      skipAutoScrollRef.current = false;
      return;
    }
    bottomRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, streaming]);

  useEffect(() => {
    if (pendingAttachments.length === 0) setSelectedFolder(null);
  }, [pendingAttachments.length]);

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
    activeThreadIdRef.current = null;
    setCurrentThread(null);
    setMessages([]);
    setMoreMessages(false);
    setArtifact(null);
    setNotice(null);
    setPendingAttachments([]);
    setSelectedFolder(null);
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
        activeThreadIdRef.current = null;
        setCurrentThread(null);
        setMessages([]);
        setMoreMessages(false);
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

  async function loadMoreMessages() {
    if (!currentThread || loadingMoreMessages || messages.length === 0) return;
    const before = messages[0].id;
    if (before <= 0) return;
    setLoadingMoreMessages(true);
    try {
      const response = await fetch(
        `/agent/threads/${currentThread.id}/messages?before=${before}`,
        {
          credentials: 'same-origin',
          headers: { Accept: 'application/json' },
        },
      );
      if (!response.ok) throw new Error('Could not load earlier messages.');
      const data = (await response.json()) as {
        messages?: MessageRow[];
        has_more?: boolean;
      };
      const older = (data.messages ?? []).map((message) => ({
        ...message,
        artifacts: message.artifacts ?? [],
        attachments: message.attachments ?? [],
      }));
      const scroll = scrollRef.current;
      const oldHeight = scroll?.scrollHeight ?? 0;
      skipAutoScrollRef.current = true;
      setMessages((current) => {
        const existing = new Set(current.map((item) => item.id));
        return [...older.filter((item) => !existing.has(item.id)), ...current];
      });
      setMoreMessages(Boolean(data.has_more));
      window.requestAnimationFrame(() => {
        if (scroll) scroll.scrollTop += scroll.scrollHeight - oldHeight;
      });
    } catch (error) {
      setNotice({
        tone: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'Could not load earlier messages.',
      });
    } finally {
      setLoadingMoreMessages(false);
    }
  }

  async function loadMoreThreads() {
    if (loadingMoreThreads || !moreThreads) return;
    setLoadingMoreThreads(true);
    try {
      const response = await fetch(`/agent/threads?page=${threadsPage + 1}`, {
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Could not load more chats.');
      const data = (await response.json()) as {
        threads?: ThreadRow[];
        has_more?: boolean;
      };
      setThreadList((current) => {
        const existing = new Set(current.map((item) => item.id));
        return [
          ...current,
          ...(data.threads ?? []).filter((item) => !existing.has(item.id)),
        ];
      });
      setThreadsPage((page) => page + 1);
      setMoreThreads(Boolean(data.has_more));
    } catch (error) {
      setNotice({
        tone: 'error',
        text: error instanceof Error ? error.message : 'Could not load chats.',
      });
    } finally {
      setLoadingMoreThreads(false);
    }
  }

  async function stopGeneration() {
    const threadId = activeThreadIdRef.current;
    if (threadId === null) {
      setNotice({
        tone: 'error',
        text: 'The chat is still starting. Try again in a moment.',
      });
      return;
    }
    if (stoppingRef.current) return;
    stoppingRef.current = true;
    window.setTimeout(() => {
      stoppingRef.current = false;
    }, 3000);
    try {
      await postJSON(`/agent/threads/${threadId}/stop`, {});
    } catch (error) {
      stoppingRef.current = false;
      setNotice({
        tone: 'error',
        text:
          error instanceof Error ? error.message : 'Could not stop the reply.',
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
    const isPost = body !== undefined;
    let started = false;
    let failed = false;
    let finished = false;
    let reloaded = false;
    let useInitial = true;
    let reconnectAttempt = 0;
    let currentAssistantId = assistantId;
    let pendingToken = '';
    let pendingThinking = '';
    let frame: number | null = null;

    const normalizeMessage = (message: MessageRow): MessageRow => ({
      ...message,
      artifacts: message.artifacts ?? [],
      attachments: message.attachments ?? [],
    });

    const clearPending = () => {
      pendingToken = '';
      pendingThinking = '';
      setToolStatus(null);
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    };

    const flushPending = () => {
      if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
      const token = pendingToken;
      const thinking = pendingThinking;
      pendingToken = '';
      pendingThinking = '';
      if (!token && !thinking) return;
      const targetId = currentAssistantId;
      setMessages((current) =>
        current.map((item) =>
          item.id === targetId
            ? {
                ...item,
                content: item.content + token,
                thinking: (item.thinking ?? '') + thinking,
              }
            : item,
        ),
      );
    };

    const queueDelta = (kind: 'token' | 'thinking', text: string) => {
      if (!text) return;
      if (kind === 'token') pendingToken += text;
      else pendingThinking += text;
      if (frame === null) {
        frame = window.requestAnimationFrame(flushPending);
      }
    };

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
      activeThreadIdRef.current = savedThread.id;
      setCurrentThread(savedThread);
      setThreadList((current) => [
        savedThread,
        ...current.filter((item) => item.id !== savedThread.id),
      ]);
      window.history.replaceState({}, '', threadHref(savedThread));
    };

    const handleEvent = (event: string, data: string) => {
      if (!active() || finished || failed) return;
      if (event === 'start' || event === 'snapshot') {
        clearPending();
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
      if (event === 'tool') {
        try {
          const payload = JSON.parse(data) as {
            name?: string;
            status?: string;
          };
          setToolStatus(
            payload.status === 'running' ? toolLabel(payload.name ?? '') : null,
          );
        } catch {
          // Ignore a malformed tool event and keep the stream alive.
        }
        return;
      }
      if (event === 'token' || event === 'thinking') {
        try {
          const payload = JSON.parse(data) as { text?: string };
          if (payload.text) queueDelta(event, payload.text);
        } catch {
          // Ignore a malformed delta event and keep the stream alive.
        }
        return;
      }
      if (event === 'error') {
        failed = true;
        clearPending();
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
        clearPending();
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
    };

    try {
      while (active() && !finished && !failed && !reloaded) {
        try {
          if (!useInitial && activeThreadIdRef.current === null) {
            throw new Error('The model response ended unexpectedly.');
          }
          const requestURL = useInitial
            ? url
            : `/agent/threads/${activeThreadIdRef.current}/stream`;
          const requestBody = useInitial ? body : undefined;
          const isGet = requestBody === undefined;
          const response = await fetch(requestURL, {
            method: isGet ? 'GET' : 'POST',
            credentials: 'same-origin',
            headers: {
              Accept: 'text/event-stream',
              ...(isGet ? {} : { 'Content-Type': 'application/json' }),
            },
            body: isGet ? undefined : JSON.stringify(requestBody),
            signal: controller.signal,
          });

          if (!active()) return;
          if (response.status === 204) {
            reloaded = true;
            router.reload();
            break;
          }
          if (!response.ok) {
            const data = (await response.json().catch(() => ({}))) as {
              error?: string;
            };
            const failure = new Error(
              data.error ?? 'Request failed.',
            ) as Error & { status?: number };
            failure.status = response.status;
            throw failure;
          }
          if (!response.body) {
            throw new Error('The response stream is unavailable.');
          }
          started = true;
          setReconnecting(false);
          await readEventStream(response.body, handleEvent);
          if (!active()) return;
          if (!finished && !failed) {
            throw new Error('The model response ended unexpectedly.');
          }
        } catch (error) {
          if (!active()) return;
          if (error instanceof DOMException && error.name === 'AbortError') {
            return;
          }
          flushPending();
          const status = (error as Error & { status?: number }).status;
          const threadId = activeThreadIdRef.current;
          const retryable =
            useInitial && isPost
              ? status === undefined
              : status === undefined || status === 429 || status >= 500;
          if (
            threadId === null ||
            !retryable ||
            reconnectAttempt >= STREAM_RECONNECT_ATTEMPTS
          ) {
            throw error;
          }
          useInitial = false;
          reconnectAttempt += 1;
          setReconnecting(true);
          await waitForReconnect(
            Math.min(1000 * 2 ** (reconnectAttempt - 1), 8000),
            controller.signal,
          );
          if (!active()) return;
        }
      }

      if (!active() || reloaded) return;
      if (!finished && !failed) {
        throw new Error('The model response ended unexpectedly.');
      }
    } catch (error) {
      if (!active()) return;
      flushPending();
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
      clearPending();
      if (streamAbortRef.current === controller) {
        streamAbortRef.current = null;
        stoppingRef.current = false;
        setStreaming(false);
        setReconnecting(false);
      }
    }
  }

  async function addFiles(files: File[], fromFolder: boolean) {
    if (files.length === 0) return;
    if (fromFolder) {
      files.sort((a, b) =>
        (a.webkitRelativePath || a.name).localeCompare(
          b.webkitRelativePath || b.name,
        ),
      );
    }
    const folderName =
      fromFolder && files[0]
        ? (files[0].webkitRelativePath || '').split('/')[0] || 'Folder'
        : null;
    let count = pendingAttachments.length;
    let total = pendingAttachments.reduce((sum, item) => sum + item.size, 0);
    const accepted: PendingAttachment[] = [];
    let skipped = 0;
    for (const file of files) {
      const name = fromFolder
        ? file.webkitRelativePath || file.name
        : file.name;
      if (
        count >= MAX_ATTACHMENTS ||
        file.size > MAX_ATTACHMENT_BYTES ||
        total + file.size > MAX_ATTACHMENT_TOTAL_BYTES
      ) {
        skipped += 1;
        continue;
      }
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        if (!isTextFile(bytes)) {
          skipped += 1;
          continue;
        }
        accepted.push({ name, size: bytes.byteLength, content: '' });
        accepted[accepted.length - 1].content = new TextDecoder().decode(bytes);
        count += 1;
        total += bytes.byteLength;
      } catch {
        skipped += 1;
      }
    }
    if (accepted.length > 0) {
      setPendingAttachments((current) => [...current, ...accepted]);
      if (folderName) setSelectedFolder(folderName);
      setNotice(null);
    }
    if (skipped > 0) {
      setNotice({
        tone: 'error',
        text: `Skipped ${skipped} unsupported or oversized file(s). You can attach up to ${MAX_ATTACHMENTS} text files, 1 MB each and 4 MB total.`,
      });
    }
  }

  function handleFileInput(
    input: HTMLInputElement | null,
    fromFolder: boolean,
  ) {
    if (!input) return;
    const files = Array.from(input.files ?? []);
    input.value = '';
    void addFiles(files, fromFolder);
  }

  function pickFiles() {
    const input = fileInputRef.current;
    if (!input) return;
    input.value = '';
    input.click();
  }

  function pickFolder() {
    const input = folderInputRef.current;
    if (!input) return;
    input.value = '';
    input.setAttribute('webkitdirectory', '');
    input.setAttribute('directory', '');
    input.click();
  }

  function removeAttachment(index: number) {
    setPendingAttachments((current) =>
      current.filter((_, itemIndex) => itemIndex !== index),
    );
  }

  async function sendMessage(message: string, details: { model: string }) {
    if (streaming) return;
    const modelId = Number(details.model) || 0;
    if (modelId === 0) return;
    const modelOption = models.find((model) => model.id === modelId);
    const outgoing = pendingAttachments;
    const stamp = Date.now();
    const userId = -stamp;
    const assistantId = -stamp - 1;
    const now = new Date().toISOString();
    const attachmentRows = outgoing.map(({ name, size }) => ({ name, size }));

    setMessages((current) => [
      ...current,
      {
        id: userId,
        role: 'user',
        content: message,
        model_name: '',
        created_at: now,
        artifacts: [],
        attachments: attachmentRows,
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
    setPendingAttachments([]);
    setSelectedFolder(null);
    setNotice(null);
    setStreaming(true);

    await runStream(
      '/agent/messages',
      {
        thread_id: currentThread?.id ?? 0,
        model_id: modelId,
        content: message,
        thinking: thinkingMode,
        attachments: outgoing.map(({ name, content }) => ({ name, content })),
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

  async function retryLast() {
    if (streaming || !currentThread || messages.length === 0) return;
    const last = messages[messages.length - 1];
    if (last.role === 'assistant' && last.id > 0) {
      await regenerate(last);
      return;
    }
    const retained =
      last.role === 'assistant' ? messages.slice(0, -1) : messages;
    const stamp = Date.now();
    const assistantId = -stamp;
    const now = new Date().toISOString();
    setMessages([
      ...retained,
      {
        id: assistantId,
        role: 'assistant',
        content: '',
        model_name: last.model_name,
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
  const lastMessage = messages[messages.length - 1];
  const canRetry =
    currentThread !== null &&
    !streaming &&
    lastMessage !== undefined &&
    (lastMessage.role === 'user' ||
      lastMessage.status === 'error' ||
      lastMessage.status === 'cancelled');

  const composer = (
    <>
      <ChatComposer
        key={currentThread?.id ?? 'new'}
        models={chatModels}
        folder={selectedFolder}
        attachments={pendingAttachments.map(({ name, size }) => ({
          name,
          size,
        }))}
        onRemoveAttachment={removeAttachment}
        apps={AGENT_APPS}
        connectedApps={AGENT_CONNECTED_APPS}
        dictation={AGENT_DICTATION}
        placeholder={
          streaming ? 'Waiting for the response...' : 'Start by typing...'
        }
        thinking={thinkingMode}
        onThinkingChange={changeThinkingMode}
        onAttach={(item) => {
          if (item === 'files') pickFiles();
          if (item === 'folder') pickFolder();
        }}
        onModelChange={(model) => setSelectedModelId(Number(model.id) || 0)}
        onSend={(message, details) => void sendMessage(message, details)}
        streaming={streaming}
        onStop={() => void stopGeneration()}
      />
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(event) => handleFileInput(event.currentTarget, false)}
      />
      <input
        ref={folderInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={(event) => handleFileInput(event.currentTarget, true)}
      />
    </>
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
          {canRetry && (
            <button
              type="button"
              onClick={() => void retryLast()}
              className="inline-flex h-7 shrink-0 items-center gap-1 rounded-md border border-current/20 px-2 text-xs font-medium outline-none hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RotateCcw className="size-3" aria-hidden="true" />
              Retry
            </button>
          )}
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

      {reconnecting && (
        <div
          role="status"
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs font-medium text-muted-foreground"
        >
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
          Reconnecting…
        </div>
      )}

      {toolStatus && (
        <div
          role="status"
          className="mt-4 inline-flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-3 py-2 text-xs font-medium text-muted-foreground"
        >
          <LoaderCircle className="size-3.5 animate-spin" aria-hidden="true" />
          {toolStatus}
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
                        href={threadHref(thread)}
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
                {moreThreads && (
                  <button
                    type="button"
                    onClick={() => void loadMoreThreads()}
                    disabled={loadingMoreThreads}
                    className="mt-1 w-full rounded-md px-2 py-2 text-xs font-medium text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                  >
                    {loadingMoreThreads ? 'Loading…' : 'Load more chats'}
                  </button>
                )}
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
                      const thread = threadList.find(
                        (item) => item.id === value,
                      );
                      if (thread) router.visit(threadHref(thread));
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
                  <div
                    ref={scrollRef}
                    className="min-h-0 max-h-[60vh] flex-1 overflow-y-auto"
                  >
                    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
                      {moreMessages && currentThread && (
                        <div className="flex justify-center">
                          <button
                            type="button"
                            onClick={() => void loadMoreMessages()}
                            disabled={loadingMoreMessages}
                            className="rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                          >
                            {loadingMoreMessages
                              ? 'Loading…'
                              : 'Load earlier messages'}
                          </button>
                        </div>
                      )}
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
                                    <>
                                      {message.content && (
                                        <p className="whitespace-pre-wrap break-words">
                                          {message.content}
                                        </p>
                                      )}
                                      {(message.attachments ?? []).length >
                                        0 && (
                                        <ul
                                          aria-label="Attached files"
                                          className={cn(
                                            'flex flex-wrap gap-1.5',
                                            message.content && 'mt-2',
                                          )}
                                        >
                                          {(message.attachments ?? []).map(
                                            (attachment, attachmentIndex) => (
                                              <li
                                                key={`${attachment.name}-${attachmentIndex}`}
                                                title={attachment.name}
                                                className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-background/15 px-2 py-1 text-xs text-background"
                                              >
                                                <Paperclip
                                                  className="size-3 shrink-0"
                                                  aria-hidden="true"
                                                />
                                                <span className="truncate">
                                                  {attachment.name}
                                                </span>
                                              </li>
                                            ),
                                          )}
                                        </ul>
                                      )}
                                    </>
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
                                      ) : message.status === 'cancelled' ? (
                                        <span className="text-muted-foreground">
                                          Generation stopped.
                                        </span>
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
                                  <>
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
                                    {isLast && currentThread && (
                                      <MessageAction
                                        label="Retry response"
                                        disabled={streaming}
                                        onClick={() => void retryLast()}
                                      >
                                        <RotateCcw
                                          className="size-3.5"
                                          aria-hidden="true"
                                        />
                                      </MessageAction>
                                    )}
                                  </>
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
                                        label={
                                          message.status === 'error' ||
                                          message.status === 'cancelled'
                                            ? 'Retry response'
                                            : 'Regenerate reply'
                                        }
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

function MarkdownContent({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const html = useMemo(() => renderMarkdown(content), [content]);

  const handleClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    const button = (event.target as HTMLElement).closest(
      'button.md-copy-btn',
    ) as HTMLButtonElement | null;
    if (!button) return;
    const code = button.closest('.md-code')?.querySelector('pre code');
    if (!code) return;
    void navigator.clipboard
      .writeText(code.textContent ?? '')
      .then(() => {
        button.textContent = 'Copied';
        window.setTimeout(() => {
          button.textContent = 'Copy';
        }, 1500);
      })
      .catch(() => {
        // Clipboard access can be blocked by the browser.
      });
  };

  return (
    <div
      className={cn('agent-markdown', className)}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function MessageContent({ content }: { content: string }) {
  return <MarkdownContent content={content} />;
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
              sandbox="allow-scripts"
              referrerPolicy="no-referrer"
              srcDoc={previewCSP(artifact.content)}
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
  return (
    <div className="md-doc">
      <MarkdownContent content={content} />
    </div>
  );
}
