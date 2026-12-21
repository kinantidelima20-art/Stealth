import type { ComponentType } from 'react';

export type ApprovalMode = 'ask' | 'auto' | 'full';

export type ChatModel = {
  id: string;
  name: string;
  description?: string;
  Logo?: ComponentType;
};

export type ChatApp = {
  id: string;
  name: string;
  Logo: ComponentType;
};

export type ApprovalOption = {
  id: ApprovalMode;
  label: string;
  description: string;
  tone?: string;
};

export const APPROVAL_OPTIONS: ApprovalOption[] = [
  {
    id: 'ask',
    label: 'Request approval',
    description:
      'Always ask before editing outside files or using the internet',
  },
  {
    id: 'auto',
    label: 'Approve for me',
    description: 'Only ask for potentially unsafe actions',
  },
  {
    id: 'full',
    label: 'Full access',
    description:
      'Unrestricted access to the internet and all files on your computer',
    tone: 'alert',
  },
];

export const TRACE_BARS = 16;

export type AgentSessionCallbacks = {
  onSend?: (message: string, details: { model: string }) => void;
  onModelChange?: (model: ChatModel) => void;
  onAttach?: (item: string) => void;
  onApprovalChange?: (mode: ApprovalMode) => void;
  onFolderChange?: (folder: string | null) => void;
  onAppsChange?: (connected: string[]) => void;
};

export type AgentSessionOptions = AgentSessionCallbacks & {
  models?: ChatModel[];
  folders?: string[];
  apps?: ChatApp[];
  connectedApps?: string[];
  approval?: ApprovalMode;
  folder?: string | null;
  dictation?: string;
};

export type AgentSessionState = {
  approvalMode: ApprovalMode;
  approvalChanged: boolean;
  planMode: boolean;
  message: string;
  selectedFolder: string | null;
  connectedApps: string[];
  model: ChatModel | undefined;
  modelChanged: boolean;
  recording: boolean;
  heard: string;
  trace: number[];
  announcement: string;
};

type Listener = () => void;

export class AgentSession {
  readonly models: ChatModel[];
  readonly folders: string[];
  readonly apps: ChatApp[];
  readonly dictation: string;

  private callbacks: AgentSessionCallbacks;
  private state: AgentSessionState;
  private listeners = new Set<Listener>();

  constructor(options: AgentSessionOptions) {
    this.models = options.models ?? [];
    this.folders = options.folders ?? [];
    this.apps = options.apps ?? [];
    this.dictation = options.dictation ?? '';
    this.callbacks = callbacksFrom(options);
    this.state = {
      approvalMode: options.approval ?? 'ask',
      approvalChanged: false,
      planMode: false,
      message: '',
      selectedFolder: options.folder ?? null,
      connectedApps: [...(options.connectedApps ?? [])],
      model: this.models[0],
      modelChanged: false,
      recording: false,
      heard: '',
      trace: Array.from({ length: TRACE_BARS }, () => 0),
      announcement: '',
    };
  }

  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = () => this.state;

  setCallbacks(options: AgentSessionCallbacks) {
    this.callbacks = callbacksFrom(options);
  }

  setMessage(message: string) {
    if (message === this.state.message) return;
    this.update({ message });
  }

  canSend(allowEmpty = false) {
    return allowEmpty || this.state.message.trim().length > 0;
  }

  send(allowEmpty = false) {
    if (!this.canSend(allowEmpty)) return false;
    const message = this.state.message.trim();
    this.callbacks.onSend?.(message, { model: this.state.model?.id ?? '' });
    this.update({ message: '', announcement: 'Message sent.' });
    return true;
  }

  selectFolder(name: string) {
    const next = this.state.selectedFolder === name ? null : name;
    this.update({
      selectedFolder: next,
      announcement: next ? `Working in ${next}.` : 'No folder selected.',
    });
    this.callbacks.onFolderChange?.(next);
  }

  toggleApp(appId: string) {
    const connecting = !this.state.connectedApps.includes(appId);
    const next = connecting
      ? [...this.state.connectedApps, appId]
      : this.state.connectedApps.filter((id) => id !== appId);
    const name = this.apps.find((app) => app.id === appId)?.name;
    this.update({
      connectedApps: next,
      announcement: `${name} ${connecting ? 'connected' : 'disconnected'}.`,
    });
    this.callbacks.onAppsChange?.(next);
  }

  selectApproval(mode: ApprovalMode) {
    const changed = mode !== this.state.approvalMode;
    const label = APPROVAL_OPTIONS.find((option) => option.id === mode)?.label;
    this.update({
      approvalMode: mode,
      approvalChanged: this.state.approvalChanged || changed,
      announcement: `${label} selected.`,
    });
    this.callbacks.onApprovalChange?.(mode);
  }

  pickAdd(id: string) {
    if (id === 'plan') {
      const planMode = !this.state.planMode;
      this.update({
        planMode,
        announcement: planMode ? 'Plan mode on.' : 'Plan mode off.',
      });
    }
    this.callbacks.onAttach?.(id);
  }

  selectModel(next: ChatModel) {
    const changed = next.id !== this.state.model?.id;
    this.update({
      model: next,
      modelChanged: this.state.modelChanged || changed,
      announcement: `${next.name} selected.`,
    });
    this.callbacks.onModelChange?.(next);
  }

  recordingWords() {
    return this.dictation.split(/\s+/).filter(Boolean);
  }

  startRecording() {
    this.update({
      recording: true,
      heard: '',
      trace: Array.from({ length: TRACE_BARS }, () => 0),
      announcement: 'Recording. Press Escape to discard.',
    });
  }

  revealRecording(count: number) {
    const words = this.recordingWords();
    this.update({
      heard: words.slice(0, Math.min(words.length, count)).join(' '),
    });
  }

  pushTrace(active: boolean, random: () => number = Math.random) {
    const value = active && random() > 0.3 ? 0.3 + random() * 0.7 : 0;
    this.update({
      trace: [...this.state.trace.slice(1), value],
    });
  }

  finishRecording(keep: boolean) {
    const { heard } = this.state;
    if (keep && heard) {
      const current = this.state.message;
      this.update({
        recording: false,
        message: current.trim() ? `${current.trimEnd()} ${heard}` : heard,
        heard: '',
        announcement: 'Recording added to your message.',
      });
      return;
    }
    this.update({
      recording: false,
      heard: '',
      announcement: 'Recording discarded.',
    });
  }

  private update(patch: Partial<AgentSessionState>) {
    this.state = { ...this.state, ...patch };
    this.listeners.forEach((listener) => listener());
  }
}

export function createAgentSession(options: AgentSessionOptions) {
  return new AgentSession(options);
}

function callbacksFrom(options: AgentSessionCallbacks): AgentSessionCallbacks {
  return {
    onSend: options.onSend,
    onModelChange: options.onModelChange,
    onAttach: options.onAttach,
    onApprovalChange: options.onApprovalChange,
    onFolderChange: options.onFolderChange,
    onAppsChange: options.onAppsChange,
  };
}
