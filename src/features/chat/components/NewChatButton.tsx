'use client';

import { Leaf, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NewChatButtonProps {
  onClick: () => void;
  variant?: 'default' | 'sidebar';
}

export function NewChatButton({ onClick, variant = 'default' }: NewChatButtonProps) {
  if (variant === 'sidebar') {
    return (
      <Button
        onClick={onClick}
        className="w-full justify-start gap-2 bg-green-600 text-white hover:bg-green-700 transition-colors"
        size="sm"
      >
        <Plus className="size-4" />
        New Chat
      </Button>
    );
  }

  return (
    <Button
      onClick={onClick}
      className={cn(
        'gap-2 px-6 py-3 text-base',
        'bg-green-600 text-white hover:bg-green-700',
        'shadow-lg hover:shadow-xl transition-all duration-200',
        'hover:scale-105'
      )}
      size="lg"
    >
      <Leaf className="size-5" />
      Start New Chat
    </Button>
  );
}
