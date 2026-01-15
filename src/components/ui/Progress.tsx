'use client';

import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'nenkin' | 'green' | 'orange' | 'red';
  showLabel?: boolean;
  className?: string;
}

export function ProgressBar({
  value,
  max = 100,
  size = 'md',
  color = 'nenkin',
  showLabel = false,
  className,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const colorStyles = {
    nenkin: 'bg-nenkin',
    green: 'bg-green-500',
    orange: 'bg-orange-500',
    red: 'bg-red-500',
  };

  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-600">進捗</span>
          <span className="text-sm font-medium text-gray-800">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={cn('w-full bg-gray-100 rounded-full overflow-hidden', sizeStyles[size])}>
        <div
          className={cn('h-full rounded-full transition-all duration-500', colorStyles[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

interface ProgressDotsProps {
  total: number;
  current: number;
  labels?: string[];
  className?: string;
}

export function ProgressDots({
  total,
  current,
  labels,
  className,
}: ProgressDotsProps) {
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {Array.from({ length: total }).map((_, index) => {
        const isCompleted = index < current;
        const isCurrent = index === current;
        const isPending = index > current;

        return (
          <div key={index} className="flex items-center">
            {/* _CONNECTOR（線） */}
            {index > 0 && (
              <div
                className={cn(
                  'w-8 h-0.5 mx-1',
                  isCompleted ? 'bg-nenkin' : 'bg-gray-200'
                )}
              />
            )}

            {/* ドット部分 */}
            <div
              className={cn(
                'step-dot',
                isCompleted && 'step-dot-done',
                isCurrent && 'step-dot-active',
                isPending && 'step-dot-pending'
              )}
            >
              {isCompleted ? '✓' : index + 1}
            </div>

            {/* ラベル（ある場合） */}
            {labels && labels[index] && (
              <span
                className={cn(
                  'ml-2 text-xs whitespace-nowrap',
                  isCurrent ? 'text-nenkin font-medium' : 'text-gray-500'
                )}
              >
                {labels[index]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
