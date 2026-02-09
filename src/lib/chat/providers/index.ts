import { ProviderHandler, ProviderName, ChatRequest, ChatResponse } from '../types';
import { mockProvider } from './mock';
import { openaiProvider } from './openai';
import { geminiProvider } from './gemini';
import { deepseekProvider } from './deepseek';
import { getEnv } from '../../env';

const providers: Record<ProviderName, ProviderHandler> = {
  mock: mockProvider,
  openai: openaiProvider,
  gemini: geminiProvider,
  deepseek: deepseekProvider,
};

export async function routeChatRequest(request: ChatRequest): Promise<ChatResponse> {
  const env = getEnv();
  // Use requested provider or default to env/mock
  const providerName = request.provider || env.DEFAULT_AI_PROVIDER;
  
  const provider = providers[providerName];

  if (!provider) {
    // If unknown provider, fallback to mock
    console.warn(`Provider ${providerName} not found, falling back to mock`);
    return mockProvider.chat(request).then(res => ({
      ...res,
      fallbackFrom: providerName as ProviderName
    }));
  }

  try {
    // Try the requested provider
    return await provider.chat(request);
  } catch (error) {
    console.error(`Error with provider ${providerName}:`, error);
    
    // Fallback to mock on failure if not already mock
    if (providerName !== 'mock') {
      console.log('Falling back to mock provider');
      return mockProvider.chat(request).then(res => ({
        ...res,
        fallbackFrom: providerName as ProviderName
      }));
    }
    
    throw error;
  }
}
