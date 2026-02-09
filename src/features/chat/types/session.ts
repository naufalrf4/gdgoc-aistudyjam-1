import type { ProviderName } from '@/lib/chat/types';
import type { UIMessage } from './index';

/**
 * Represents a chat session with its messages and configuration.
 * Sessions are persisted to localStorage for cross-page continuity.
 */
export interface ChatSession {
  id: string;
  title: string;
  messages: UIMessage[];
  provider: ProviderName;
  model: string;
  systemPrompt: string;
  temperature: number;
  createdAt: Date;
  updatedAt: Date;
}

export type ChatSessionUpdate = Partial<Omit<ChatSession, 'id' | 'createdAt'>>;

export type { UIMessage } from './index';
