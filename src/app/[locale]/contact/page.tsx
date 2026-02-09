'use client';

import { useTranslations } from 'next-intl';
import { Header } from '@/components/landing/Header';
import { MobileBottomNav } from '@/components/ui/Navigation';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('contact');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pb-24 md:pb-0">
        <div className="max-w-lg mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            {t('title')}
          </h1>

          <div className="bg-white rounded-xl p-6 shadow-sm space-y-6">
            <p className="text-sm text-gray-600">
              {t('description')}
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-nenkin" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800 text-sm">{t('email.label')}</h3>
                  <p className="text-sm text-gray-600 mt-1">{t('email.value')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800 text-sm">{t('phone.label')}</h3>
                  <p className="text-sm text-gray-600 mt-1">{t('phone.value')}</p>
                  <p className="text-xs text-gray-400 mt-1">{t('phone.hours')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-800 text-sm">{t('address.label')}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {t('address.value')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 mt-4">
              <p className="text-sm text-blue-700">
                {t('note')}
              </p>
            </div>
          </div>
        </div>
      </main>

      <div className="md:hidden">
        <MobileBottomNav />
      </div>
    </div>
  );
}
