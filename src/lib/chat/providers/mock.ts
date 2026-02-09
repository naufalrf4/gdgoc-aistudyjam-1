import { ProviderHandler, ChatRequest, ChatResponse } from '../types';

export const mockProvider: ProviderHandler = {
  name: 'mock',

  async chat(request: ChatRequest): Promise<ChatResponse> {
    const startTime = Date.now();
    
    // Simulate latency (300-800ms)
    const latency = Math.floor(Math.random() * 500) + 300;
    await new Promise(resolve => setTimeout(resolve, latency));

    const lastUserMessage = request.messages
      .slice()
      .reverse()
      .find(m => m.role === 'user');
      
    const userContent = lastUserMessage?.content || 'unknown';
    
    // Mock response logic
    const content = `(MOCK) I received your message: "${userContent.substring(0, 20)}${userContent.length > 20 ? '...' : ''}". \n\nThis is a simulated response from the backend.`;

    return {
      message: {
        role: 'assistant',
        content,
      },
      provider: 'mock',
      model: 'mock-model-v1',
      usage: {
        inputTokens: userContent.length,
        outputTokens: content.length,
        totalTokens: userContent.length + content.length,
      },
      latencyMs: Date.now() - startTime,
    };
  },
};
