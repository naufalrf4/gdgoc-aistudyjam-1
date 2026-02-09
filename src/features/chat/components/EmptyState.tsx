'use client';

import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  onSuggestionClick: (prompt: string) => void;
}

const SUGGESTIONS = [
  { emoji: '🌱', text: 'Tell me about sustainable living' },
  { emoji: '💡', text: 'Help me brainstorm eco-friendly ideas' },
  { emoji: '📝', text: 'Write a message about climate action' },
  { emoji: '🔍', text: 'Explain renewable energy sources' },
];

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-4 py-12 space-y-8">
      {/* Logo and Title */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
          <span className="text-green-600">🍃</span>
          <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
            EcoChat
          </span>
        </h1>
        <p className="text-muted-foreground text-lg">
          Sustainable AI, Thoughtful Conversations
        </p>
      </div>

      {/* Suggestion Chips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
        {SUGGESTIONS.map((suggestion) => (
          <Card
            key={suggestion.text}
            onClick={() => onSuggestionClick(suggestion.text)}
            className={cn(
              'p-4 cursor-pointer transition-all duration-200',
              'hover:bg-green-50 dark:hover:bg-green-950/30',
              'hover:border-green-300 dark:hover:border-green-700',
              'hover:shadow-md hover:scale-[1.02]',
              'group'
            )}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl group-hover:scale-110 transition-transform">
                {suggestion.emoji}
              </span>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {suggestion.text}
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
