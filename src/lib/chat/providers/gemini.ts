import { ProviderHandler, ChatResponse } from '../types';

export const geminiProvider: ProviderHandler = {
  name: 'gemini',
  async chat(): Promise<ChatResponse> {
    throw new Error('Gemini provider not implemented yet. Please use "mock" for now.');
  }
};
