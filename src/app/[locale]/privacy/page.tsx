'use client';

import { useTranslations } from 'next-intl';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';

export default function PrivacyPage() {
  const t = useTranslations('privacy');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {t('title')}
          </h1>

          <div className="bg-white rounded-xl p-6 shadow-sm space-y-4 text-sm text-gray-600">
            <section>
              <h2 className="font-bold text-gray-800 mb-2">{t('section1.title')}</h2>
              <p>{t('section1.content')}</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">{t('section2.title')}</h2>
              <p>{t('section2.content')}</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">{t('section3.title')}</h2>
              <p>{t('section3.content')}</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">{t('section4.title')}</h2>
              <p>{t('section4.content')}</p>
            </section>

            <section>
              <h2 className="font-bold text-gray-800 mb-2">{t('section5.title')}</h2>
              <p>{t('section5.content')}</p>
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
