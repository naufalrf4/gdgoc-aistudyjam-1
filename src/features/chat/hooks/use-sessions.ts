'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';

import type { UIMessage } from '../types';
import type { ChatSession, ChatSessionUpdate } from '../types/session';
import {
  generateSessionId,
  generateSessionTitle,
  getActiveSessionId,
  getSessions,
  saveSessions,
  setActiveSessionId as persistActiveSessionId,
} from '../services/session-storage';

const DEFAULT_SYSTEM_PROMPT = 'You are a helpful AI assistant.';
const DEFAULT_TEMPERATURE = 0.7;
const DEFAULT_PROVIDER = 'mock' as const;
const DEFAULT_MODEL = 'mock-1';

function createWelcomeMessage(): UIMessage {
  return {
    id: generateSessionId(),
    role: 'assistant',
    content: "🌿 Welcome to EcoChat! I'm your AI assistant. How can I help you today?",
    timestamp: new Date(),
    provider: 'mock',
  };
}

// In-memory store for sessions (single source of truth)
let sessionsStore: ChatSession[] = [];
let activeIdStore: string | null = null;
let isInitialized = false;
const listeners = new Set<() => void>();

function initializeStore() {
  if (isInitialized || typeof window === 'undefined') return;
  sessionsStore = getSessions();
  const storedActiveId = getActiveSessionId();
  if (storedActiveId && sessionsStore.some((s) => s.id === storedActiveId)) {
    activeIdStore = storedActiveId;
  } else if (sessionsStore.length > 0) {
    activeIdStore = sessionsStore[0].id;
  }
  isInitialized = true;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSessionsSnapshot(): ChatSession[] {
  initializeStore();
  return sessionsStore;
}

function getActiveIdSnapshot(): string | null {
  initializeStore();
  return activeIdStore;
}

// Server snapshots must be cached (same reference) to avoid infinite loops
const SERVER_SESSIONS_SNAPSHOT: ChatSession[] = [];
const SERVER_ACTIVE_ID_SNAPSHOT: string | null = null;

function getServerSnapshot(): ChatSession[] {
  return SERVER_SESSIONS_SNAPSHOT;
}

function getServerActiveIdSnapshot(): string | null {
  return SERVER_ACTIVE_ID_SNAPSHOT;
}

function updateSessions(updater: (prev: ChatSession[]) => ChatSession[]) {
  sessionsStore = updater(sessionsStore);
  saveSessions(sessionsStore);
  emitChange();
}

function updateActiveId(id: string | null) {
  activeIdStore = id;
  persistActiveSessionId(id);
  emitChange();
}

interface UseSessionsReturn {
  sessions: ChatSession[];
  activeSession: ChatSession | null;
  activeSessionId: string | null;
  createSession: () => ChatSession;
  selectSession: (id: string) => void;
  deleteSession: (id: string) => void;
  updateSession: (id: string, updates: ChatSessionUpdate) => void;
  addMessage: (message: UIMessage) => void;
  updateTitle: (id: string, title: string) => void;
}

export function useSessions(): UseSessionsReturn {
  const sessions = useSyncExternalStore(subscribe, getSessionsSnapshot, getServerSnapshot);
  const activeSessionId = useSyncExternalStore(subscribe, getActiveIdSnapshot, getServerActiveIdSnapshot);

  // Sync to localStorage when store changes (for cross-tab sync in future)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    saveSessions(sessionsStore);
    persistActiveSessionId(activeIdStore);
  }, [sessions, activeSessionId]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) ?? null;

  const createSession = useCallback((): ChatSession => {
    const now = new Date();
    const newSession: ChatSession = {
      id: generateSessionId(),
      title: 'New Chat',
      messages: [createWelcomeMessage()],
      provider: DEFAULT_PROVIDER,
      model: DEFAULT_MODEL,
      systemPrompt: DEFAULT_SYSTEM_PROMPT,
      temperature: DEFAULT_TEMPERATURE,
      createdAt: now,
      updatedAt: now,
    };

    updateSessions((prev) => [newSession, ...prev]);
    updateActiveId(newSession.id);

    return newSession;
  }, []);

  const selectSession = useCallback((id: string): void => {
    if (sessionsStore.some((s) => s.id === id)) {
      updateActiveId(id);
    }
  }, []);

  const deleteSession = useCallback((id: string): void => {
    const currentActiveId = activeIdStore;
    updateSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      return filtered;
    });

    // If deleting active session, select another
    if (currentActiveId === id) {
      const remaining = sessionsStore;
      const newActiveId = remaining.length > 0 ? remaining[0].id : null;
      updateActiveId(newActiveId);
    }
  }, []);

  const updateSession = useCallback((id: string, updates: ChatSessionUpdate): void => {
    updateSessions((prev) =>
      prev.map((session) =>
        session.id === id
          ? {
              ...session,
              ...updates,
              updatedAt: new Date(),
            }
          : session
      )
    );
  }, []);

  const addMessage = useCallback((message: UIMessage): void => {
    const currentActiveId = activeIdStore;
    if (!currentActiveId) return;

    updateSessions((prev) =>
      prev.map((session) => {
        if (session.id !== currentActiveId) return session;

        const updatedMessages = [...session.messages, message];

        // Auto-update title from first user message if still "New Chat"
        let newTitle = session.title;
        if (session.title === 'New Chat' && message.role === 'user') {
          newTitle = generateSessionTitle(message.content);
        }

        return {
          ...session,
          messages: updatedMessages,
          title: newTitle,
          updatedAt: new Date(),
        };
      })
    );
  }, []);

  const updateTitle = useCallback((id: string, title: string): void => {
    updateSessions((prev) =>
      prev.map((session) =>
        session.id === id
          ? {
              ...session,
              title,
              updatedAt: new Date(),
            }
          : session
      )
    );
  }, []);

  return {
    sessions,
    activeSession,
    activeSessionId,
    createSession,
    selectSession,
    deleteSession,
    updateSession,
    addMessage,
    updateTitle,
  };
}
