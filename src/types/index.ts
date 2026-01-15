// =====================
// 資格確認関連
// =====================

export type EligibilityQuestionId = 
  | 'nationality'
  | 'months'
  | 'disability'
  | 'residence'
  | 'deadline';

export type MonthsOption = '<6' | '6-60' | '60-120' | '>120';
export type ResidenceOption = 'leaving' | 'staying' | 'left';

export interface EligibilityAnswer {
  nationality?: boolean;
  months?: MonthsOption;
  disability?: boolean;
  residence?: ResidenceOption;
  deadline?: boolean;
}

export interface EligibilityResult {
  eligible: boolean;
  failReason?: string;
  estimatedAmount?: number;
}

// =====================
// ユーザージャーニー
// =====================

export type JourneyType = 'intern' | 'ssw' | 'left' | 'longterm' | 'other';

// =====================
// 書類準備
// =====================

export type DocumentId = 
  | 'info'
  | 'income'
  | 'passport'
  | 'pensionBook'
  | 'bank'
  | 'residence';

export interface DocumentItem {
  id: DocumentId;
  titleKey: string;
  icon: string;
  type: 'form' | 'upload';
  optional?: boolean;
}

export interface DocumentStatus {
  [key: string]: boolean;
}

// =====================
// ユーザー
// =====================

export interface User {
  id: string;
  email: string;
  name?: string;
  locale: string;
  createdAt: Date;
}

// =====================
// 申請
// =====================

export type ApplicationStatus = 
  | 'draft'           // 下書き
  | 'documents_ready' // 書類準備完了
  | 'mailed'          // 郵送済み
  | 'reviewing'       // 審査中
  | 'approved'        // 承認
  | 'paid'            // 入金完了
  | 'rejected';       // 却下

export interface Application {
  id: string;
  userId: string;
  status: ApplicationStatus;
  journeyType: JourneyType;
  eligibilityAnswers: EligibilityAnswer;
  estimatedAmount: number;
  documents: DocumentStatus;
  mailedAt?: Date;
  approvedAt?: Date;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// =====================
// 支払い
// =====================

export interface Payment {
  id: string;
  applicationId: string;
  amount: number;
  currency: 'JPY';
  status: 'pending' | 'completed' | 'failed';
  stripeSessionId?: string;
  createdAt: Date;
}

// =====================
// 言語
// =====================

export type Locale = 
  | 'ja' | 'en' | 'vi' | 'id' | 'tl' 
  | 'zh' | 'my' | 'ne' | 'km' | 'th' 
  | 'mn' | 'pt' | 'es' | 'ko';

export interface LanguageInfo {
  code: Locale;
  name: string;
  flag: string;
  greeting: string;
}

// =====================
// 統計
// =====================

export interface Stats {
  totalApplications: number;
  totalAmountRecovered: number;
  approvalRate: number;
  averageAmount: number;
}

// =====================
// 利用者の声
// =====================

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  flag: string;
  visaType: string;
  years: number;
  quote: string;
  amount: number;
}

// =====================
// API レスポンス
// =====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

// =====================
// 計算関連
// =====================

export interface PensionCalculation {
  pensionType: 'kosei' | 'kokumin' | 'both';
  monthlyIncome: number;
  months: number;
  grossAmount: number;
  taxWithholding: number;
  netAmount: number;
}

// 定数
export const MAX_PENSION_MONTHS = 60; // 5年
export const MIN_PENSION_MONTHS = 6;
export const TAX_RATE = 0.2042; // 20.42%
export const KOSEI_PREMIUM_RATE = 0.183; // 18.3%
export const KOKUMIN_MONTHLY_AMOUNT = 16980; // 2024年度
export const MAILING_SERVICE_PRICE = 3000; // ¥3,000
export const DEADLINE_DAYS = 730; // 2年 = 730日
