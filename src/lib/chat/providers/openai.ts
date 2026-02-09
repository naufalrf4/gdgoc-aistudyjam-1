import { ProviderHandler, ChatResponse } from '../types';

export const openaiProvider: ProviderHandler = {
  name: 'openai',
  async chat(): Promise<ChatResponse> {
    throw new Error('OpenAI provider not implemented yet. Please use "mock" for now.');
  }
};
