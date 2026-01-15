'use client';

import { useState, useCallback } from 'react';
import { useForm, Controller, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, AlertCircle, CheckCircle, Info } from 'lucide-react';
import { Input } from './Input';
import { Label, FormField } from './FormField';
import { Alert } from './Alert';
import { cn } from '@/lib/utils';

// 強化された入力フィールド
interface EnhancedInputProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'password' | 'tel' | 'number';
  placeholder?: string;
  required?: boolean;
  validation?: z.ZodTypeAny;
  showStrengthIndicator?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  onChange?: (value: string) => void;
}

export function EnhancedInput({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
  validation,
  showStrengthIndicator = false,
  leftIcon,
  className,
  onChange,
}: EnhancedInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  // バリデーションスキーマの構築
  let schema;
  if (validation) {
    schema = z.object({ [name]: required ? (validation as any).min ? (validation as any).min(1) : validation : validation });
  } else {
    schema = z.object({
      [name]: required
        ? z.string().min(1, '入力してください')
        : z.string().optional(),
    });
  }

  const {
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const value = watch(name);
  const error = errors[name]?.message as string | undefined;

  // パスワード強度チェック
  const getPasswordStrength = useCallback((val: string) => {
    if (!val) return { score: 0, label: '', color: '' };

    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val)) score++;
    if (/[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    const levels = [
      { score: 0, label: '', color: '' },
      { score: 1, label: '弱い', color: 'bg-red-500' },
      { score: 2, label: '普通', color: 'bg-yellow-500' },
      { score: 3, label: '強い', color: 'bg-green-400' },
      { score: 4, label: '非常に強い', color: 'bg-green-500' },
      { score: 5, label: '最強', color: 'bg-green-600' },
    ];

    return levels[Math.min(score, 5)];
  }, []);

  const strength = getPasswordStrength(value as string);

  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className={className}>
          <Label htmlFor={name} required={required}>
            {label}
          </Label>
          <div className="relative">
            <Input
              {...field}
              id={name}
              type={inputType}
              placeholder={placeholder}
              leftIcon={leftIcon}
              error={error}
              disabled={isSubmitting}
              onChange={(e) => {
                field.onChange(e);
                onChange?.(e.target.value);
              }}
              className={cn(
                'pr-10',
                error && 'border-red-300 focus:ring-red-200'
              )}
            />
            {type === 'password' && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPassword ? 'パスワードを隠す' : 'パスワードを表示'}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            )}
          </div>

          {/* パスワード強度インジケーター */}
          {showStrengthIndicator && type === 'password' && value && (
            <div className="mt-2">
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className={cn(
                      'h-1 flex-1 rounded transition-colors',
                      i <= strength.score ? strength.color : 'bg-gray-200'
                    )}
                  />
                ))}
              </div>
              <p className={cn('text-xs', strength.color.replace('bg-', 'text-'))}>
                {strength.label}
              </p>
            </div>
          )}
        </div>
      )}
    />
  );
}

// フォームバリデーションサマリー
interface ValidationSummaryProps {
  errors: Record<string, string | undefined>;
  className?: string;
}

export function ValidationSummary({ errors, className }: ValidationSummaryProps) {
  const errorEntries = Object.entries(errors).filter(([, error]) => error);

  if (errorEntries.length === 0) return null;

  return (
    <Alert type="error" className={className}>
      <div className="flex items-start gap-2">
        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-medium mb-1">
            入力内容を確認してください ({errorEntries.length}件のエラー)
          </p>
          <ul className="list-disc list-inside text-sm space-y-1">
            {errorEntries.map(([name, error]) => (
              <li key={name}>{error}</li>
            ))}
          </ul>
        </div>
      </div>
    </Alert>
  );
}

// インラインエラー表示
interface InlineErrorProps {
  error?: string;
  showSuccess?: boolean;
  successMessage?: string;
  className?: string;
}

export function InlineError({
  error,
  showSuccess = false,
  successMessage,
  className,
}: InlineErrorProps) {
  if (!error && !showSuccess) return null;

  if (showSuccess && successMessage) {
    return (
      <div className={cn('flex items-center gap-1 text-sm text-green-600', className)}>
        <CheckCircle className="w-4 h-4" />
        <span>{successMessage}</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className={cn('flex items-center gap-1 text-sm text-red-600', className)}>
        <AlertCircle className="w-4 h-4" />
        <span>{error}</span>
      </div>
    );
  }

  return null;
}

// ヘルプトチップ
interface HelpTipProps {
  tip: string;
  className?: string;
}

export function HelpTip({ tip, className }: HelpTipProps) {
  return (
    <div className={cn('flex items-start gap-1.5 text-sm text-gray-500', className)}>
      <Info className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
      <span>{tip}</span>
    </div>
  );
}

// 文字数カウンター
interface CharCounterProps {
  current: number;
  min?: number;
  max: number;
  className?: string;
}

export function CharCounter({ current, min = 0, max, className }: CharCounterProps) {
  const isValid = current >= min && current <= max;
  const percentage = (current / max) * 100;

  return (
    <div className={cn('flex items-center gap-2 text-xs', className)}>
      <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={cn(
            'h-full transition-all',
            isValid ? 'bg-green-500' : 'bg-red-500'
          )}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <span className={isValid ? 'text-gray-500' : 'text-red-500'}>
        {current}/{max}
      </span>
    </div>
  );
}
