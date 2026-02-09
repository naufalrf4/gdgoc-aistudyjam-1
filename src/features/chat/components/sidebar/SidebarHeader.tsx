'use client';

import { ChevronLeft, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface SidebarHeaderProps {
  onNewChat: () => void;
  onCollapse: () => void;
}

export function SidebarHeader({ onNewChat, onCollapse }: SidebarHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b border-slate-700/50 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl" role="img" aria-label="leaf">
            🌿
          </span>
          <h1 className="text-lg font-semibold text-emerald-100">EcoChat</h1>
        </div>

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onCollapse}
          className="text-slate-400 hover:bg-slate-700/50 hover:text-slate-200"
        >
          <ChevronLeft className="size-5" />
          <span className="sr-only">Collapse sidebar</span>
        </Button>
      </div>

      <Button
        onClick={onNewChat}
        className="w-full bg-emerald-600 text-white hover:bg-emerald-500"
      >
        <Plus className="size-4" />
        New Chat
      </Button>
    </div>
  );
}
