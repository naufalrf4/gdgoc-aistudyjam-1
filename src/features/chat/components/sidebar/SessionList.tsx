'use client';

import { MessageSquare } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ChatSession } from '../../types/session';
import { SessionItem } from './SessionItem';

export interface SessionListProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function SessionList({
  sessions,
  activeSessionId,
  onSelect,
  onDelete,
}: SessionListProps) {
  if (sessions.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-8 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-green-600/20 to-emerald-600/20 ring-1 ring-green-500/20">
          <MessageSquare className="size-7 text-green-400" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium text-green-200">No conversations yet</p>
          <p className="text-xs text-green-500/70">
            Start a new chat to begin your journey
          </p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1 px-2">
      <div className="flex flex-col gap-1 py-1">
        {sessions.map((session) => (
          <SessionItem
            key={session.id}
            session={session}
            isActive={session.id === activeSessionId}
            onSelect={onSelect}
            onDelete={onDelete}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
