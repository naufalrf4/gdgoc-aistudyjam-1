'use client';

import { useState } from 'react';
import { ChevronDown, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import type { ProviderName } from '@/lib/chat/types';

const PROVIDERS: { value: ProviderName; label: string }[] = [
  { value: 'mock', label: 'Mock (Demo)' },
  { value: 'openai', label: 'OpenAI' },
  { value: 'gemini', label: 'Google Gemini' },
  { value: 'deepseek', label: 'DeepSeek' },
];

export interface SettingsPanelProps {
  provider: ProviderName;
  onProviderChange: (provider: ProviderName) => void;
  temperature: number;
  onTemperatureChange: (temperature: number) => void;
  systemPrompt: string;
  onSystemPromptChange: (prompt: string) => void;
}

export function SettingsPanel({
  provider,
  onProviderChange,
  temperature,
  onTemperatureChange,
  systemPrompt,
  onSystemPromptChange,
}: SettingsPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border-t border-slate-700/50">
      <Button
        variant="ghost"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between rounded-none px-4 py-3 text-slate-300 hover:bg-slate-700/30 hover:text-slate-100"
      >
        <div className="flex items-center gap-2">
          <Settings className="size-4 text-emerald-400" />
          <span className="text-sm font-medium">Settings</span>
        </div>
        <ChevronDown
          className={cn(
            'size-4 transition-transform duration-200',
            isExpanded && 'rotate-180'
          )}
        />
      </Button>

      <div
        className={cn(
          'overflow-hidden transition-all duration-200',
          isExpanded ? 'max-h-96' : 'max-h-0'
        )}
      >
        <div className="flex flex-col gap-4 p-4 pt-2">
          {/* Provider Selector */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-slate-400">
              AI Provider
            </label>
            <Select value={provider} onValueChange={onProviderChange}>
              <SelectTrigger className="border-slate-600 bg-slate-700/50 text-slate-200">
                <SelectValue placeholder="Select provider" />
              </SelectTrigger>
              <SelectContent className="border-slate-600 bg-slate-800">
                {PROVIDERS.map((p) => (
                  <SelectItem
                    key={p.value}
                    value={p.value}
                    className="text-slate-200 focus:bg-emerald-500/20 focus:text-emerald-100"
                  >
                    {p.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Separator className="bg-slate-700/50" />

          {/* Temperature Slider */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-slate-400">
                Temperature
              </label>
              <span className="text-xs text-emerald-400">
                {temperature.toFixed(1)}
              </span>
            </div>
            <Slider
              value={[temperature]}
              onValueChange={([value]) => onTemperatureChange(value)}
              min={0}
              max={2}
              step={0.1}
              className="[&_[data-slot=slider-thumb]]:border-emerald-500 [&_[data-slot=slider-thumb]]:bg-emerald-500 [&_[data-slot=slider-range]]:bg-emerald-500"
            />
          </div>

          <Separator className="bg-slate-700/50" />

          {/* System Prompt */}
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-slate-400">
              System Prompt
            </label>
            <Textarea
              value={systemPrompt}
              onChange={(e) => onSystemPromptChange(e.target.value)}
              placeholder="Enter a system prompt..."
              rows={3}
              className="resize-none border-slate-600 bg-slate-700/50 text-sm text-slate-200 placeholder:text-slate-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
