'use client';

import { Bot, Sparkles, Brain, Cpu } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import type { ProviderName } from '@/lib/chat/types';

interface ProviderSelectorProps {
  value: ProviderName;
  onChange: (provider: ProviderName) => void;
  disabled?: boolean;
}

interface ProviderInfo {
  value: ProviderName;
  label: string;
  description: string;
  icon: React.ReactNode;
  available: boolean;
}

const PROVIDERS: ProviderInfo[] = [
  {
    value: 'mock',
    label: 'Mock',
    description: 'Placeholder responses for testing',
    icon: <Bot className="h-4 w-4" />,
    available: true,
  },
  {
    value: 'openai',
    label: 'OpenAI',
    description: 'GPT-4 and GPT-3.5 models',
    icon: <Sparkles className="h-4 w-4" />,
    available: true,
  },
  {
    value: 'gemini',
    label: 'Gemini',
    description: 'Google Gemini Pro',
    icon: <Brain className="h-4 w-4" />,
    available: true,
  },
  {
    value: 'deepseek',
    label: 'DeepSeek',
    description: 'DeepSeek Chat models',
    icon: <Cpu className="h-4 w-4" />,
    available: true,
  },
];

function StatusDot({ available }: { available: boolean }) {
  return (
    <span
      className={cn(
        'h-2 w-2 rounded-full shrink-0',
        available ? 'bg-green-500' : 'bg-gray-400'
      )}
    />
  );
}

export function ProviderSelector({ value, onChange, disabled }: ProviderSelectorProps) {
  const selectedProvider = PROVIDERS.find((p) => p.value === value);

  return (
    <TooltipProvider>
      <div className="flex items-center gap-2">
        <label
          htmlFor="provider-select"
          className="text-sm font-medium text-muted-foreground"
        >
          Provider:
        </label>
        <Select
          value={value}
          onValueChange={(v) => onChange(v as ProviderName)}
          disabled={disabled}
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <SelectTrigger
                id="provider-select"
                className={cn(
                  'w-[160px] h-9 border-green-200 dark:border-green-800',
                  'focus:ring-green-500/50 focus:border-green-500',
                  'transition-colors'
                )}
              >
                <SelectValue>
                  {selectedProvider && (
                    <div className="flex items-center gap-2">
                      <StatusDot available={selectedProvider.available} />
                      <span className="text-green-700 dark:text-green-400">
                        {selectedProvider.icon}
                      </span>
                      <span>{selectedProvider.label}</span>
                    </div>
                  )}
                </SelectValue>
              </SelectTrigger>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs">
              {selectedProvider?.description}
            </TooltipContent>
          </Tooltip>
          <SelectContent>
            {PROVIDERS.map((provider) => (
              <SelectItem
                key={provider.value}
                value={provider.value}
                className="cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <StatusDot available={provider.available} />
                  <span className="text-green-600 dark:text-green-400">
                    {provider.icon}
                  </span>
                  <div className="flex flex-col">
                    <span className="font-medium">{provider.label}</span>
                    <span className="text-[10px] text-muted-foreground">
                      {provider.description}
                    </span>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </TooltipProvider>
  );
}
