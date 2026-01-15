'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface RadioGroupProps {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  options: { value: string; label: string; description?: string }[];
  className?: string;
  disabled?: boolean;
}

export function RadioGroup({
  name,
  value,
  onChange,
  options,
  className,
  disabled = false,
}: RadioGroupProps) {
  return (
    <div className={cn('space-y-3', className)}>
      {options.map((option) => {
        const isSelected = value === option.value;

        return (
          <label
            key={option.value}
            className={cn(
              'relative flex items-start gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all',
              isSelected
                ? 'border-nenkin bg-nenkin-50'
                : 'border-gray-200 bg-white hover:border-gray-300',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <div className="flex-shrink-0 mt-0.5">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={isSelected}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                className="sr-only"
              />
              <div
                className={cn(
                  'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                  isSelected ? 'border-nenkin bg-nenkin' : 'border-gray-300 bg-white'
                )}
              >
                {isSelected && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
            </div>
            <div className="flex-1">
              <div className={cn('font-medium', isSelected ? 'text-nenkin' : 'text-gray-800')}>
                {option.label}
              </div>
              {option.description && (
                <div className="text-sm text-gray-500 mt-0.5">{option.description}</div>
              )}
            </div>
            {isSelected && (
              <Check className="w-5 h-5 text-nenkin flex-shrink-0" />
            )}
          </label>
        );
      })}
    </div>
  );
}

// 横に並ぶラジオボタン（2〜3択用）
interface RadioGroupHorizontalProps {
  name: string;
  value?: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  className?: string;
}

export function RadioGroupHorizontal({
  name,
  value,
  onChange,
  options,
  className,
}: RadioGroupHorizontalProps) {
  return (
    <div className={cn('grid gap-2', className)}>
      {options.map((option) => {
        const isSelected = value === option.value;

        return (
          <label
            key={option.value}
            className={cn(
              'flex items-center justify-center gap-2 p-3 rounded-lg border-2 cursor-pointer transition-all',
              isSelected
                ? 'border-nenkin bg-nenkin text-white'
                : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={isSelected}
              onChange={(e) => onChange(e.target.value)}
              className="sr-only"
            />
            <span className="text-sm font-medium">{option.label}</span>
          </label>
        );
      })}
    </div>
  );
}
