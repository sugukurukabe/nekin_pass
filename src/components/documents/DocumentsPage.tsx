'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations, useLocale } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle,
  Circle,
  Upload,
  ChevronRight,
  FileText,
  Calendar,
  CreditCard,
  Building,
  AlertCircle,
  HelpCircle,
  ArrowLeft,
} from 'lucide-react';
import {
  Button,
  Card,
  ProgressBar,
  Alert,
  Modal,
  FileUpload,
  FileList,
  AmountCard,
} from '@/components/ui';
import { ApplicationForm } from './ApplicationForm';
import { formatCurrency, formatDaysRemaining } from '@/lib/utils';
import { type Locale } from '@/i18n';
import { cn } from '@/lib/utils';

// 書類項目定義
interface DocumentItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  required: boolean;
  example?: string;
}

const documentItems: DocumentItem[] = [
  {
    id: 'application',
    title: '脱退一時金請求書',
    description: '申請書（アップロードまたはフォーム入力）',
    icon: <FileText className="w-5 h-5" />,
    required: true,
    example: '申請書フォーム',
  },
  {
    id: 'pensionCertificate',
    title: '年金加入期間証明書',
    description: '日本で年金に加入していた期間の証明書',
    icon: <FileText className="w-5 h-5" />,
    required: true,
    example: '青色的小冊子（年金手册）',
  },
  {
    id: 'passport',
    title: 'パスポートコピー',
    description: 'パスポートの個人情報ページ',
    icon: <FileText className="w-5 h-5" />,
    required: true,
    example: '写真のページ',
  },
  {
    id: 'residenceCertificate',
    title: '住民票除票',
    description: '日本出国前の最後の居住地の証明書',
    icon: <Building className="w-5 h-5" />,
    required: true,
    example: '市区町村役場で発行',
  },
  {
    id: 'bankAccount',
    title: '銀行口座情報',
    description: '返金を受け取る口座',
    icon: <CreditCard className="w-5 h-5" />,
    required: true,
    example: '銀行名、口座番号',
  },
  {
    id: 'taxWithholding',
    title: '源泉徴収票',
    description: '離職時に会社から発行',
    icon: <FileText className="w-5 h-5" />,
    required: false,
    example: '白い紙',
  },
];

