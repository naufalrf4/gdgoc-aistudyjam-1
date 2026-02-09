import type { ChatRequest, ChatResponse, ChatError } from './types';

export interface ApiErrorResponse {
  error: ChatError;
}

export async function sendChatRequest(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  const data = await response.json();

  if (!response.ok) {
    const errorData = data as ApiErrorResponse;
    throw new Error(errorData.error?.message || 'Failed to send message');
  }

  return data as ChatResponse;
}
