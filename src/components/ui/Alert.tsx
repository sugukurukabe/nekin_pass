'use client';

import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './Button';

interface AlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: ReactNode;
  className?: string;
  onClose?: () => void;
}

export function Alert({
  type,
  title,
  children,
  className,
  onClose,
}: AlertProps) {
  const styles = {
    info: {
      container: 'bg-blue-50 border-blue-200 border-l-4 border-l-blue-500',
      icon: 'ℹ️',
      iconColor: 'text-blue-500',
    },
    success: {
      container: 'bg-green-50 border-green-200 border-l-4 border-l-green-500',
      icon: '✓',
      iconColor: 'text-green-500',
    },
    warning: {
      container: 'bg-yellow-50 border-yellow-200 border-l-4 border-l-yellow-500',
      icon: '⚠️',
      iconColor: 'text-yellow-500',
    },
    error: {
      container: 'bg-red-50 border-red-200 border-l-4 border-l-red-500',
      icon: '✕',
      iconColor: 'text-red-500',
    },
  };

  const style = styles[type];

  return (
    <div className={cn('rounded-lg p-4', style.container, className)}>
      <div className="flex items-start gap-3">
        <div className={cn('text-xl flex-shrink-0 mt-0.5', style.iconColor)}>
          {style.icon}
        </div>
        <div className="flex-1">
          {title && (
            <div className="font-bold text-gray-800 text-sm mb-1">
              {title}
            </div>
          )}
          <div className="text-sm text-gray-700 leading-relaxed">
            {children}
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 p-1 hover:bg-black/5 rounded"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>
    </div>
  );
}

// シンプルなバナー用Alert
interface BannerAlertProps {
  type: 'info' | 'success' | 'warning' | 'error';
  children: ReactNode;
  className?: string;
}

export function BannerAlert({ type, children, className }: BannerAlertProps) {
  const styles = {
    info: 'bg-blue-50 text-blue-800 border-b border-blue-100',
    success: 'bg-green-50 text-green-800 border-b border-green-100',
    warning: 'bg-yellow-50 text-yellow-800 border-b border-yellow-100',
    error: 'bg-red-50 text-red-800 border-b border-red-100',
  };

  return (
    <div className={cn('px-4 py-3', styles[type], className)}>
      <div className="max-w-lg mx-auto text-sm">{children}</div>
    </div>
  );
}

// 重要な情報用のコールアウト
interface CalloutProps {
  icon?: ReactNode;
  title: string;
  children: ReactNode;
  variant?: 'default' | 'important';
  className?: string;
}

export function Callout({
  icon = '💡',
  title,
  children,
  variant = 'default',
  className,
}: CalloutProps) {
  return (
    <div
      className={cn(
        'rounded-xl p-4 my-4',
        variant === 'important'
          ? 'bg-orange-50 border-2 border-orange-200'
          : 'bg-gray-50 border border-gray-200',
        className
      )}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0">{icon}</span>
        <div>
          <div className="font-bold text-gray-800 text-sm mb-1">{title}</div>
          <div className="text-sm text-gray-600 leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
}
