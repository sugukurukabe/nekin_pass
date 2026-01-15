import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { 
  PensionCalculation, 
  MAX_PENSION_MONTHS, 
  TAX_RATE, 
  KOSEI_PREMIUM_RATE,
  KOKUMIN_MONTHLY_AMOUNT,
} from '@/types';

/**
 * Tailwind クラス名のマージ
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 金額フォーマット（3桁区切り）
 */
export function formatCurrency(amount: number, withSymbol = true): string {
  const formatted = amount.toLocaleString('ja-JP');
  return withSymbol ? `¥${formatted}` : formatted;
}

/**
 * 脱退一時金の計算
 */
export function calculatePension(
  pensionType: 'kosei' | 'kokumin' | 'both',
  monthlyIncome: number,
  months: number
): PensionCalculation {
  // 月数の上限は60ヶ月（5年）
  const cappedMonths = Math.min(months, MAX_PENSION_MONTHS);
  
  let grossAmount: number;
  
  if (pensionType === 'kokumin') {
    // 国民年金: 月額 × 1/2 × 月数
    grossAmount = KOKUMIN_MONTHLY_AMOUNT * 0.5 * cappedMonths;
  } else {
    // 厚生年金: 平均標準報酬額 × 保険料率 × 1/2 × 月数
    grossAmount = monthlyIncome * KOSEI_PREMIUM_RATE * 0.5 * cappedMonths;
  }
  
  // 税控除（20.42%）
  const taxWithholding = Math.round(grossAmount * TAX_RATE);
  const netAmount = Math.round(grossAmount - taxWithholding);
  
  return {
    pensionType,
    monthlyIncome,
    months: cappedMonths,
    grossAmount: Math.round(grossAmount),
    taxWithholding,
    netAmount,
  };
}

/**
 * 日数から「約○日」形式に変換
 */
export function formatDaysRemaining(days: number): string {
  if (days <= 0) return '期限切れ';
  if (days < 30) return `${days}日`;
  if (days < 365) return `約${Math.floor(days / 30)}ヶ月`;
  return `約${(days / 365).toFixed(1)}年`;
}

/**
 * 出国日から残り日数を計算
 */
export function calculateDaysRemaining(departureDate: Date): number {
  const deadline = new Date(departureDate);
  deadline.setFullYear(deadline.getFullYear() + 2); // 2年後
  const today = new Date();
  const diffTime = deadline.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * 進捗率の計算
 */
export function calculateProgress(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

/**
 * URLの検証
 */
export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * 遅延実行（アニメーション用）
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 数字のカウントアップアニメーション用
 */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
