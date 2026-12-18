import { useRef, useSyncExternalStore } from 'react';

import { AgentSession, type AgentSessionOptions } from './agent-session';

export function useAgentSession(options: AgentSessionOptions) {
  const sessionRef = useRef<AgentSession | null>(null);
  if (!sessionRef.current) {
    sessionRef.current = new AgentSession(options);
  }
  const session = sessionRef.current;
  session.setCallbacks(options);
  const state = useSyncExternalStore(
    session.subscribe,
    session.getSnapshot,
    session.getSnapshot,
  );

  return { session, state };
}
