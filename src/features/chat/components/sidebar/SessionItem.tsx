'use client';

import { MessageSquare, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { ChatSession } from '../../types/session';

export interface SessionItemProps {
  session: ChatSession;
  isActive: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

function formatRelativeDate(date: Date): string {
  const now = new Date();
  const sessionDate = new Date(date);
  const diffDays = Math.floor(
    (now.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;

  return sessionDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

export function SessionItem({
  session,
  isActive,
  onSelect,
  onDelete,
}: SessionItemProps) {
  return (
    <div
      className={cn(
        'group relative flex w-full items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200',
        'hover:bg-green-500/10',
        isActive
          ? 'bg-green-500/20 text-green-50'
          : 'text-green-200/80 hover:text-green-50'
      )}
    >
      {/* Clickable area for selection */}
      <button
        type="button"
        onClick={() => onSelect(session.id)}
        className="absolute inset-0 z-10 cursor-pointer rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:ring-offset-0"
        aria-label={`Select chat: ${session.title}`}
      />

      {/* Icon */}
      <div className={cn(
        'relative z-0 flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors',
        isActive ? 'bg-green-500/30' : 'bg-green-800/30'
      )}>
        <MessageSquare className="size-4 text-green-400" />
      </div>

      {/* Content */}
      <div className="relative z-0 min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{session.title}</p>
        <p className="text-xs text-green-400/60">
          {formatRelativeDate(session.updatedAt)}
        </p>
      </div>

      {/* Delete button - above the clickable area */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onDelete(session.id);
        }}
        className={cn(
          'relative z-20 size-8 shrink-0',
          'text-green-400/50 opacity-0 transition-all duration-200',
          'hover:bg-red-500/20 hover:text-red-400',
          'focus:opacity-100',
          'group-hover:opacity-100'
        )}
        aria-label="Delete session"
      >
        <Trash2 className="size-4" />
      </Button>
    </div>
  );
}
