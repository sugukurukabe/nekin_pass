'use client';

import { useTranslations, useLocale } from 'next-intl';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';
import type { Locale } from '@/i18n';

export default function RequirementsPage() {
  const t = useTranslations('requirements');
  const commonT = useTranslations('common');
  const locale = useLocale() as Locale;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {t('title')}
          </h1>

          <div className="space-y-4">
            {/* 受給できる方 */}
            <section className="bg-white rounded-xl p-4 shadow-sm">
              <h2 className="font-bold text-nenkin mb-3">
                {t('eligible.title')}
              </h2>
              <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                {t.raw('eligible.items').map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 受給できない方 */}
            <section className="bg-white rounded-xl p-4 shadow-sm">
              <h2 className="font-bold text-nenkin mb-3">
                {t('notEligible.title')}
              </h2>
              <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                {t.raw('notEligible.items').map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 必要書類 */}
            <section className="bg-white rounded-xl p-4 shadow-sm">
              <h2 className="font-bold text-nenkin mb-3">
                {t('documents.title')}
              </h2>
              <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside">
                {t.raw('documents.items').map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </section>

            {/* 注意事項 */}
            <section className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <p className="text-sm text-blue-700">
                {t('note')}
              </p>
            </section>
          </div>
        </div>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
}
