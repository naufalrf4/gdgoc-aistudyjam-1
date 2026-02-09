'use client';

import { useEffect, useRef } from 'react';
import { MessageSquare } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { MessageBubble } from './MessageBubble';
import type { UIMessage } from '../types';

interface MessageListProps {
  messages: UIMessage[];
  showEmptyState?: boolean;
  onSuggestionClick?: (suggestion: string) => void;
  isLoading?: boolean;
}

const SUGGESTIONS = [
  'What can you help me with?',
  'Tell me about sustainability',
  'How do I reduce my carbon footprint?',
];

export function MessageList({
  messages,
  showEmptyState = true,
  onSuggestionClick,
  isLoading = false,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Empty state
  if (messages.length === 0 && showEmptyState) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
          <MessageSquare className="h-8 w-8 text-green-600 dark:text-green-400" />
        </div>
        <h2 className="mb-2 text-xl font-semibold text-foreground">
          Welcome to EcoChat 🌿
        </h2>
        <p className="mb-6 max-w-sm text-sm text-muted-foreground">
          Start a conversation by sending a message below, or try one of these suggestions:
        </p>
        {onSuggestionClick && (
          <div className="flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                onClick={() => onSuggestionClick(suggestion)}
                className="text-xs border-green-200 text-green-700 hover:bg-green-50 hover:border-green-300 dark:border-green-800 dark:text-green-400 dark:hover:bg-green-900/30 transition-colors"
              >
                {suggestion}
              </Button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex-1 overflow-hidden">
      {/* Top fade gradient */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-background to-transparent" />

      <ScrollArea className="h-full" ref={scrollRef}>
        <div className="flex flex-col gap-4 p-4 pb-6">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl bg-muted px-4 py-3">
                <div className="flex gap-1">
                  <span className="size-2 animate-bounce rounded-full bg-green-500 [animation-delay:-0.3s]" />
                  <span className="size-2 animate-bounce rounded-full bg-green-500 [animation-delay:-0.15s]" />
                  <span className="size-2 animate-bounce rounded-full bg-green-500" />
                </div>
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Bottom fade gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
