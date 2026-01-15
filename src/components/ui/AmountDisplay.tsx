'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';

interface AmountDisplayProps {
  amount: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'default' | 'nenkin' | 'green' | 'orange' | 'gray';
  showCurrency?: boolean;
  animate?: boolean;
  className?: string;
}

export function AmountDisplay({
  amount,
  label,
  size = 'md',
  color = 'default',
  showCurrency = true,
  animate = false,
  className,
}: AmountDisplayProps) {
  const sizeStyles = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };

  const colorStyles = {
    default: 'text-nenkin',
    nenkin: 'text-nenkin',
    green: 'text-green-600',
    orange: 'text-orange-600',
    gray: 'text-gray-600',
  };

  return (
    <div className={cn('flex flex-col', className)}>
      {label && <span className="text-sm text-gray-500">{label}</span>}
      <span
        className={cn(
          'font-bold stat-number',
          sizeStyles[size],
          colorStyles[color],
          animate && 'animate-count-up'
        )}
      >
        {showCurrency ? formatCurrency(amount) : amount.toLocaleString()}
      </span>
    </div>
  );
}

// 金额卡片
interface AmountCardProps {
  amount: number;
  label: string;
  sublabel?: string;
  icon?: ReactNode;
  color?: 'nenkin' | 'green' | 'orange';
  className?: string;
}

export function AmountCard({
  amount,
  label,
  sublabel,
  icon = '💴',
  color = 'nenkin',
  className,
}: AmountCardProps) {
  const colorStyles = {
    nenkin: 'bg-gradient-to-b from-[#f0f7ff] to-[#e6f0fa] border-[#b3d4f7]',
    green: 'bg-gradient-to-b from-[#f0fff4] to-[#e6ffed] border-[#a3e6a3]',
    orange: 'bg-gradient-to-b from-[#fff7ed] to-[#ffeed6] border-[#f7c9a3]',
  };

  return (
    <div
      className={cn(
        'rounded-xl p-4 border bg-white',
        colorStyles[color],
        className
      )}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{icon}</span>
        <span className="text-sm text-gray-600">{label}</span>
      </div>
      <div className="text-3xl font-bold text-gray-800 stat-number">
        {formatCurrency(amount)}
      </div>
      {sublabel && <p className="text-xs text-gray-500 mt-1">{sublabel}</p>}
    </div>
  );
}

// 金额详情（明细）
interface AmountDetailProps {
  items: { label: string; amount: number }[];
  total: number;
  className?: string;
}

export function AmountDetail({ items, total, className }: AmountDetailProps) {
  return (
    <div className={cn('bg-gray-50 rounded-lg p-4', className)}>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span className="text-gray-600">{item.label}</span>
            <span className="text-gray-800 font-medium">
              {formatCurrency(item.amount)}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between">
        <span className="font-bold text-gray-800">合計</span>
        <span className="font-bold text-nenkin text-lg">
          {formatCurrency(total)}
        </span>
      </div>
    </div>
  );
}
