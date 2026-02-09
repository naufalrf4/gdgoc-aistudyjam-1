'use client';

import { Leaf, Plus, ChevronLeft, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import type { ChatSession } from '../../types/session';
import { SessionList } from './SessionList';

export interface AppSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelectSession: (id: string) => void;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
}

function SidebarContent({
  sessions,
  activeSessionId,
  onSelectSession,
  onNewChat,
  onDeleteSession,
  onCollapse,
  showCollapseButton = true,
}: Omit<AppSidebarProps, 'isOpen' | 'onToggle'> & { 
  onCollapse: () => void;
  showCollapseButton?: boolean;
}) {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-green-950 via-green-950/98 to-slate-950">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg shadow-green-500/25">
            <Leaf className="size-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-semibold text-green-50">EcoChat</span>
            <span className="text-[11px] text-green-400/70">AI Assistant</span>
          </div>
        </div>
        {showCollapseButton && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onCollapse}
            className="size-9 text-green-400 hover:bg-green-800/50 hover:text-green-200"
          >
            <ChevronLeft className="size-5" />
            <span className="sr-only">Collapse sidebar</span>
          </Button>
        )}
      </div>

      {/* New Chat Button */}
      <div className="px-4 pb-4">
        <Button
          onClick={() => {
            onNewChat();
          }}
          className="w-full justify-start gap-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-6 text-white shadow-lg shadow-green-600/25 transition-all hover:from-green-500 hover:to-emerald-500 hover:shadow-green-500/30"
        >
          <Plus className="size-5" />
          <span className="font-medium">New Chat</span>
        </Button>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-gradient-to-r from-transparent via-green-700/30 to-transparent" />

      {/* Sessions Label */}
      <div className="px-5 py-3">
        <span className="text-[11px] font-semibold uppercase tracking-widest text-green-500/60">
          Recent Chats
        </span>
      </div>

      {/* Sessions List */}
      <SessionList
        sessions={sessions}
        activeSessionId={activeSessionId}
        onSelect={(id) => {
          onSelectSession(id);
          onCollapse();
        }}
        onDelete={onDeleteSession}
      />

      {/* Footer */}
      <div className="mt-auto border-t border-green-800/20 px-5 py-4">
        <p className="text-center text-[10px] text-green-600/40">
          Powered by sustainable AI
        </p>
      </div>
    </div>
  );
}

export function AppSidebar(props: AppSidebarProps) {
  const { isOpen, onToggle, ...contentProps } = props;

  return (
    <>
      {/* Mobile: Sheet overlay - always rendered but controlled by isOpen */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={onToggle}>
          <SheetContent
            side="left"
            showCloseButton={false}
            title="Chat Sessions"
            className="w-[300px] border-green-800/30 bg-transparent p-0"
          >
            <SidebarContent {...contentProps} onCollapse={onToggle} showCollapseButton={false} />
          </SheetContent>
        </Sheet>
      </div>

      {/* Desktop: Fixed sidebar - CSS controlled visibility */}
      <aside
        className={cn(
          'hidden h-screen flex-shrink-0 border-r border-green-800/20 transition-all duration-300 ease-in-out md:block',
          isOpen ? 'w-[280px]' : 'w-0 overflow-hidden border-r-0'
        )}
      >
        {isOpen && <SidebarContent {...contentProps} onCollapse={onToggle} />}
      </aside>
    </>
  );
}

// Mobile toggle button component
export function MobileMenuButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className="size-10 text-green-600 hover:bg-green-100 hover:text-green-700 dark:text-green-400 dark:hover:bg-green-900/30 dark:hover:text-green-300 md:hidden"
    >
      <Menu className="size-5" />
      <span className="sr-only">Open menu</span>
    </Button>
  );
}
