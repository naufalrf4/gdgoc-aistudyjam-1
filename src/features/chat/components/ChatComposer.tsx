'use client';

import { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import { Send } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ChatComposerProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  maxLength?: number;
  showCharCount?: boolean;
  placeholder?: string;
}

export function ChatComposer({
  onSend,
  disabled = false,
  maxLength = 4000,
  showCharCount = false,
  placeholder = 'Message EcoChat...',
}: ChatComposerProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (trimmed && !disabled) {
      onSend(trimmed);
      setInput('');
      // Reset height after sending
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const canSend = input.trim().length > 0 && !disabled;
  const charCount = input.length;
  const isNearLimit = charCount > maxLength * 0.9;

  return (
    <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
      <div className="mx-auto max-w-3xl">
        <div className="relative rounded-2xl border bg-background shadow-lg transition-all focus-within:ring-2 focus-within:ring-green-500/50 focus-within:border-green-500">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, maxLength))}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            className={cn(
              'min-h-[52px] max-h-[200px] resize-none border-0 bg-transparent px-4 py-3.5 pr-14',
              'text-sm placeholder:text-muted-foreground',
              'focus-visible:ring-0 focus-visible:ring-offset-0',
              'disabled:cursor-not-allowed disabled:opacity-50'
            )}
            rows={1}
          />

          {/* Send Button */}
          <Button
            type="button"
            size="icon"
            onClick={handleSend}
            disabled={!canSend}
            className={cn(
              'absolute right-2 bottom-2 h-9 w-9 rounded-xl transition-all',
              'bg-green-600 hover:bg-green-700 text-white',
              'disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground'
            )}
          >
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </div>

        {/* Footer: Hints + Character Count */}
        <div className="mt-2 flex items-center justify-between px-1">
          <p className="text-[10px] text-muted-foreground">
            <kbd className="rounded bg-muted px-1 py-0.5 text-[9px] font-mono">Enter</kbd> to send,{' '}
            <kbd className="rounded bg-muted px-1 py-0.5 text-[9px] font-mono">Shift+Enter</kbd> for new line
          </p>
          {showCharCount && (
            <span
              className={cn(
                'text-[10px] transition-colors',
                isNearLimit ? 'text-amber-500' : 'text-muted-foreground'
              )}
            >
              {charCount}/{maxLength}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
