'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { UIMessage } from '../types';

interface MessageBubbleProps {
  message: UIMessage;
  onCopy?: () => void;
}

export function MessageBubble({ message, onCopy }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    onCopy?.();
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  };

  // System message: centered, italic, smaller
  if (isSystem) {
    return (
      <div className="flex justify-center py-2">
        <div className="rounded-xl bg-muted/50 px-4 py-2 text-xs text-muted-foreground italic max-w-[80%] text-center">
          {message.content}
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn('flex w-full gap-3', isUser ? 'justify-end' : 'justify-start')}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Assistant Avatar */}
      {!isUser && (
        <Avatar className="h-8 w-8 shrink-0 border-2 border-green-200 dark:border-green-800">
          <AvatarFallback className="bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400 text-sm">
            🌿
          </AvatarFallback>
        </Avatar>
      )}

      {/* Message Content */}
      <div className={cn('flex flex-col gap-1 max-w-[75%]', isUser && 'items-end')}>
        <div
          className={cn(
            'relative rounded-2xl px-4 py-3 transition-all',
            isUser
              ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-md'
              : 'bg-muted/70 text-foreground shadow-sm'
          )}
        >
          {/* Loading State */}
          {message.isLoading ? (
            <div className="flex items-center gap-1.5 py-1">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="h-2 w-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="h-2 w-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          ) : (
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
          )}

          {/* Copy Button - appears on hover for assistant messages */}
          {!isUser && !message.isLoading && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopy}
              className={cn(
                'absolute -right-10 top-1 h-7 w-7 opacity-0 transition-opacity',
                isHovered && 'opacity-100',
                'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-green-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span className="sr-only">Copy message</span>
            </Button>
          )}
        </div>

        {/* Timestamp + Provider */}
        <div className={cn('flex items-center gap-2 px-1', isUser && 'flex-row-reverse')}>
          <span className="text-[10px] text-muted-foreground">
            {formatTimestamp(message.timestamp)}
          </span>
          {message.provider && !isUser && (
            <span className="text-[10px] text-muted-foreground">
              via {message.provider}
            </span>
          )}
        </div>
      </div>

      {/* User Avatar */}
      {isUser && (
        <Avatar className="h-8 w-8 shrink-0 border-2 border-green-300 dark:border-green-700">
          <AvatarFallback className="bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-sm">
            👤
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
