import { Head } from '@inertiajs/react';
import type { CSSProperties } from 'react';

import { ChatComposer } from '../../components/ui/chat-composer';
import AppLayout from '../../layouts/AppLayout';
import {
  AGENT_APPS,
  AGENT_CONNECTED_APPS,
  AGENT_DICTATION,
  AGENT_FOLDERS,
  AGENT_MODELS,
} from './agent-products';

const interFont = {
  '--aui-font':
    "'Inter Variable', 'Inter', ui-sans-serif, system-ui, sans-serif",
} as CSSProperties;

export default function Agent() {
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

      <section className="mt-8 flex min-h-[60vh] items-center justify-center rounded-xl border border-dashed border-border px-4 py-16">
        <div className="w-full" style={interFont}>
          <ChatComposer
            models={AGENT_MODELS}
            folders={AGENT_FOLDERS}
            apps={AGENT_APPS}
            connectedApps={AGENT_CONNECTED_APPS}
            dictation={AGENT_DICTATION}
          />
        </div>
      </section>
    </AppLayout>
  );
}
