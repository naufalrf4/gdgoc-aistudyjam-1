export type Role = 'system' | 'user' | 'assistant';

export type ProviderName = 'mock' | 'openai' | 'gemini' | 'deepseek';

export interface ChatMessage {
  role: Role;
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  provider?: ProviderName;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface ChatUsage {
  inputTokens: number;
  outputTokens: number;
  totalTokens: number;
}

export interface ChatResponse {
  message: ChatMessage;
  provider: ProviderName;
  model: string;
  usage?: ChatUsage;
  latencyMs: number;
  fallbackFrom?: ProviderName;
}

export interface ChatError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ProviderHandler {
  name: ProviderName;
  chat(request: ChatRequest): Promise<ChatResponse>;
}
