'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { X } from 'lucide-react';
import { locales, languageInfo, type Locale } from '@/i18n';
import { cn } from '@/lib/utils';

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LanguageModal({ isOpen, onClose }: LanguageModalProps) {
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale() as Locale;

  const handleSelectLanguage = (newLocale: Locale) => {
    // 完全なページリロードで新しいロケールのメッセージを再取得
    const newPath = pathname.replace(`/${currentLocale}`, `/${newLocale}`);
    window.location.href = newPath;
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 bg-white',
        'animate-slide-up'
      )}
    >
      {/* Header */}
      <div className="sticky top-0 bg-white border-b z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            onClick={onClose}
            className="p-2 -ml-2 text-gray-500 hover:text-gray-700"
            aria-label="閉じる"
          >
            <X className="w-6 h-6" />
          </button>
          <span className="font-bold text-gray-800">言語 / Language</span>
          <div className="w-10" />
        </div>
      </div>

      {/* Language list */}
      <div className="overflow-auto" style={{ height: 'calc(100vh - 56px)' }}>
        {locales.map((locale) => {
          const info = languageInfo[locale];
          const isSelected = locale === currentLocale;

          return (
            <button
              key={locale}
              onClick={() => handleSelectLanguage(locale)}
              className={cn(
                'lang-item w-full text-left',
                isSelected && 'bg-blue-50'
              )}
            >
              <span className="text-2xl">{info.flag}</span>
              <div className="flex-1">
                <div className="font-medium text-gray-800">{info.name}</div>
                <div className="text-xs text-gray-500">{info.greeting}</div>
              </div>
              {isSelected && (
                <span className="text-nenkin text-sm">✓</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
