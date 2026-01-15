'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { LanguageModal } from './LanguageModal';
import { languageInfo, type Locale } from '@/i18n';

export function Header() {
  const t = useTranslations('header');
  const locale = useLocale() as Locale;
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  const currentLang = languageInfo[locale];

  return (
    <>
      <header className="bg-nenkin text-white sticky top-0 z-50 shadow-lg">
        {/* Main header - Mobile optimized */}
        <div className="flex items-center justify-between px-4 py-3">
          <Link href={`/${locale}`} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shadow-md">
              <span className="text-nenkin font-bold text-lg">年</span>
            </div>
            <div>
              <div className="text-xs opacity-90">脱退一時金サポート</div>
              <div className="font-bold text-base">NenkinBack</div>
            </div>
          </Link>

          <button
            onClick={() => setIsLangModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 border border-white/30 text-sm font-medium touch-manipulation"
          >
            <span className="text-xl">{currentLang.flag}</span>
            <span className="hidden sm:inline">{currentLang.name}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Sub navigation - Scrollable on mobile */}
        <nav className="bg-white/10 px-4 py-3 flex items-center gap-4 text-xs overflow-x-auto no-scrollbar safe-area-pb">
          <a
            href="https://www.nenkin.go.jp/faq/jukyu/seido/sonota-kyufu/dattai-ichiji/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 whitespace-nowrap opacity-90 hover:opacity-100 py-2 px-1"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {t('official')}
          </a>
          <Link
            href={`/${locale}/requirements`}
            className="whitespace-nowrap opacity-90 hover:opacity-100 py-2 px-1"
          >
            {t('requirements')}
          </Link>
          <Link
            href={`/${locale}/documents`}
            className="whitespace-nowrap opacity-90 hover:opacity-100 py-2 px-1"
          >
            {t('documents')}
          </Link>
          <Link
            href={`/${locale}/faq`}
            className="whitespace-nowrap opacity-90 hover:opacity-100 py-2 px-1"
          >
            {t('faq')}
          </Link>
        </nav>
      </header>

      <LanguageModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />
    </>
  );
}
