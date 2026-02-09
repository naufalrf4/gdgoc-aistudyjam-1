'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { ProviderName } from '@/lib/chat/types';

interface ChatHeaderProps {
  provider: ProviderName;
  model?: string;
  fallbackFrom?: ProviderName;
}

export function ChatHeader({ provider, model, fallbackFrom }: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-3">
      {/* Branding */}
      <h1 className="text-xl font-semibold flex items-center gap-2">
        <span className="text-2xl">🌿</span>
        <span className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
          EcoChat
        </span>
      </h1>

      {/* Provider Badge */}
      <Badge
        variant="secondary"
        className={cn(
          'bg-green-100 text-green-700 hover:bg-green-200 transition-colors',
          'dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50'
        )}
      >
        {provider}
      </Badge>

      {/* Model Display */}
      {model ? (
        <span className="text-xs text-muted-foreground hidden sm:inline">
          {model}
        </span>
      ) : null}

      {/* Fallback Indicator */}
      {fallbackFrom ? (
        <span className="text-xs text-amber-600 dark:text-amber-400">
          (fallback from {fallbackFrom})
        </span>
      ) : null}
    </div>
  );
}
