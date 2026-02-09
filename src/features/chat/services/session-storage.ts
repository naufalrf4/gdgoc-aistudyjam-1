import type { ChatSession } from '../types/session';

const STORAGE_KEY = 'ecochat-sessions';
const ACTIVE_SESSION_KEY = 'ecochat-active-session';

/**
 * Serialized session format for localStorage.
 * Dates are stored as ISO strings.
 */
interface StoredSession extends Omit<ChatSession, 'createdAt' | 'updatedAt' | 'messages'> {
  createdAt: string;
  updatedAt: string;
  messages: Array<Omit<ChatSession['messages'][number], 'timestamp'> & { timestamp: string }>;
}

function isClient(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Parses a stored session back to ChatSession with proper Date objects.
 */
function parseSession(stored: StoredSession): ChatSession {
  return {
    ...stored,
    createdAt: new Date(stored.createdAt),
    updatedAt: new Date(stored.updatedAt),
    messages: stored.messages.map((msg) => ({
      ...msg,
      timestamp: new Date(msg.timestamp),
    })),
  };
}

/**
 * Retrieves all chat sessions from localStorage.
 */
export function getSessions(): ChatSession[] {
  if (!isClient()) return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const stored: StoredSession[] = JSON.parse(raw);
    return stored.map(parseSession);
  } catch {
    // Corrupted data - reset storage
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

/**
 * Saves all chat sessions to localStorage.
 */
export function saveSessions(sessions: ChatSession[]): void {
  if (!isClient()) return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // Storage quota exceeded or other error - silent fail
    console.warn('Failed to save sessions to localStorage');
  }
}

/**
 * Gets the currently active session ID.
 */
export function getActiveSessionId(): string | null {
  if (!isClient()) return null;

  return localStorage.getItem(ACTIVE_SESSION_KEY);
}

/**
 * Sets the currently active session ID.
 */
export function setActiveSessionId(id: string | null): void {
  if (!isClient()) return;

  if (id === null) {
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  } else {
    localStorage.setItem(ACTIVE_SESSION_KEY, id);
  }
}

/**
 * Generates a unique session ID.
 */
export function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older environments
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Generates a session title from the first message.
 * Truncates to ~30 characters with ellipsis if needed.
 */
export function generateSessionTitle(firstMessage: string): string {
  const maxLength = 30;
  const cleaned = firstMessage.trim().replace(/\s+/g, ' ');

  if (cleaned.length <= maxLength) {
    return cleaned;
  }

  // Find a word boundary near the limit
  const truncated = cleaned.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');

  if (lastSpace > maxLength * 0.6) {
    return `${truncated.slice(0, lastSpace)}...`;
  }

  return `${truncated}...`;
}
