'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
    User,
    Calendar,
    Globe,
    CreditCard,
    Building,
    Mail,
    Phone,
    Download,
    FileText,
} from 'lucide-react';
import {
    Button,
    Card,
    Input,
    FormField,
    Alert,
} from '@/components/ui';

// フォームスキーマ
const applicationSchema = z.object({
    // 個人情報
    nameRomaji: z.string().min(2, '氏名（ローマ字）を入力してください'),
    birthDate: z.string().min(1, '生年月日を入力してください'),
    gender: z.enum(['male', 'female']),
    nationality: z.string().min(1, '国籍を入力してください'),
    passportNumber: z.string().min(1, 'パスポート番号を入力してください'),

    // 連絡先
    addressJapan: z.string().optional(),
    addressHome: z.string().min(1, '母国の住所を入力してください'),
    phone: z.string().min(1, '電話番号を入力してください'),
    email: z.string().email('正しいメールアドレスを入力してください'),

    // 年金情報
    pensionNumber: z.string().min(1, '基礎年金番号を入力してください'),
    contributionPeriod: z.string().min(1, '年金加入期間を入力してください'),

    // 銀行情報
    bankName: z.string().min(1, '銀行名を入力してください'),
    branchName: z.string().min(1, '支店名を入力してください'),
    accountType: z.enum(['savings', 'current', 'ordinary']),
    accountNumber: z.string().min(1, '口座番号を入力してください'),
    accountHolder: z.string().min(1, '口座名義を入力してください'),
});

type ApplicationFormData = z.infer<typeof applicationSchema>;

interface ApplicationFormProps {
    onSubmit: (data: ApplicationFormData) => void;
    onCancel?: () => void;
}

export function ApplicationForm({ onSubmit, onCancel }: ApplicationFormProps) {
    const t = useTranslations('documents.applicationForm');
    const [isGenerating, setIsGenerating] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ApplicationFormData>({
        resolver: zodResolver(applicationSchema),
        defaultValues: {
            gender: 'male',
            accountType: 'savings',
        },
    });

    const onFormSubmit = async (data: ApplicationFormData) => {
        setIsGenerating(true);
        try {
            await onSubmit(data);
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            <Alert type="info">
                <FileText className="w-4 h-4" />
                <p className="text-sm">{t('description')}</p>
            </Alert>

            <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
                {/* 個人情報 */}
                <Card>
                    <div className="flex items-center gap-2 mb-4">
                        <User className="w-5 h-5 text-nenkin" />
                        <h3 className="font-bold text-gray-800">{t('personalInfo')}</h3>
                    </div>

                    <div className="space-y-4">
                        <FormField label={t('nameRomaji')} required error={errors.nameRomaji?.message}>
                            <Input
                                {...register('nameRomaji')}
                                placeholder="YAMADA TARO"
                            />
                        </FormField>

                        <FormField label={t('birthDate')} required error={errors.birthDate?.message}>
                            <Input
                                {...register('birthDate')}
                                type="date"
                            />
                        </FormField>

                        <FormField label={t('gender')} required>
                            <div className="flex gap-4">
                                <label className="flex items-center gap-2">
                                    <input
                                        {...register('gender')}
                                        type="radio"
                                        value="male"
                                        className="w-4 h-4"
                                    />
                                    <span>{t('male')}</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        {...register('gender')}
                                        type="radio"
                                        value="female"
                                        className="w-4 h-4"
                                    />
                                    <span>{t('female')}</span>
                                </label>
                            </div>
                        </FormField>

                        <FormField label={t('nationality')} required error={errors.nationality?.message}>
                            <Input
                                {...register('nationality')}
                                placeholder="Vietnam"
                            />
                        </FormField>

                        <FormField label={t('passportNumber')} required error={errors.passportNumber?.message}>
                            <Input
                                {...register('passportNumber')}
                                placeholder="A12345678"
                            />
                        </FormField>
                    </div>
                </Card>

                {/* 連絡先 */}
                <Card>
                    <div className="flex items-center gap-2 mb-4">
                        <Mail className="w-5 h-5 text-nenkin" />
                        <h3 className="font-bold text-gray-800">{t('contactInfo')}</h3>
                    </div>

                    <div className="space-y-4">
                        <FormField label={t('addressJapan')} error={errors.addressJapan?.message}>
                            <Input
                                {...register('addressJapan')}
                                placeholder="東京都新宿区..."
                            />
                        </FormField>

                        <FormField label={t('addressHome')} required error={errors.addressHome?.message}>
                            <Input
                                {...register('addressHome')}
                                placeholder="123 Main St, Hanoi, Vietnam"
                            />
                        </FormField>

                        <FormField label={t('phone')} required error={errors.phone?.message}>
                            <Input
                                {...register('phone')}
                                type="tel"
                                placeholder="+84 123 456 789"
                            />
                        </FormField>

                        <FormField label={t('email')} required error={errors.email?.message}>
                            <Input
                                {...register('email')}
                                type="email"
                                placeholder="example@email.com"
                            />
                        </FormField>
                    </div>
                </Card>

                {/* 年金情報 */}
                <Card>
                    <div className="flex items-center gap-2 mb-4">
                        <Calendar className="w-5 h-5 text-nenkin" />
                        <h3 className="font-bold text-gray-800">{t('pensionInfo')}</h3>
                    </div>

                    <div className="space-y-4">
                        <FormField label={t('pensionNumber')} required error={errors.pensionNumber?.message}>
                            <Input
                                {...register('pensionNumber')}
                                placeholder="1234-567890"
                            />
                        </FormField>

                        <FormField label={t('contributionPeriod')} required error={errors.contributionPeriod?.message}>
                            <Input
                                {...register('contributionPeriod')}
                                placeholder="36ヶ月 (3年)"
                            />
                        </FormField>
                    </div>
                </Card>

                {/* 銀行情報 */}
                <Card>
                    <div className="flex items-center gap-2 mb-4">
                        <Building className="w-5 h-5 text-nenkin" />
                        <h3 className="font-bold text-gray-800">{t('bankInfo')}</h3>
                    </div>

                    <div className="space-y-4">
                        <FormField label={t('bankName')} required error={errors.bankName?.message}>
                            <Input
                                {...register('bankName')}
                                placeholder="Vietcombank"
                            />
                        </FormField>

                        <FormField label={t('branchName')} required error={errors.branchName?.message}>
                            <Input
                                {...register('branchName')}
                                placeholder="Hanoi Branch"
                            />
                        </FormField>

                        <FormField label={t('accountType')} required>
                            <select
                                {...register('accountType')}
                                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-nenkin"
                            >
                                <option value="savings">{t('savings')}</option>
                                <option value="current">{t('current')}</option>
                                <option value="ordinary">{t('ordinary')}</option>
                            </select>
                        </FormField>

                        <FormField label={t('accountNumber')} required error={errors.accountNumber?.message}>
                            <Input
                                {...register('accountNumber')}
                                placeholder="1234567890"
                            />
                        </FormField>

                        <FormField label={t('accountHolder')} required error={errors.accountHolder?.message}>
                            <Input
                                {...register('accountHolder')}
                                placeholder="YAMADA TARO"
                            />
                        </FormField>
                    </div>
                </Card>

                {/* ボタン */}
                <div className="flex gap-3">
                    {onCancel && (
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onCancel}
                            className="flex-1"
                        >
                            {t('cancel')}
                        </Button>
                    )}
                    <Button
                        type="submit"
                        variant="nenkin"
                        isLoading={isGenerating}
                        className="flex-1"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        {t('generate')}
                    </Button>
                </div>
            </form>
        </motion.div>
    );
}
