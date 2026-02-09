import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { routeChatRequest } from '@/lib/chat/providers';
import { ChatRequest, ProviderName } from '@/lib/chat/types';

const chatSchema = z.object({
  messages: z.array(z.object({
    role: z.enum(['system', 'user', 'assistant']),
    content: z.string(),
  })).min(1, "Messages array cannot be empty"),
  provider: z.enum(['mock', 'openai', 'gemini', 'deepseek']).optional(),
  model: z.string().optional(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().positive().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Validate request body
    const validationResult = chatSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: {
            code: 'INVALID_REQUEST',
            message: 'Invalid request payload',
            details: validationResult.error.format()
          } 
        },
        { status: 400 }
      );
    }

    const chatRequest: ChatRequest = {
      ...validationResult.data,
      provider: validationResult.data.provider as ProviderName | undefined
    };

    // Route request to appropriate provider
    const response = await routeChatRequest(chatRequest);

    return NextResponse.json(response);

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { 
        error: {
          code: 'INTERNAL_ERROR',
          message: error instanceof Error ? error.message : 'Unknown internal error'
        } 
      },
      { status: 500 }
    );
  }
}
