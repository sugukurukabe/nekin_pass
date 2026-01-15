'use client';

import { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  AlertCircle,
  Calendar,
  User,
  Building,
  FileText,
  CreditCard,
  Landmark,
  AlertTriangle,
  Smartphone,
} from 'lucide-react';
import {
  Button,
  Card,
  CardHeader,
  CardBody,
  ProgressBar,
  Alert,
  RadioGroup,
  Input,
  AmountDisplay,
  Modal,
  HelpTip,
  InlineError,
} from '@/components/ui';
import { formatCurrency, calculatePension, cn } from '@/lib/utils';
import { type Locale } from '@/i18n';

// 強化されたフォームスキーマ（銀行口座要件を強化）
const eligibilitySchema = z
  .object({
    // ステップ1: 基本情報
    name: z.string().min(1, 'お名前を入力してください'),
    nameKana: z.string().optional(),
    birthDate: z.string().min(1, '生年月日を入力してください'),
    nationality: z.enum(['yes', 'no']),
    passportNumber: z.string().optional(),

    // ステップ2: 在留情報
    residenceStatus: z.enum([
      'skill_specified',
      'technical_intern',
      'student',
      'work_planning',
      'engineer',
      'highly_skilled',
      'business_manager',
      'other',
    ]),
    residencePeriod: z.enum([
      'lessThan6',
      '6to12',
      '12to24',
      '24to36',
      '36to60',
      'over60',
    ]),
    hasBlueCard: z.enum(['yes', 'no', 'unknown']),

    // ステップ3: 雇用・年金情報
    pensionType: z.enum(['kokumin', 'kyosai', 'both', 'unknown']),
    employmentStatus: z.enum(['employee', 'self_employed', 'unemployed']),
    employerName: z.string().optional(),
    lastWorkDate: z.string().optional(),

    // ステップ4: 出国情報
    departureStatus: z.enum(['already_left', 'will_leave', 'staying']),
    departureDate: z.string().optional(),
    reEntryPermit: z.enum(['yes', 'no', 'unknown']),
    intendToReturn: z.enum(['yes', 'no', 'unknown']),

    // ステップ5: 年金 受給歴
    receivedPension: z.enum(['yes', 'no']),
    pensionTypeReceived: z.string().optional(),

    // ステップ6: 銀行口座情報（要件を強化）
    hasJapaneseBank: z.enum(['yes', 'no']),
    bankName: z.string().optional(),
    branchName: z.string().optional(),
    accountType: z.enum(['ordinary', 'current', 'savings', 'unknown']).optional(),
    accountNumber: z.string().optional(),
    accountHolder: z.string().optional(),
    // 外国送金の追加情報
    foreignTransfer: z.enum(['yes', 'no']).optional(),
    swiftCode: z.string().optional(),
    bankAddress: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.departureStatus === 'already_left' && !data.departureDate) {
        return false;
      }
      return true;
    },
    {
      message: 'validation.departureDateRequired',
      path: ['departureDate'],
    }
  )
  .refine(
    (data) => {
      if (data.receivedPension === 'yes' && !data.pensionTypeReceived) {
        return false;
      }
      return true;
    },
    {
      message: 'validation.pensionTypeRequired',
      path: ['pensionTypeReceived'],
    }
  )
  .refine(
    (data) => {
      // 日本の銀行口座がある場合、必須フィールドチェック
      if (data.hasJapaneseBank === 'yes') {
        if (!data.bankName || data.bankName.trim().length === 0) {
          return false;
        }
        if (!data.branchName || data.branchName.trim().length === 0) {
          return false;
        }
        if (!data.accountNumber || data.accountNumber.trim().length === 0) {
          return false;
        }
        if (!data.accountHolder || data.accountHolder.trim().length === 0) {
          return false;
        }
      }
      return true;
    },
    {
      message: 'validation.bankInfoRequired',
      path: ['bankName'],
    }
  );

type EligibilityForm = z.infer<typeof eligibilitySchema>;

