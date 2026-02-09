export type { ChatMessage, ChatRequest, ChatResponse, ProviderName, Role } from '@/lib/chat/types';

export interface UIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  provider?: string;
  isLoading?: boolean;
}
