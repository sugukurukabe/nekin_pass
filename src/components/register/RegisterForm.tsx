'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, User, ArrowRight, Check } from 'lucide-react';
import {
  Button,
  Card,
  Input,
  FormField,
  Alert,
  AmountCard,
} from '@/components/ui';
import { formatCurrency } from '@/lib/utils';
import { type Locale } from '@/i18n';

// メール登録スキーマ
const emailSchema = z.object({
  name: z.string().min(2, 'お名前を入力してください'),
  email: z.string().email('正しいメールアドレスを入力してください'),
  confirmEmail: z.string(),
}).refine((data) => data.email === data.confirmEmail, {
  message: 'メールアドレスが一致しません',
  path: ['confirmEmail'],
});

type EmailForm = z.infer<typeof emailSchema>;

export function RegisterForm() {
  const t = useTranslations('register');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isLoading, setIsLoading] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Eligibilityからの情報（想定）
  const estimatedAmount = 520000; // 仮の金額
  const months = 36; // 仮の月数

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      name: '',
      email: '',
      confirmEmail: '',
    },
  });

  // Googleログイン（ソーシャルログイン）
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    // TODO: Google認証の実装
    // await signInWithGoogle();
    setTimeout(() => {
      setIsSuccess(true);
      setIsLoading(false);
    }, 1000);
  };

  // メール登録
  const onSubmit = async (data: EmailForm) => {
    setIsLoading(true);
    // TODO: メール登録の実装
    // await registerWithEmail(data);
    setTimeout(() => {
      setIsSuccess(true);
      setIsLoading(false);
    }, 1000);
  };

  // 成功画面
  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="min-h-screen bg-gray-50"
      >
        {/* 成功ヘッダー */}
        <header className="bg-nenkin text-white px-4 py-6">
          <div className="max-w-lg mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
              <Check className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-bold text-lg">{t('successTitle')}</h1>
            <p className="text-sm opacity-80 mt-1">{t('successSubtitle')}</p>
          </div>
        </header>

        <main className="px-4 py-6">
          <div className="max-w-lg mx-auto">
            {/* 恭喜金额卡片 */}
            <Card className="mb-6 bg-gradient-to-b from-[#f0f7ff] to-[#e6f0fa] border-[#b3d4f7]">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">{t('yourAmount')}</p>
                <p className="text-4xl font-bold text-nenkin stat-number">
                  {formatCurrency(estimatedAmount)}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {t('amountNote', { months })}
                </p>
              </div>
            </Card>

            {/* 次のステップ */}
            <Card>
              <h2 className="font-bold text-gray-800 mb-4">{t('nextSteps')}</h2>
              <div className="space-y-4">
                <StepItem
                  number={1}
                  title={t('step1Title')}
                  description={t('step1Desc')}
                />
                <StepItem
                  number={2}
                  title={t('step2Title')}
                  description={t('step2Desc')}
                />
                <StepItem
                  number={3}
                  title={t('step3Title')}
                  description={t('step3Desc')}
                  isLast
                />
              </div>
            </Card>

            {/* 続けるボタン */}
            <div className="mt-6">
              <Button
                variant="nenkin"
                size="lg"
                className="w-full"
                onClick={() => router.push(`/${locale}/documents`)}
              >
                {t('goToDocuments')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <p className="text-xs text-gray-500 text-center mt-3">
                {t('laterNote')}
              </p>
            </div>
          </div>
        </main>
      </motion.div>
    );
  }

  // 戻るボタン
  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push(`/${locale}/eligibility`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* モバイルヘッダー */}
      <header className="bg-nenkin text-white px-4 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-lg mx-auto flex items-center gap-3">
          <button
            onClick={handleBack}
            className="p-3 -ml-3 hover:bg-white/10 rounded-xl transition-colors touch-manipulation"
            aria-label="戻る"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-lg truncate">{t('title')}</h1>
          </div>
          <div className="w-10" />
        </div>
      </header>

      <main className="px-4 py-5 pb-32">
        <div className="max-w-lg mx-auto">
          {/* 金額表示 */}
          <AmountCard
            amount={estimatedAmount}
            label={t('estimatedAmount')}
            sublabel={t('amountNote', { months })}
            icon="💰"
            className="mb-6"
          />          {/* 登録方法の選択 */}
          <Card className="mb-6">
            <h2 className="font-bold text-gray-800 mb-2">{t('selectMethod')}</h2>
            <p className="text-sm text-gray-600 mb-4">{t('selectMethodDesc')}</p>

            {/* 書類作成を開始ボタン */}
            <Button
              variant="nenkin"
              size="lg"
              className="w-full mb-3"
              onClick={() => {
                setIsSuccess(true);
              }}
            >
              {t('startDocuments')}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            {/* 説明テキスト */}
            <Alert type="info" className="mt-4">
              <p className="text-sm">{t('skipAuthDesc')}</p>
            </Alert>

            {/* 区切り線 */}
            <div className="flex items-center gap-4 my-4">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-sm text-gray-400">{t('or')}</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Googleログインボタン（将来の実装用） */}
            <Button
              variant="outline"
              size="lg"
              className="w-full mb-3"
              onClick={handleGoogleLogin}
              isLoading={isLoading}
              disabled
            >
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {t('google')} <span className="text-xs ml-2 text-gray-400">({t('comingSoon')})</span>
            </Button>

            {/* メール登録ボタン（将来の実装用） */}
            <Button
              variant="outline"
              size="lg"
              className="w-full"
              onClick={() => setShowEmailForm(true)}
              disabled
            >
              <Mail className="w-4 h-4 mr-2" />
              {t('emailRegister')} <span className="text-xs ml-2 text-gray-400">({t('comingSoon')})</span>
            </Button>
          </Card>

          {/* メール登録フォーム */}
          {showEmailForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              <Card>
                <h2 className="font-bold text-gray-800 mb-4">{t('emailFormTitle')}</h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <FormField label={t('name')} required error={errors.name?.message}>
                    <Input
                      {...register('name')}
                      placeholder={t('namePlaceholder')}
                      leftIcon={<User className="w-4 h-4 text-gray-400" />}
                    />
                  </FormField>

                  <FormField label={t('email')} required error={errors.email?.message}>
                    <Input
                      {...register('email')}
                      type="email"
                      placeholder="example@email.com"
                      leftIcon={<Mail className="w-4 h-4 text-gray-400" />}
                    />
                  </FormField>

                  <FormField label={t('confirmEmail')} required error={errors.confirmEmail?.message}>
                    <Input
                      {...register('confirmEmail')}
                      type="email"
                      placeholder={t('emailPlaceholder')}
                      leftIcon={<Mail className="w-4 h-4 text-gray-400" />}
                    />
                  </FormField>

                  <Alert type="info" className="mb-4">
                    {t('privacyNote')}
                  </Alert>

                  <Button
                    type="submit"
                    variant="nenkin"
                    size="lg"
                    className="w-full"
                    isLoading={isLoading}
                  >
                    {t('submit')}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </Card>
            </motion.div>
          )}

          {/* スキップリンク */}
          <p className="text-center text-sm text-gray-500 mt-6">
            {t('later1')}{' '}
            <button
              onClick={() => router.push(`/${locale}/documents`)}
              className="text-nenkin hover:underline"
            >
              {t('later2')}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}

// ステップ表示コンポーネント
function StepItem({
  number,
  title,
  description,
  isLast = false,
}: {
  number: number;
  title: string;
  description: string;
  isLast?: boolean;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-nenkin text-white flex items-center justify-center font-bold text-sm">
          {number}
        </div>
      </div>
      <div className="flex-1 pb-4">
        {!isLast && (
          <div className="absolute left-4 w-px h-4 bg-gray-200 ml-[14px] mt-6" />
        )}
        <h3 className="font-bold text-gray-800 text-sm">{title}</h3>
        <p className="text-xs text-gray-600 mt-0.5">{description}</p>
      </div>
    </div>
  );
}
