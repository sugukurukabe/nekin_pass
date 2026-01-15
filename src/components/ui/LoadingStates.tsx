'use client';

import { ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

// スケルトンローディングの強化版
interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular' | 'heading' | 'paragraph';
  width?: number | string;
  height?: number | string;
  lines?: number;
}

export function Skeleton({
  className,
  variant = 'text',
  width,
  height,
  lines = 1,
}: SkeletonProps) {
  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
    heading: 'h-8 rounded',
    paragraph: 'h-4 rounded',
  };

  if (variant === 'paragraph' && lines > 1) {
    return (
      <div className={cn('space-y-2', className)}>
        {Array.from({ length: lines }).map((_, i) => (
          <div key={i} className={cn('h-4 rounded', i === lines - 1 && 'w-3/4')} />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'bg-gray-200 animate-pulse',
        variants[variant],
        className
      )}
      style={{ width, height }}
    />
  );
}

// カード用スケルトン
export function CardSkeleton({
  showHeader = true,
  showContent = true,
  showFooter = true,
  lines = 3,
}: {
  showHeader?: boolean;
  showContent?: boolean;
  showFooter?: boolean;
  lines?: number;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 animate-pulse">
      {showHeader && (
        <div className="flex items-start gap-3 mb-4">
          <Skeleton variant="circular" width={40} height={40} />
          <div className="flex-1">
            <Skeleton width="60%" height={16} className="mb-2" />
            <Skeleton width="40%" height={12} />
          </div>
        </div>
      )}
      {showContent && (
        <div className="space-y-2 mb-4">
          <Skeleton width="100%" height={60} />
          {Array.from({ length: lines - 1 }).map((_, i) => (
            <Skeleton key={i} width="100%" height={14} />
          ))}
        </div>
      )}
      {showFooter && (
        <div className="flex gap-2">
          <Skeleton width={80} height={36} />
          <Skeleton width={80} height={36} />
        </div>
      )}
    </div>
  );
}

// リスト用スケルトン
export function ListSkeleton({
  count = 3,
  showAvatar = true,
}: {
  count?: number;
  showAvatar?: boolean;
}) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-lg border border-gray-200 p-4 animate-pulse"
        >
          <div className="flex items-center gap-3">
            {showAvatar && (
              <Skeleton variant="circular" width={36} height={36} />
            )}
            <div className="flex-1">
              <Skeleton width="70%" height={14} className="mb-2" />
              <Skeleton width="50%" height={12} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ページローディング
interface PageLoaderProps {
  message?: string;
  className?: string;
}

export function PageLoader({ message = '読み込み中...', className }: PageLoaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center min-h-[50vh] gap-4',
        className
      )}
      role="status"
      aria-live="polite"
      aria-label="読み込み中"
    >
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-200 rounded-full" />
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-nenkin border-t-transparent rounded-full animate-spin" />
      </div>
      <div className="text-center">
        <p className="text-gray-600 font-medium">{message}</p>
        <p className="text-sm text-gray-400 mt-1">しばらくお待ちください</p>
      </div>
    </div>
  );
}

// インラインローディング
interface InlineLoaderProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function InlineLoader({ size = 'md', className }: InlineLoaderProps) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
  };

  return (
    <div
      className={cn(
        'inline-block border-nenkin border-t-transparent rounded-full animate-spin',
        sizes[size],
        className
      )}
      role="status"
      aria-hidden="true"
    />
  );
}

// ボタンローディング
interface ButtonLoaderProps {
  className?: string;
}

export function ButtonLoader({ className }: ButtonLoaderProps) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <InlineLoader size="sm" />
      <span>処理中...</span>
    </span>
  );
}

// エラー状態の再読み込み
interface ErrorRetryProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export function ErrorRetry({
  title = 'エラーが発生しました',
  message,
  onRetry,
  retryLabel = '再試行',
  className,
}: ErrorRetryProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-12 text-center',
        className
      )}
      role="alert"
    >
      <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
        <span className="text-3xl">⚠️</span>
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">{title}</h3>
      <p className="text-sm text-gray-600 max-w-sm mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-nenkin text-white rounded-lg hover:bg-nenkin-dark transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          {retryLabel}
        </button>
      )}
    </div>
  );
}

// 空の状態の強化版
interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EnhancedEmptyState({
  icon = '📭',
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-12 text-center',
        className
      )}
    >
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        <span className="text-3xl">{icon}</span>
      </div>
      <h3 className="font-bold text-gray-800 text-lg mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-600 max-w-sm mb-6">{description}</p>
      )}
      {action && (
        <button
          onClick={action.onClick}
          className="inline-flex items-center gap-2 px-4 py-2 bg-nenkin text-white rounded-lg hover:bg-nenkin-dark transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
