'use client';

import type { ProviderName } from '@/lib/chat/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ModelSelectorProps {
  provider: ProviderName;
  model: string;
  onChange: (model: string) => void;
}

const MODELS_BY_PROVIDER: Record<ProviderName, string[]> = {
  mock: ['mock-1'],
  openai: ['gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo'],
  gemini: ['gemini-2.0-flash', 'gemini-1.5-pro', 'gemini-1.5-flash'],
  deepseek: ['deepseek-chat', 'deepseek-coder'],
};

export function ModelSelector({ provider, model, onChange }: ModelSelectorProps) {
  const models = MODELS_BY_PROVIDER[provider] || [];
  const isDisabled = !provider || models.length === 0;

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="model-select" className="text-sm font-medium">
        Model:
      </label>
      <Select value={model} onValueChange={onChange} disabled={isDisabled}>
        <SelectTrigger id="model-select" className="w-[180px]">
          <SelectValue placeholder="Select model" />
        </SelectTrigger>
        <SelectContent>
          {models.map((m) => (
            <SelectItem key={m} value={m}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
