'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
  description?: string;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, description, className, checked, ...props }, ref) => {
    return (
      <label className={cn('flex items-start gap-3 cursor-pointer', className)}>
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            type="checkbox"
            ref={ref}
            checked={checked}
            className="sr-only"
            {...props}
          />
          <div
            className={cn(
              'w-5 h-5 rounded border-2 flex items-center justify-center transition-all',
              checked
                ? 'border-nenkin bg-nenkin'
                : 'border-gray-300 bg-white hover:border-gray-400'
            )}
          >
            {checked && <Check className="w-3 h-3 text-white" />}
          </div>
        </div>
        <div>
          <span className={cn('text-sm', checked ? 'text-gray-800' : 'text-gray-700')}>
            {label}
          </span>
          {description && (
            <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          )}
        </div>
      </label>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export { Checkbox };

// チェックリスト（複数チェックボックス）
interface CheckboxListProps {
  name: string;
  value: string[];
  onChange: (value: string[]) => void;
  options: { value: string; label: string; description?: string }[];
  className?: string;
}

export function CheckboxList({
  name,
  value,
  onChange,
  options,
  className,
}: CheckboxListProps) {
  const handleToggle = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter((v) => v !== optionValue)
      : [...value, optionValue];
    onChange(newValue);
  };

  return (
    <div className={cn('space-y-3', className)}>
      {options.map((option) => (
        <Checkbox
          key={option.value}
          name={`${name}-${option.value}`}
          label={option.label}
          description={option.description}
          checked={value.includes(option.value)}
          onChange={() => handleToggle(option.value)}
        />
      ))}
    </div>
  );
}
