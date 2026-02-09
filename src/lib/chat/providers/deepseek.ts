import { ProviderHandler, ChatResponse } from '../types';

export const deepseekProvider: ProviderHandler = {
  name: 'deepseek',
  async chat(): Promise<ChatResponse> {
    throw new Error('DeepSeek provider not implemented yet. Please use "mock" for now.');
  }
};
