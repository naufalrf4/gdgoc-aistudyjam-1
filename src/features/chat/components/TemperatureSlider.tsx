'use client';

import { Slider } from '@/components/ui/slider';

interface TemperatureSliderProps {
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

export function TemperatureSlider({ value, onChange, disabled }: TemperatureSliderProps) {
  return (
    <div className="w-full space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium">Temperature</label>
        <span className="text-sm font-mono text-muted-foreground">{value.toFixed(1)}</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(values) => onChange(values[0])}
        min={0}
        max={1}
        step={0.1}
        disabled={disabled}
        className="[&_[data-slot=slider-range]]:bg-green-500 [&_[data-slot=slider-thumb]]:border-green-500"
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Precise</span>
        <span>Creative</span>
      </div>
    </div>
  );
}
