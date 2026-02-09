'use client';

import { Settings, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ProviderName } from '@/lib/chat/types';

const PROVIDERS: { value: ProviderName; label: string; description: string }[] = [
  { value: 'mock', label: 'Mock (Demo)', description: 'Simulated AI responses' },
  { value: 'openai', label: 'OpenAI', description: 'GPT-4o, GPT-3.5' },
  { value: 'gemini', label: 'Gemini', description: 'Google AI' },
  { value: 'deepseek', label: 'DeepSeek', description: 'DeepSeek Chat' },
];

const MODELS: Record<ProviderName, string[]> = {
  mock: ['mock-1'],
  openai: ['gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo'],
  gemini: ['gemini-2.0-flash', 'gemini-1.5-pro', 'gemini-1.5-flash'],
  deepseek: ['deepseek-chat', 'deepseek-coder'],
};

export interface SettingsSheetProps {
  isOpen: boolean;
  onToggle: () => void;
  provider: ProviderName;
  onProviderChange: (provider: ProviderName) => void;
  model: string;
  onModelChange: (model: string) => void;
  temperature: number;
  onTemperatureChange: (temperature: number) => void;
  systemPrompt: string;
  onSystemPromptChange: (prompt: string) => void;
}

export function SettingsSheet({
  isOpen,
  onToggle,
  provider,
  onProviderChange,
  model,
  onModelChange,
  temperature,
  onTemperatureChange,
  systemPrompt,
  onSystemPromptChange,
}: SettingsSheetProps) {
  const models = MODELS[provider] || MODELS.mock;

  return (
    <Sheet open={isOpen} onOpenChange={onToggle}>
      <SheetContent
        side="right"
        title="Chat Settings"
        className="flex w-[340px] flex-col border-green-800/30 bg-gradient-to-b from-slate-950 to-green-950 p-0 sm:w-[400px]"
      >
        <SheetHeader className="shrink-0 border-b border-green-800/30 px-6 py-5">
          <SheetTitle className="flex items-center gap-3 text-lg text-green-50">
            <div className="flex size-9 items-center justify-center rounded-lg bg-gradient-to-br from-green-500/20 to-emerald-500/20 ring-1 ring-green-500/30">
              <Settings className="size-5 text-green-400" />
            </div>
            Chat Settings
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1">
          <div className="flex flex-col gap-8 px-6 py-6">
            {/* Provider Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-green-200">AI Provider</Label>
              <Select value={provider} onValueChange={(v) => onProviderChange(v as ProviderName)}>
                <SelectTrigger className="h-11 border-green-700/50 bg-green-900/30 text-green-50 focus:ring-green-500">
                  <SelectValue placeholder="Select provider" />
                </SelectTrigger>
                <SelectContent className="border-green-700/50 bg-slate-900">
                  {PROVIDERS.map((p) => (
                    <SelectItem
                      key={p.value}
                      value={p.value}
                      className="text-green-50 focus:bg-green-800/50 focus:text-green-50"
                    >
                      <div className="flex flex-col py-0.5">
                        <span className="font-medium">{p.label}</span>
                        <span className="text-xs text-green-400/70">{p.description}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Model Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-green-200">Model</Label>
              <Select value={model} onValueChange={onModelChange}>
                <SelectTrigger className="h-11 border-green-700/50 bg-green-900/30 text-green-50 focus:ring-green-500">
                  <SelectValue placeholder="Select model" />
                </SelectTrigger>
                <SelectContent className="border-green-700/50 bg-slate-900">
                  {models.map((m) => (
                    <SelectItem
                      key={m}
                      value={m}
                      className="text-green-50 focus:bg-green-800/50 focus:text-green-50"
                    >
                      {m}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Separator className="bg-green-800/30" />

            {/* Temperature */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-green-200">Temperature</Label>
                <span className="flex items-center gap-1.5 rounded-lg bg-green-800/30 px-3 py-1.5 text-sm font-mono text-green-300">
                  <Sparkles className="size-3.5" />
                  {temperature.toFixed(1)}
                </span>
              </div>
              <Slider
                value={[temperature]}
                onValueChange={([v]) => onTemperatureChange(v)}
                min={0}
                max={1}
                step={0.1}
                className="[&_[role=slider]]:bg-green-500 [&_[role=slider]]:border-green-400 [&_.bg-primary]:bg-green-600"
              />
              <div className="flex justify-between text-xs text-green-500/70">
                <span>Precise</span>
                <span>Balanced</span>
                <span>Creative</span>
              </div>
            </div>

            <Separator className="bg-green-800/30" />

            {/* System Prompt */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-green-200">System Prompt</Label>
              <Textarea
                value={systemPrompt}
                onChange={(e) => onSystemPromptChange(e.target.value)}
                placeholder="Give the AI a persona or specific instructions..."
                className="min-h-[140px] resize-none border-green-700/50 bg-green-900/30 text-green-50 placeholder:text-green-600/50 focus-visible:ring-green-500"
              />
              <p className="text-xs text-green-500/70">
                Optional. Customize how the AI responds to your messages.
              </p>
            </div>
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="shrink-0 border-t border-green-800/30 bg-slate-950/80 p-5 backdrop-blur-sm">
          <Button
            onClick={onToggle}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 py-5 text-white shadow-lg shadow-green-600/25 hover:from-green-500 hover:to-emerald-500"
          >
            Done
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function SettingsButton({ onClick }: { onClick: () => void }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className="text-green-600 hover:bg-green-100 hover:text-green-700 dark:text-green-400 dark:hover:bg-green-900/50 dark:hover:text-green-300"
    >
      <Settings className="size-5" />
      <span className="sr-only">Open settings</span>
    </Button>
  );
}