// ステップ定義
const steps = [
  {
    id: 'personal',
    icon: User,
    getTitle: (t: any) => t('steps.personal.title'),
    getDescription: (t: any) => t('steps.personal.description'),
    fields: ['name', 'nameKana', 'birthDate', 'nationality', 'passportNumber'],
  },
  {
    id: 'residence',
    icon: FileText,
    getTitle: (t: any) => t('steps.residence.title'),
    getDescription: (t: any) => t('steps.residence.description'),
    fields: ['residenceStatus', 'residencePeriod', 'hasBlueCard'],
  },
  {
    id: 'employment',
    icon: Building,
    getTitle: (t: any) => t('steps.employment.title'),
    getDescription: (t: any) => t('steps.employment.description'),
    fields: ['pensionType', 'employmentStatus', 'employerName', 'lastWorkDate'],
  },
  {
    id: 'departure',
    icon: Calendar,
    getTitle: (t: any) => t('steps.departure.title'),
    getDescription: (t: any) => t('steps.departure.description'),
    fields: ['departureStatus', 'departureDate', 'reEntryPermit', 'intendToReturn'],
  },
  {
    id: 'pensionHistory',
    icon: CreditCard,
    getTitle: (t: any) => t('steps.pensionHistory.title'),
    getDescription: (t: any) => t('steps.pensionHistory.description'),
    fields: ['receivedPension', 'pensionTypeReceived'],
  },
  {
    id: 'bank',
    icon: Landmark,
    getTitle: (t: any) => t('steps.bank.title'),
    getDescription: (t: any) => t('steps.bank.description'),
    fields: [
      'hasJapaneseBank',
      'bankName',
      'branchName',
      'accountType',
      'accountNumber',
      'accountHolder',
    ],
  },
];

