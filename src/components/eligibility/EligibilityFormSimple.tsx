'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Check,
    X,
    AlertCircle,
    ArrowRight,
    ArrowLeft,
    Calendar,
    Globe,
    Clock,
    Heart,
} from 'lucide-react';
import {
    Button,
    Card,
    CardHeader,
    CardBody,
    Alert,
    ProgressBar,
} from '@/components/ui';
import { cn } from '@/lib/utils';
import { type Locale } from '@/i18n';

// 受給資格の判定結果
type EligibilityResult = 'eligible' | 'pre_eligible' | 'not_eligible' | 'pending';

// 不合格の理由
type IneligibilityReason =
    | 'japanese_national'
    | 'less_than_6_months'
    | 'over_10_years'
    | 'received_disability_pension'
    | 'staying_in_japan'
    | 'over_2_years';

interface EligibilityData {
    nationality: 'yes' | 'no' | null;
    contributionPeriod: 'lessThan6' | '6to120' | 'over120' | null;
    receivedPension: 'yes' | 'no' | null;
    departureStatus: 'leaving' | 'staying' | 'left' | null;
    departureDate: string | null;
}

export default function EligibilityFormSimple() {
    const t = useTranslations('eligibility');
    const locale = useLocale() as Locale;
    const router = useRouter();

    const [currentStep, setCurrentStep] = useState(1);
    const [data, setData] = useState<EligibilityData>({
        nationality: null,
        contributionPeriod: null,
        receivedPension: null,
        departureStatus: null,
        departureDate: null,
    });
    const [result, setResult] = useState<EligibilityResult>('pending');
    const [ineligibilityReason, setIneligibilityReason] =
        useState<IneligibilityReason | null>(null);

    // 受給資格の判定
    const checkEligibility = (updatedData: EligibilityData): void => {
        // 要件1: 日本国籍を有していない
        if (updatedData.nationality === 'yes') {
            setResult('not_eligible');
            setIneligibilityReason('japanese_national');
            return;
        }

        // 要件2: 保険料納付済期間が6ヶ月以上
        if (updatedData.contributionPeriod === 'lessThan6') {
            setResult('not_eligible');
            setIneligibilityReason('less_than_6_months');
            return;
        }

        if (updatedData.contributionPeriod === 'over120') {
            setResult('not_eligible');
            setIneligibilityReason('over_10_years');
            return;
        }

        // 要件3: 障害年金を受けたことがない
        if (updatedData.receivedPension === 'yes') {
            setResult('not_eligible');
            setIneligibilityReason('received_disability_pension');
            return;
        }

        // 要件4: 出国から2年以内
        if (updatedData.departureStatus === 'staying') {
            setResult('not_eligible');
            setIneligibilityReason('staying_in_japan');
            return;
        }

        // 出国予定あり（まだ受給資格はないが、書類準備可能）
        if (updatedData.departureStatus === 'leaving') {
            setResult('pre_eligible');
            setIneligibilityReason(null);
            return;
        }

        // 出国日のチェック（出国済みの場合）
        if (updatedData.departureStatus === 'left' && updatedData.departureDate) {
            const departureDate = new Date(updatedData.departureDate);
            const twoYearsAgo = new Date();
            twoYearsAgo.setFullYear(twoYearsAgo.getFullYear() - 2);

            if (departureDate < twoYearsAgo) {
                setResult('not_eligible');
                setIneligibilityReason('over_2_years');
                return;
            }
        }

        // すべての要件を満たしている
        setResult('eligible');
        setIneligibilityReason(null);
    };

    // 質問への回答
    const handleAnswer = (
        field: keyof EligibilityData,
        value: string
    ): void => {
        const updatedData = { ...data, [field]: value };
        setData(updatedData);

        // 即座に不合格が確定する場合は判定
        if (field === 'nationality' && value === 'yes') {
            checkEligibility(updatedData);
            setCurrentStep(6); // 結果画面へ
        } else if (field === 'contributionPeriod' && value === 'lessThan6') {
            checkEligibility(updatedData);
            setCurrentStep(6);
        } else if (field === 'contributionPeriod' && value === 'over120') {
            checkEligibility(updatedData);
            setCurrentStep(6);
        } else if (field === 'receivedPension' && value === 'yes') {
            checkEligibility(updatedData);
            setCurrentStep(6);
        } else if (field === 'departureStatus' && value === 'staying') {
            checkEligibility(updatedData);
            setCurrentStep(6);
        } else if (field === 'departureStatus' && value === 'leaving') {
            // 出国予定の場合、即座にpre_eligibleを表示
            checkEligibility(updatedData);
            setCurrentStep(6);
        } else if (field === 'departureStatus' && value === 'left') {
            // 出国済みの場合、ステップ5（出国日入力）へ
            setCurrentStep(5);
        } else {
            // 次のステップへ
            if (currentStep < 5) {
                setCurrentStep(currentStep + 1);
            } else if (currentStep === 5) {
                // 最終判定
                checkEligibility(updatedData);
                setCurrentStep(6);
            }
        }
    };

    // 前のステップに戻る
    const handleBack = (): void => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
            setResult('pending');
            setIneligibilityReason(null);
        }
    };

    // 最初からやり直す
    const handleRestart = (): void => {
        setCurrentStep(1);
        setData({
            nationality: null,
            contributionPeriod: null,
            receivedPension: null,
            departureStatus: null,
            departureDate: null,
        });
        setResult('pending');
        setIneligibilityReason(null);
    };

    // 登録ページへ進む
    const handleProceedToRegister = (): void => {
        // 受給資格確認で入力したデータをlocalStorageに保存
        localStorage.setItem('eligibilityData', JSON.stringify(data));
        router.push(`/${locale}/register?from=eligibility`);
    };

    // 進捗率の計算
    const progress = (currentStep / 6) * 100;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
            <div className="max-w-3xl mx-auto">
                {/* ヘッダー */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                        {t('title')}
                    </h1>
                    <p className="text-gray-600">{t('subtitle')}</p>
                </div>

                {/* 進捗バー */}
                {currentStep < 6 && (
                    <div className="mb-8">
                        <ProgressBar value={progress} className="h-2" />
                        <p className="text-sm text-gray-500 mt-2 text-center">
                            {t('progress', { current: currentStep, total: 5 })}
                        </p>
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {/* 質問1: 国籍 */}
                    {currentStep === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                            <Globe className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <h2 className="text-xl font-semibold">
                                            {t('questions.nationality.question')}
                                        </h2>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        {t('questions.nationality.description')}
                                    </p>
                                </CardHeader>
                                <CardBody>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => handleAnswer('nationality', 'no')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.nationality.noDesc')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => handleAnswer('nationality', 'yes')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-red-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.nationality.yesDesc')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                    </div>
                                </CardBody>
                            </Card>
                        </motion.div>
                    )}

                    {/* 質問2: 加入期間 */}
                    {currentStep === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                            <Clock className="w-5 h-5 text-green-600" />
                                        </div>
                                        <h2 className="text-xl font-semibold">
                                            {t('questions.contributionPeriod.question')}
                                        </h2>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        {t('questions.contributionPeriod.description')}
                                    </p>
                                </CardHeader>
                                <CardBody>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() =>
                                                handleAnswer('contributionPeriod', '6to120')
                                            }
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.contributionPeriod.options.6to120')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleAnswer('contributionPeriod', 'lessThan6')
                                            }
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-red-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t(
                                                            'questions.contributionPeriod.options.lessThan6'
                                                        )}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                        <button
                                            onClick={() =>
                                                handleAnswer('contributionPeriod', 'over120')
                                            }
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.contributionPeriod.options.over120')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        onClick={handleBack}
                                        className="mt-4"
                                    >
                                        <ArrowLeft className="w-4 h-4 mr-2" />
                                        {t('back')}
                                    </Button>
                                </CardBody>
                            </Card>
                        </motion.div>
                    )}

                    {/* 質問3: 障害年金受給歴 */}
                    {currentStep === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                                            <Heart className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <h2 className="text-xl font-semibold">
                                            {t('questions.disabilityPension.question')}
                                        </h2>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        {t('questions.disabilityPension.description')}
                                    </p>
                                </CardHeader>
                                <CardBody>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => handleAnswer('receivedPension', 'no')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.disabilityPension.noDesc')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => handleAnswer('receivedPension', 'yes')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-red-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.disabilityPension.yesDesc')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        onClick={handleBack}
                                        className="mt-4"
                                    >
                                        <ArrowLeft className="w-4 h-4 mr-2" />
                                        {t('back')}
                                    </Button>
                                </CardBody>
                            </Card>
                        </motion.div>
                    )}

                    {/* 質問4: 出国状況 */}
                    {currentStep === 4 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <h2 className="text-xl font-semibold">
                                            {t('questions.departureStatus.question')}
                                        </h2>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        {t('questions.departureStatus.description')}
                                    </p>
                                </CardHeader>
                                <CardBody>
                                    <div className="space-y-3">
                                        <button
                                            onClick={() => handleAnswer('departureStatus', 'left')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.departureStatus.options.left')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => handleAnswer('departureStatus', 'leaving')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.departureStatus.options.leaving')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => handleAnswer('departureStatus', 'staying')}
                                            className="w-full p-4 text-left border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-red-50 transition-all"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="font-medium">
                                                        {t('questions.departureStatus.options.staying')}
                                                    </p>
                                                </div>
                                                <ArrowRight className="w-5 h-5 text-gray-400" />
                                            </div>
                                        </button>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        onClick={handleBack}
                                        className="mt-4"
                                    >
                                        <ArrowLeft className="w-4 h-4 mr-2" />
                                        {t('back')}
                                    </Button>
                                </CardBody>
                            </Card>
                        </motion.div>
                    )}

                    {/* 質問5: 出国日（出国済みの場合のみ） */}
                    {currentStep === 5 && data.departureStatus === 'left' && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card>
                                <CardHeader>
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <h2 className="text-xl font-semibold">
                                            {t('questions.departureDate.question')}
                                        </h2>
                                    </div>
                                    <p className="text-gray-600 text-sm">
                                        {t('questions.departureDate.description')}
                                    </p>
                                </CardHeader>
                                <CardBody>
                                    <input
                                        type="date"
                                        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-indigo-500 focus:outline-none"
                                        max={new Date().toISOString().split('T')[0]}
                                        onChange={(e) => {
                                            const updatedData = {
                                                ...data,
                                                departureDate: e.target.value,
                                            };
                                            setData(updatedData);
                                        }}
                                    />
                                    <div className="flex gap-3 mt-6">
                                        <Button
                                            variant="ghost"
                                            onClick={handleBack}
                                            className="flex-1"
                                        >
                                            <ArrowLeft className="w-4 h-4 mr-2" />
                                            {t('back')}
                                        </Button>
                                        <Button
                                            onClick={() => {
                                                if (data.departureDate) {
                                                    handleAnswer('departureDate', data.departureDate);
                                                }
                                            }}
                                            disabled={!data.departureDate}
                                            className="flex-1"
                                        >
                                            {t('submit')}
                                            <ArrowRight className="w-4 h-4 ml-2" />
                                        </Button>
                                    </div>
                                </CardBody>
                            </Card>
                        </motion.div>
                    )}

                    {/* 結果画面 */}
                    {currentStep === 6 && (
                        <motion.div
                            key="result"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                        >
                            <Card>
                                <CardBody className="text-center py-12">
                                    {result === 'eligible' ? (
                                        <>
                                            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                                <Check className="w-10 h-10 text-green-600" />
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                                {t('result.eligible.title')}
                                            </h2>
                                            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                                {t('result.eligible.description')}
                                            </p>
                                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                                <Button onClick={handleProceedToRegister} size="lg">
                                                    {t('result.eligible.proceedToRegister')}
                                                    <ArrowRight className="w-5 h-5 ml-2" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    onClick={handleRestart}
                                                    size="lg"
                                                >
                                                    {t('result.restart')}
                                                </Button>
                                            </div>
                                        </>
                                    ) : result === 'pre_eligible' ? (
                                        <>
                                            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
                                                <AlertCircle className="w-10 h-10 text-blue-600" />
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                                {t('result.preEligible.title')}
                                            </h2>
                                            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                                {t('result.preEligible.description')}
                                            </p>
                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 max-w-md mx-auto">
                                                <h3 className="font-semibold text-blue-900 mb-3">
                                                    {t('result.preEligible.benefits.title')}
                                                </h3>
                                                <ul className="space-y-2 text-sm text-blue-800">
                                                    <li className="flex items-start gap-2">
                                                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                                        <span>{t('result.preEligible.benefits.item1')}</span>
                                                    </li>
                                                    <li className="flex items-start gap-2">
                                                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                                        <span>{t('result.preEligible.benefits.item2')}</span>
                                                    </li>
                                                    <li className="flex items-start gap-2">
                                                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                                        <span>{t('result.preEligible.benefits.item3')}</span>
                                                    </li>
                                                </ul>
                                            </div>
                                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                                <Button onClick={handleProceedToRegister} size="lg">
                                                    {t('result.preEligible.proceedToRegister')}
                                                    <ArrowRight className="w-5 h-5 ml-2" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    onClick={handleRestart}
                                                    size="lg"
                                                >
                                                    {t('result.restart')}
                                                </Button>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
                                                <X className="w-10 h-10 text-red-600" />
                                            </div>
                                            <h2 className="text-2xl font-bold text-gray-900 mb-4">
                                                {t('result.notEligible.title')}
                                            </h2>
                                            <Alert type="error" className="mb-6">
                                                <AlertCircle className="w-5 h-5" />
                                                <p>
                                                    {ineligibilityReason &&
                                                        t(`result.notEligible.reasons.${ineligibilityReason}`)}
                                                </p>
                                            </Alert>
                                            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                                                {t('result.notEligible.description')}
                                            </p>
                                            <Button variant="outline" onClick={handleRestart} size="lg">
                                                {t('result.restart')}
                                            </Button>
                                        </>
                                    )}
                                </CardBody>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