export function DocumentsPage() {
  const t = useTranslations('documents');
  const locale = useLocale() as Locale;
  const router = useRouter();

  const [completedDocs, setCompletedDocs] = useState<string[]>([]);
  const [uploadedFiles, setUploadedFiles] = useState<{ [key: string]: File[] }>({});
  const [showMailingModal, setShowMailingModal] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [documentMode, setDocumentMode] = useState<{ [key: string]: 'upload' | 'form' }>({});

  // 想定データ
  const estimatedAmount = 520000;
  const daysRemaining = 45;
  const totalDocs = documentItems.filter((d) => d.required).length;
  const completedCount = completedDocs.filter(
    (id) => !documentItems.find((d) => d.id === id)?.required || completedDocs.includes(id)
  ).length;

  // 書類アップロード
  const handleFilesSelected = (docId: string, files: File[]) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [docId]: [...(prev[docId] || []), ...files],
    }));
    if (files.length > 0 && !completedDocs.includes(docId)) {
      setCompletedDocs((prev) => [...prev, docId]);
    }
  };

  // 書類削除
  const handleRemoveFile = (docId: string, index: number) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [docId]: prev[docId].filter((_, i) => i !== index),
    }));
  };

  // 戻るボタン
  const handleBack = () => {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      router.back();
    } else {
      router.push(`/${locale}`);
    }
  };

  // 郵送代行サービス
  const handleMailingService = () => {
    setShowMailingModal(true);
  };

  // ドキュメント生成関数
  const generateApplicationDocument = (data: any): string => {
    const accountTypeMap: Record<string, string> = {
      savings: 'Savings Account / 普通預金',
      current: 'Current Account / 当座預金',
      ordinary: 'Ordinary Account / 一般口座',
    };

    return `
Lump-sum Withdrawal Payment Claim Form
(National Pension / Employee's Pension Insurance)
脱退一時金請求書（国民年金・厚生年金保険）

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. PERSONAL INFORMATION / 個人情報

   Name (Romaji):        ${data.nameRomaji}
   Date of Birth:        ${data.birthDate}
   Gender:               ${data.gender === 'male' ? 'Male / 男性' : 'Female / 女性'}
   Nationality:          ${data.nationality}
   Passport Number:      ${data.passportNumber}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. CONTACT INFORMATION / 連絡先

   Address in Japan:     ${data.addressJapan || 'N/A'}
   Address in Home Country:
                         ${data.addressHome}
   
   Phone:                ${data.phone}
   Email:                ${data.email}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

3. PENSION INFORMATION / 年金情報

   Basic Pension Number: ${data.pensionNumber}
   Contribution Period:  ${data.contributionPeriod}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

4. BANK ACCOUNT INFORMATION / 銀行口座情報

   Bank Name:            ${data.bankName}
   Branch Name:          ${data.branchName}
   Account Type:         ${accountTypeMap[data.accountType] || data.accountType}
   Account Number:       ${data.accountNumber}
   Account Holder:       ${data.accountHolder}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Date of Application: ${new Date().toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}

Applicant Signature: _______________________


━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated by NenkinBack System
申請書作成日時: ${new Date().toLocaleString('ja-JP')}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `.trim();
  };

  // ドキュメントダウンロード関数
  const downloadDocument = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // フォーム送信ハンドラー
  const handleFormSubmit = (data: any) => {
    const document = generateApplicationDocument(data);
    const filename = `application_form_${data.nameRomaji.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    downloadDocument(document, filename);

    // 完了マークを追加
    if (!completedDocs.includes('application')) {
      setCompletedDocs((prev) => [...prev, 'application']);
    }

    // モードをリセット
    setDocumentMode((prev) => ({ ...prev, application: 'upload' }));
    setSelectedDoc(null);
  };

  // 進捗率の計算
  const progress = Math.round((completedDocs.length / totalDocs) * 100);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* モバイルヘッダー */}
      <header className="bg-nenkin text-white px-4 py-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            className="p-3 -ml-3 hover:bg-white/10 rounded-xl transition-colors touch-manipulation"
            aria-label="戻る"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-bold text-lg truncate">{t('title')}</h1>
          <div className="w-10" />
        </div>
      </header>

      {/* 金額・期限カード - モバイル最適化 */}
      <div className="bg-gradient-to-b from-[#f0f7ff] to-[#e6f0fa] border-b border-blue-100 px-4 py-5">
        <div className="max-w-lg mx-auto">
          <div className="grid grid-cols-2 gap-4">
            <AmountCard
              amount={estimatedAmount}
              label={t('estimatedAmount')}
              icon="💰"
              color="nenkin"
              className="shadow-md"
            />
            <Card className="flex flex-col justify-center p-4 shadow-md">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-orange-500" />
                <span className="text-sm text-gray-600">{t('deadline')}</span>
              </div>
              <div className="text-2xl font-bold text-orange-600">
                {formatDaysRemaining(daysRemaining)}
              </div>
              <p className="text-xs text-gray-500 mt-1.5">
                {t('deadlineWarning')}
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* 進捗バー */}
      <div className="bg-white border-b px-4 py-4 shadow-sm">
        <div className="max-w-lg mx-auto">
          <div className="flex justify-between items-center mb-2">
            <span className="text-base font-medium text-gray-700">
              {t('progress')}
            </span>
            <span className="text-sm text-gray-500">
              {completedDocs.length}/{totalDocs} {t('items')}
            </span>
          </div>
          <ProgressBar value={progress} size="md" color={progress === 100 ? 'green' : 'nenkin'} />
          {progress === 100 && (
            <p className="text-base text-green-600 mt-3 flex items-center gap-2 font-medium">
              <CheckCircle className="w-5 h-5" />
              {t('allComplete')}
            </p>
          )}
        </div>
      </div>

      <main className="px-4 py-4 pb-32">
        <div className="max-w-lg mx-auto">
          {/* 書類リスト */}
          <div className="space-y-3 mb-6">
            {documentItems.map((doc, index) => {
              const isCompleted = completedDocs.includes(doc.id);
              const files = uploadedFiles[doc.id] || [];

              return (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    padding="none"
                    className={cn(
                      'overflow-hidden transition-all',
                      isCompleted && 'border-green-200 bg-green-50/30'
                    )}
                  >
                    {/* ヘッダー部分 - タップで展開 */}
                    <div
                      className="p-4 flex items-start gap-3 cursor-pointer"
                      onClick={() => setSelectedDoc(doc.id)}
                    >
                      {/* ステータスアイコン */}
                      <div
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                          isCompleted
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-400'
                        )}
                      >
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </div>

                      {/* タイトルと説明 */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">{doc.icon}</span>
                          <h3 className="font-bold text-gray-800 text-sm">
                            {doc.title}
                          </h3>
                          {doc.required && (
                            <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded">
                              必須
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {doc.description}
                        </p>
                      </div>

                      {/* 矢印アイコン */}
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </div>

                    {/* アップロードセクション（展開時またはファイルがある時） */}
                    <AnimatePresence>
                      {(files.length > 0 || doc.id === selectedDoc) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-gray-100"
                        >
                          <div className="p-4">
                            {/* モード選択（申請書のみ） */}
                            {doc.id === 'application' && (
                              <div className="flex gap-2 mb-4">
                                <Button
                                  variant={documentMode[doc.id] !== 'form' ? 'nenkin' : 'outline'}
                                  size="sm"
                                  onClick={() => setDocumentMode(prev => ({ ...prev, [doc.id]: 'upload' }))}
                                  className="flex-1"
                                >
                                  {t('modeSelect.upload')}
                                </Button>
                                <Button
                                  variant={documentMode[doc.id] === 'form' ? 'nenkin' : 'outline'}
                                  size="sm"
                                  onClick={() => setDocumentMode(prev => ({ ...prev, [doc.id]: 'form' }))}
                                  className="flex-1"
                                >
                                  {t('modeSelect.fillForm')}
                                </Button>
                              </div>
                            )}

                            {/* フォーム入力モード */}
                            {doc.id === 'application' && documentMode[doc.id] === 'form' ? (
                              <ApplicationForm
                                onSubmit={handleFormSubmit}
                                onCancel={() => setDocumentMode(prev => ({ ...prev, [doc.id]: 'upload' }))}
                              />
                            ) : (
                              <>
                                {/* アップロードエリア */}
                                <FileUpload
                                  onFilesSelected={(files) =>
                                    handleFilesSelected(doc.id, files)
                                  }
                                  accept=".pdf,.jpg,.jpeg,.png"
                                  maxSize={10}
                                  maxFiles={3}
                                />

                                {/* アップロード済みファイル */}
                                {files.length > 0 && (
                                  <FileList
                                    files={files}
                                    onRemove={(index) =>
                                      handleRemoveFile(doc.id, index)
                                    }
                                    className="mt-3"
                                  />
                                )}

                                {/* 注意事項 */}
                                <Alert type="info" className="mt-3">
                                  <div className="text-xs">
                                    <p className="font-medium mb-1">例：{doc.example}</p>
                                    <p>ファイル形式：PDF、JPG、PNG（10MB以下）</p>
                                  </div>
                                </Alert>
                              </>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* 郵送代行サービス */}
          <Card className="mb-6 bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-2xl shadow-sm">
                📬
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-sm">
                  {t('mailing.title')}
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  {t('mailing.description')}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-orange-600">
                    {t('mailing.price')}
                  </span>
                  <Button
                    variant="orange"
                    size="sm"
                    onClick={handleMailingService}
                  >
                    {t('mailing.cta')}
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* 完了ボタン */}
          {progress === 100 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Button
                variant="nenkin"
                size="lg"
                className="w-full"
                onClick={() => router.push(`/${locale}/mypage`)}
              >
                {t('submitApplication')}
                →
              </Button>
            </motion.div>
          )}

          {/* ヘルプリンク */}
          <p className="text-center text-xs text-gray-500 mt-6">
            ご質問がある場合は
            <a href="#" className="text-nenkin hover:underline">
              よくある質問
            </a>
            をご覧ください
          </p>
        </div>
      </main>

      {/* 郵送代行モーダル */}
      <Modal
        isOpen={showMailingModal}
        onClose={() => setShowMailingModal(false)}
        title="郵送代行サービス"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            書類を印刷して、年金機構に郵送するサービスです。
          </p>

          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-bold text-gray-800 text-sm mb-2">サービス内容</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✓ 申請書の印刷</li>
              <li>✓ 必要書類のチェック</li>
              <li>✓ 年金機構への郵送</li>
              <li>✓ 郵送追跡番号のご連絡</li>
            </ul>
          </div>

          <div className="flex items-center justify-between bg-blue-50 rounded-lg p-4">
            <span className="font-bold text-gray-800">合計</span>
            <span className="text-xl font-bold text-nenkin">¥3,000</span>
          </div>

          <Button
            variant="nenkin"
            size="lg"
            className="w-full"
            onClick={() => {
              // Stripe決済 интеграцияは今後の実装
              // 現在は仮の成功処理
              setShowMailingModal(false);
              alert('郵送代行サービスのお申込みを受け付けました。\n詳細はメールでご案内いたします。\n\n※ Stripe決済は準備中につき、後日启用されます。');
            }}
          >
            郵送を依頼する
          </Button>

          <p className="text-xs text-gray-500 text-center">
            ※ クレジットカード払いが可能です
          </p>
        </div>
      </Modal>

      {/* 書類詳細モーダル */}
      <Modal
        isOpen={!!selectedDoc}
        onClose={() => setSelectedDoc(null)}
        title={documentItems.find((d) => d.id === selectedDoc)?.title || ''}
        size="md"
      >
        {selectedDoc && (
          <div className="space-y-4">
            {(() => {
              const doc = documentItems.find((d) => d.id === selectedDoc);
              if (!doc) return null;

              return (
                <>
                  <p className="text-sm text-gray-600">{doc.description}</p>

                  <div className="bg-blue-50 rounded-lg p-4">
                    <h4 className="font-bold text-blue-800 text-sm mb-2">
                      📝 取得方法
                    </h4>
                    <p className="text-sm text-blue-700">
                      {doc.id === 'pensionCertificate' &&
                        '勤務先の人事部門または年金事務所で発行を依頼してください'}
                      {doc.id === 'passport' &&
                        'お住まいの国の大使館または領事館で発行'}
                      {doc.id === 'residenceCertificate' &&
                        '日本を出国する前に、市区町村の役場で「住民票除票」を取得'}
                      {doc.id === 'bankAccount' &&
                        'お住まいの銀行の支店名、口座番号を確認'}
                      {doc.id === 'taxWithholding' &&
                        '離職時に勤務先の人事部門から受け取ってください'}
                    </p>
                  </div>

                  <Alert type="warning">
                    <div className="text-xs">
                      <p className="font-medium mb-1">💡 ヒント</p>
                      <p>{doc.example}</p>
                    </div>
                  </Alert>

                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      handleFilesSelected(doc.id, []);
                      setSelectedDoc(null);
                    }}
                  >
                    この書類をアップロードする
                  </Button>
                </>
              );
            })()}
          </div>
        )}
      </Modal>
    </div>
  );
}