export function EligibilityForm() {
  const t = useTranslations('eligibility');
  const locale = useLocale() as Locale;
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [eligibilityResult, setEligibilityResult] = useState<{
    eligible: boolean;
    reason?: string;
    estimatedAmount?: number;
    months?: number;
    warnings?: string[];
  } | null>(null);

  // ホームに戻るボタン
  const handleBackToHome = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push(`/${locale}`);
    }
  };

  // 初期値
  const defaultValues: Partial<EligibilityForm> = {
    nationality: 'no',
    residenceStatus: 'skill_specified',
    residencePeriod: '6to12',
    hasBlueCard: 'unknown',
    pensionType: 'kokumin',
    employmentStatus: 'employee',
    departureStatus: 'will_leave',
    reEntryPermit: 'unknown',
    intendToReturn: 'unknown',
    receivedPension: 'no',
    hasJapaneseBank: 'yes',
    accountType: 'savings',
  };

  const {
    control,
    watch,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<EligibilityForm>({
    resolver: zodResolver(eligibilitySchema),
    defaultValues,
    mode: 'onChange',
  });

  const formValues = watch();
  const currentStepData = steps[currentStep];

  // 資格判定ロジック（拡張版）
  const checkEligibility = useCallback((): {
    eligible: boolean;
    reason?: string;
    estimatedAmount?: number;
    months?: number;
    warnings?: string[];
  } => {
    const warnings: string[] = [];

    // 日本国籍チェック
    if (formValues.nationality === 'yes') {
      return { eligible: false, reason: t('nationality.fail') };
    }

    // 在留期間チェック
    const periodMap: Record<string, number> = {
      lessThan6: 3,
      '6to12': 9,
      '12to24': 18,
      '24to36': 30,
      '36to60': 48,
      over60: 72,
    };
    const months = periodMap[formValues.residencePeriod] || 0;

    if (months < 6) {
      return { eligible: false, reason: t('months.failLess') };
    }

    if (months > 120) {
      return { eligible: false, reason: t('months.failMore') };
    }

    // 障害年金を受けたことがある場合
    if (formValues.receivedPension === 'yes') {
      warnings.push(t('pensionHistory.warning'));
    }

    // 出国済みの場合、2年以内かチェック
    if (
      formValues.departureStatus === 'already_left' &&
      formValues.departureDate
    ) {
      const departureDate = new Date(formValues.departureDate);
      const daysSinceDeparture = Math.floor(
        (Date.now() - departureDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (daysSinceDeparture > 730) {
        return { eligible: false, reason: t('deadline.fail') };
      }
    }

    // 日本に滞在中・再入国予定がある場合
    if (formValues.departureStatus === 'staying') {
      return { eligible: false, reason: t('residence.fail') };
    }

    // 銀行口座警告
    if (formValues.hasJapaneseBank === 'no') {
      warnings.push(t('bank.foreignTransferWarning'));
    }

    // 予想受取額を計算
    const pensionType: 'kosei' | 'kokumin' | 'both' =
      formValues.pensionType === 'both' ? 'kokumin' :
        formValues.pensionType === 'kokumin' ? 'kokumin' :
          'kosei'; // unknown or kyosai defaults to kosei
    const baseAmount =
      formValues.pensionType === 'both' ? 280000 : 200000;
    const estimatedAmount = calculatePension(
      pensionType,
      baseAmount,
      months * 12
    ).netAmount;

    return {
      eligible: true,
      estimatedAmount,
      months: months * 12,
      warnings: warnings.length > 0 ? warnings : undefined,
    };
  }, [formValues, t]);

  // 次のステップへ
  const handleNext = async () => {
    const fieldsToValidate = currentStepData.fields as (keyof EligibilityForm)[];
    const isValid = await trigger(fieldsToValidate);

    if (!isValid) {
      return;
    }

    const result = checkEligibility();

    if (currentStep === steps.length - 1) {
      setEligibilityResult(result);
      setShowResult(true);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  // 前のステップへ
  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // 結果画面へ進む
  const handleContinue = () => {
    router.push(`/${locale}/register`);
  };

  // 選択肢取得ヘルパー
  const getOptions = (fieldName: string) => {
    switch (fieldName) {
      case 'nationality':
        return [
          {
            value: 'yes',
            label: t('options.yes'),
            description: t('options.yesDesc'),
          },
          {
            value: 'no',
            label: t('options.no'),
            description: t('options.noDesc'),
          },
        ];
      case 'residenceStatus':
        return [
          { value: 'skill_specified', label: t('residenceStatus.skill_specified') },
          { value: 'technical_intern', label: t('residenceStatus.technical_intern') },
          { value: 'student', label: t('residenceStatus.student') },
          { value: 'work_planning', label: t('residenceStatus.work_planning') },
          { value: 'engineer', label: t('residenceStatus.engineer') },
          { value: 'highly_skilled', label: t('residenceStatus.highly_skilled') },
          { value: 'business_manager', label: t('residenceStatus.business_manager') },
          { value: 'other', label: t('residenceStatus.other') },
        ];
      case 'residencePeriod':
        return [
          { value: 'lessThan6', label: t('residencePeriod.lessThan6') },
          { value: '6to12', label: t('residencePeriod.6to12') },
          { value: '12to24', label: t('residencePeriod.12to24') },
          { value: '24to36', label: t('residencePeriod.24to36') },
          { value: '36to60', label: t('residencePeriod.36to60') },
          { value: 'over60', label: t('residencePeriod.over60') },
        ];
      case 'hasBlueCard':
        return [
          {
            value: 'yes',
            label: t('options.yes'),
            description: t('hasBlueCard.yesDesc'),
          },
          {
            value: 'no',
            label: t('options.no'),
            description: t('hasBlueCard.noDesc'),
          },
          { value: 'unknown', label: t('options.unknown') },
        ];
      case 'pensionType':
        return [
          { value: 'kokumin', label: t('pensionType.kokumin') },
          { value: 'kyosai', label: t('pensionType.kyosai') },
          { value: 'both', label: t('pensionType.both') },
          { value: 'unknown', label: t('options.unknown') },
        ];
      case 'employmentStatus':
        return [
          { value: 'employee', label: t('employmentStatus.employee') },
          { value: 'self_employed', label: t('employmentStatus.self_employed') },
          { value: 'unemployed', label: t('employmentStatus.unemployed') },
        ];
      case 'departureStatus':
        return [
          {
            value: 'already_left',
            label: t('departureStatus.already_left'),
            description: t('departureStatus.already_left_desc'),
          },
          {
            value: 'will_leave',
            label: t('departureStatus.will_leave'),
            description: t('departureStatus.will_leave_desc'),
          },
          {
            value: 'staying',
            label: t('departureStatus.staying'),
            description: t('departureStatus.staying_desc'),
          },
        ];
      case 'reEntryPermit':
        return [
          { value: 'yes', label: t('options.yes') },
          { value: 'no', label: t('options.no') },
          { value: 'unknown', label: t('options.unknown') },
        ];
      case 'intendToReturn':
        return [
          { value: 'yes', label: t('options.yes') },
          { value: 'no', label: t('options.no') },
          { value: 'unknown', label: t('options.unknown') },
        ];
      case 'receivedPension':
        return [
          {
            value: 'yes',
            label: t('options.yes'),
            description: t('receivedPension.yesDesc'),
          },
          {
            value: 'no',
            label: t('options.no'),
            description: t('receivedPension.noDesc'),
          },
        ];
      case 'hasJapaneseBank':
        return [
          {
            value: 'yes',
            label: t('options.yes'),
            description: t('hasJapaneseBank.yesDesc'),
          },
          {
            value: 'no',
            label: t('options.no'),
            description: t('hasJapaneseBank.noDesc'),
          },
        ];
      case 'accountType':
        return [
          { value: 'savings', label: t('accountType.savings') },
          { value: 'current', label: t('accountType.current') },
          { value: 'ordinary', label: t('accountType.ordinary') },
          { value: 'unknown', label: t('options.unknown') },
        ];
      default:
        return [];
    }
  };

  // 入力フィールドをレンダリング（モバイルフレンドリー版）
  const renderField = (fieldName: string) => {
    const error = errors[fieldName as keyof EligibilityForm];

    switch (fieldName) {
      case 'name':
        return (
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.name')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.namePlaceholder')}
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl transition-colors',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin focus:border-transparent',
                    'placeholder:text-gray-400',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
                <HelpTip tip={t('helpTip.name')} />
              </div>
            )}
          />
        );

      case 'nameKana':
        return (
          <Controller
            control={control}
            name="nameKana"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.nameKana')}
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.nameKanaPlaceholder')}
                  className="w-full px-4 py-3.5 text-base border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-nenkin"
                  onChange={field.onChange}
                  value={field.value || ''}
                />
              </div>
            )}
          />
        );

      case 'birthDate':
        return (
          <Controller
            control={control}
            name="birthDate"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.birthDate')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="date"
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
              </div>
            )}
          />
        );

      case 'passportNumber':
        return (
          <Controller
            control={control}
            name="passportNumber"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.passportNumber')}
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.passportNumberPlaceholder')}
                  className="w-full px-4 py-3.5 text-base border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-nenkin"
                  onChange={field.onChange}
                  value={field.value || ''}
                />
              </div>
            )}
          />
        );

      case 'employerName':
        return (
          <Controller
            control={control}
            name="employerName"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.employerName')}
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.employerNamePlaceholder')}
                  className="w-full px-4 py-3.5 text-base border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-nenkin"
                  onChange={field.onChange}
                  value={field.value || ''}
                />
              </div>
            )}
          />
        );

      case 'lastWorkDate':
        return (
          <Controller
            control={control}
            name="lastWorkDate"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.lastWorkDate')}
                </label>
                <input
                  {...field}
                  type="date"
                  className="w-full px-4 py-3.5 text-base border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-nenkin"
                  onChange={field.onChange}
                  value={field.value || ''}
                />
              </div>
            )}
          />
        );

      case 'departureDate':
        return (
          <Controller
            control={control}
            name="departureDate"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.departureDate')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="date"
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
              </div>
            )}
          />
        );

      case 'pensionTypeReceived':
        return (
          <Controller
            control={control}
            name="pensionTypeReceived"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.pensionTypeReceived')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.pensionTypeReceivedPlaceholder')}
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
              </div>
            )}
          />
        );

      case 'bankName':
        return (
          <Controller
            control={control}
            name="bankName"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.bankName')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.bankNamePlaceholder')}
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
              </div>
            )}
          />
        );

      case 'branchName':
        return (
          <Controller
            control={control}
            name="branchName"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.branchName')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.branchNamePlaceholder')}
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
              </div>
            )}
          />
        );

      case 'accountNumber':
        return (
          <Controller
            control={control}
            name="accountNumber"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.accountNumber')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.accountNumberPlaceholder')}
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl font-mono tracking-wide',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
                <HelpTip tip={t('helpTip.accountNumber')} />
              </div>
            )}
          />
        );

      case 'accountHolder':
        return (
          <Controller
            control={control}
            name="accountHolder"
            render={({ field }) => (
              <div className="mb-4">
                <label className="block font-medium text-gray-800 mb-2 text-base">
                  {t('field.accountHolder')} <span className="text-red-500">*</span>
                </label>
                <input
                  {...field}
                  type="text"
                  placeholder={t('field.accountHolderPlaceholder')}
                  className={cn(
                    'w-full px-4 py-3.5 text-base border rounded-xl',
                    'focus:outline-none focus:ring-2 focus:ring-nenkin',
                    error
                      ? 'border-red-300 bg-red-50'
                      : 'border-gray-200 bg-white'
                  )}
                  onChange={field.onChange}
                  value={field.value || ''}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-1.5 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
                <HelpTip tip={t('helpTip.accountHolder')} />
              </div>
            )}
          />
        );

      default:
        return (
          <Controller
            control={control}
            name={fieldName as any}
            render={({ field }) => (
              <div className="mb-2">
                <label className="block font-medium text-gray-700 mb-3 text-base">
                  {t(`field.${fieldName}`)}
                </label>
                <RadioGroup
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  options={getOptions(fieldName)}
                />
                {error && (
                  <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error.message}
                  </p>
                )}
              </div>
            )}
          />
        );
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* モバイルヘッダー */}
      <header className="bg-nenkin text-white px-4 py-4 sticky top-0 z-40">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={handleBackToHome}
            className="p-3 -ml-3 hover:bg-white/10 rounded-xl transition-colors touch-manipulation"
            aria-label="ホームに戻る"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-lg truncate">{t('title')}</h1>
            <p className="text-sm opacity-90">
              {t('stepIndicator', { current: currentStep + 1, total: steps.length })}
            </p>
          </div>
        </div>
      </header>

      {/* モバイル最適化進捗バー */}
      <div className="bg-white border-b shadow-sm px-4 py-3 sticky top-16 z-30">
        <div className="max-w-lg mx-auto">
          <ProgressBar value={progress} size="md" color="nenkin" />
          {/* ステップインジケーター（スクロール可能） */}
          <div className="flex justify-between mt-3 overflow-x-auto pb-1 scrollbar-hide">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.id}
                  className={cn(
                    'flex flex-col items-center gap-1 min-w-[48px]',
                    index <= currentStep ? 'text-nenkin' : 'text-gray-300'
                  )}
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                      index < currentStep
                        ? 'bg-nenkin text-white'
                        : index === currentStep
                          ? 'bg-nenkin text-white ring-4 ring-nenkin/20'
                          : 'bg-gray-100 text-gray-400'
                    )}
                  >
                    {index < currentStep ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      index + 1
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <main className="px-4 py-6 pb-32">
        <div className="max-w-lg mx-auto">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                {/* ステップカード */}
                <Card className="mb-4 shadow-sm">
                  <CardHeader className="pb-4 border-b">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-nenkin text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-lg">
                        {currentStep + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h2 className="font-bold text-xl text-gray-800">
                          {currentStepData.getTitle(t)}
                        </h2>
                        {currentStepData.getDescription(t) && (
                          <p className="text-sm text-gray-500 mt-1.5 leading-relaxed">
                            {currentStepData.getDescription(t)}
                          </p>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardBody className="pt-4 space-y-2">
                    {currentStepData.fields.map((fieldName) => (
                      <div key={fieldName}>{renderField(fieldName)}</div>
                    ))}

                    {/* ステップ別のヘルプチップ */}
                    {currentStep === 0 && (
                      <Alert type="info" className="mt-4">
                        <div className="flex gap-2">
                          <Smartphone className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                          <p className="text-sm">{t('helpTip.personal')}</p>
                        </div>
                      </Alert>
                    )}
                    {currentStep === 5 && (
                      <Alert type="warning" className="mt-4">
                        <div className="flex gap-2">
                          <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <p className="font-medium mb-1">{t('bank.requirementsTitle')}</p>
                            <ul className="list-disc list-inside space-y-1 text-gray-600">
                              <li>{t('bank.requirement1')}</li>
                              <li>{t('bank.requirement2')}</li>
                              <li>{t('bank.requirement3')}</li>
                            </ul>
                          </div>
                        </div>
                      </Alert>
                    )}
                  </CardBody>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {/* 結果カード */}
                <Card className="text-center shadow-lg">
                  <div className="mb-6 pt-4">
                    {eligibilityResult?.eligible ? (
                      <>
                        <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4 shadow-inner">
                          <Check className="w-12 h-12 text-green-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-green-700 mb-2">
                          {getResultTitle()}
                        </h2>
                        <p className="text-base text-gray-600 px-4">
                          {t('result.eligible.description')}
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4 shadow-inner">
                          <AlertCircle className="w-12 h-12 text-orange-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-orange-700 mb-2">
                          {getResultTitle()}
                        </h2>
                        <p className="text-base text-gray-600 px-4">
                          {eligibilityResult?.reason}
                        </p>
                      </>
                    )}
                  </div>

                  {/* 予想受取額 */}
                  {eligibilityResult?.eligible && eligibilityResult.estimatedAmount && (
                    <div className="bg-gradient-to-b from-[#f0f7ff] to-[#e6f0fa] rounded-2xl p-6 mb-6 mx-4 shadow-inner">
                      <p className="text-sm text-gray-600 mb-2">
                        {t('result.eligible.estimatedAmount')}
                      </p>
                      <AmountDisplay
                        amount={eligibilityResult.estimatedAmount}
                        size="xl"
                        color="green"
                        className="justify-center"
                      />
                      <p className="text-sm text-gray-500 mt-3">
                        {t('result.eligible.amountNote', {
                          months: eligibilityResult.months,
                        })}
                      </p>
                    </div>
                  )}

                  {/* 警告メッセージ */}
                  {eligibilityResult?.warnings &&
                    eligibilityResult.warnings.length > 0 && (
                      <Alert type="warning" className="mx-4 mb-6 text-left">
                        <p className="font-medium mb-2">{t('warnings.title')}</p>
                        <ul className="list-disc list-inside text-sm space-y-1">
                          {eligibilityResult.warnings.map((warning, i) => (
                            <li key={i}>{warning}</li>
                          ))}
                        </ul>
                      </Alert>
                    )}

                  {/* 次のアクション */}
                  {eligibilityResult?.eligible ? (
                    <div className="px-4 pb-4">
                      <Button
                        variant="nenkin"
                        size="xl"
                        className="w-full shadow-lg"
                        onClick={handleContinue}
                      >
                        {t('result.eligible.cta')}
                      </Button>
                    </div>
                  ) : (
                    <div className="px-4 pb-4 space-y-3">
                      <Alert type="info" className="text-left">
                        <p className="text-sm">{t('result.notEligible.tip')}</p>
                      </Alert>
                      <Button
                        variant="outline"
                        size="xl"
                        className="w-full"
                        onClick={handleBackToHome}
                      >
                        {t('result.notEligible.retry')}
                      </Button>
                    </div>
                  )}
                </Card>

                <p className="text-xs text-gray-400 text-center mt-6 px-4">
                  {t('disclaimer')}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ナビゲーションボタン（大きくタッチしやすい配置） */}
          {!showResult && (
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t px-4 py-4 safe-area-pb z-50">
              <div className="max-w-lg mx-auto flex gap-3">
                <Button
                  variant="outline"
                  size="xl"
                  onClick={handlePreviousStep}
                  disabled={currentStep === 0}
                  className="flex-1 touch-manipulation"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  {t('back')}
                </Button>
                <Button
                  variant="nenkin"
                  size="xl"
                  onClick={handleNext}
                  className="flex-1 shadow-lg touch-manipulation"
                >
                  {currentStep === steps.length - 1
                    ? t('checkResult')
                    : t('next')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );

  // 結果画面のタイトル取得
  function getResultTitle() {
    if (!eligibilityResult) return '';
    if (eligibilityResult.eligible) {
      return t('result.eligible.title');
    }
    return t('result.notEligible.title');
  }
}
