import { z } from 'zod';

const envSchema = z.object({
  OPENAI_API_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
  DEEPSEEK_API_KEY: z.string().optional(),
  DEFAULT_AI_PROVIDER: z.enum(['mock', 'openai', 'gemini', 'deepseek']).default('mock'),
  DEFAULT_AI_MODEL: z.string().optional(),
});

export const getEnv = () => {
  const parsed = envSchema.safeParse(process.env);
  
  if (!parsed.success) {
    console.warn('Invalid environment variables:', parsed.error.format());
    return {
      OPENAI_API_KEY: undefined,
      GEMINI_API_KEY: undefined,
      DEEPSEEK_API_KEY: undefined,
      DEFAULT_AI_PROVIDER: 'mock' as const,
      DEFAULT_AI_MODEL: undefined,
    };
  }

  return parsed.data;
};
