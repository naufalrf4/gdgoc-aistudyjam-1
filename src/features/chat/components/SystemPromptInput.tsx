'use client';

import { useState } from 'react';

interface SystemPromptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function SystemPromptInput({ value, onChange, disabled }: SystemPromptInputProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border-b bg-muted/30 px-4 py-2">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <span>System Prompt</span>
        <span>{isExpanded ? '▲' : '▼'}</span>
      </button>
      {isExpanded ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          placeholder="Enter a system prompt to guide the AI's behavior..."
          className="mt-2 w-full resize-none rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
          rows={3}
        />
      ) : null}
    </div>
  );
}
