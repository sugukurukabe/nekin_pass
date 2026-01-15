'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import { Button } from './Button';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  className?: string;
}

export function EmptyState({
  icon = '📭',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  const locale = useLocale();

  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-600 max-w-sm mb-6">{description}</p>
      )}
      {action && (
        <>
          {action.href ? (
            <Link href={`/${locale}${action.href}`}>
              <Button variant="nenkin">{action.label}</Button>
            </Link>
          ) : (
            <Button variant="nenkin" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </>
      )}
    </div>
  );
}

// エラー状態
interface ErrorStateProps {
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = 'エラーが発生しました',
  message,
  retryLabel = '再試行',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
        <span className="text-3xl">⚠️</span>
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600 max-w-sm mb-6">{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

// 成功状態
interface SuccessStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  className?: string;
}

export function SuccessState({
  icon = '✅',
  title,
  description,
  action,
  className,
}: SuccessStateProps) {
  const locale = useLocale();

  return (
    <div className={cn('flex flex-col items-center justify-center py-12 text-center', className)}>
      <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-600 max-w-sm mb-6">{description}</p>
      )}
      {action && (
        <>
          {action.href ? (
            <Link href={`/${locale}${action.href}`}>
              <Button variant="nenkin">{action.label}</Button>
            </Link>
          ) : (
            <Button variant="nenkin" onClick={action.onClick}>
              {action.label}
            </Button>
          )}
        </>
      )}
    </div>
  );
}
