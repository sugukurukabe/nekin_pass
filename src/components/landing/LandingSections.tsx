'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { LanguageModal } from './LanguageModal';
import { type Locale } from '@/i18n';

// =====================
// Hero Section
// =====================
export function Hero() {
  const t = useTranslations('landing.hero');
  const locale = useLocale();

  return (
    <section className="bg-gradient-to-b from-blue-50 to-white px-4 py-8">
      <div className="max-w-lg mx-auto">
        {/* Visual - Mobile optimized */}
        <div className="flex justify-center items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-xl bg-white border-2 border-blue-200 flex items-center justify-center shadow-md">
            <span className="text-4xl">📕</span>
          </div>
          <div className="text-3xl text-blue-400">→</div>
          <div className="w-20 h-20 rounded-xl bg-white border-2 border-green-200 flex items-center justify-center shadow-md">
            <span className="text-4xl">💴</span>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          {t('title')}
        </h1>
        <p className="text-center text-blue-700 text-base font-medium mb-5">
          {t('subtitle')}
        </p>
        <p className="text-center text-gray-600 text-base leading-relaxed mb-8 px-2">
          {t('description')}
        </p>

        <Link href={`/${locale}/eligibility`}>
          <Button variant="nenkin" size="xl" className="w-full shadow-lg touch-manipulation">
            {t('cta')}
          </Button>
        </Link>
        <p className="text-center text-sm text-gray-500 mt-3">{t('ctaNote')}</p>
      </div>
    </section>
  );
}

// =====================
// Stats Warning Section
// =====================
export function StatsWarning() {
  const t = useTranslations('landing');

  return (
    <section className="px-4 py-6 bg-orange-50 border-y border-orange-200">
      <div className="max-w-lg mx-auto">
        <div className="flex items-start gap-4 mb-5">
          <div className="w-12 h-12 rounded-full bg-orange-500 text-white flex items-center justify-center text-2xl flex-shrink-0 shadow-md">
            ⚠️
          </div>
          <div>
            <div className="font-bold text-orange-800 text-lg mb-2">
              {t('warning.title')}
            </div>
            <p className="text-orange-700 text-base leading-relaxed">
              {t('warning.description')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <StatCard value="83" suffix="万件" label={t('stats.totalCases')} sublabel={t('stats.totalCasesPeriod')} />
          <StatCard value="200" suffix="万人+" label={t('stats.foreignResidents')} sublabel={t('stats.foreignResidentsYear')} />
          <StatCard value="50" suffix="%以上" label={t('stats.unclaimedRate')} isAlert />
        </div>

        <p className="text-sm text-gray-500 mt-4 text-center">
          出典：厚生労働省年金局資料(2024年)、出入国在留管理庁統計
        </p>
      </div>
    </section>
  );
}

function StatCard({
  value,
  suffix,
  label,
  sublabel,
  isAlert,
}: {
  value: string;
  suffix: string;
  label: string;
  sublabel?: string;
  isAlert?: boolean;
}) {
  return (
    <div className="bg-white rounded-lg p-3 text-center border border-orange-200">
      <div className={`stat-number text-2xl ${isAlert ? 'text-red-600' : 'text-orange-600'}`}>
        {value}{suffix}
      </div>
      <div className="text-xs text-gray-500 mt-1">
        {label}
        {sublabel && <><br />({sublabel})</>}
      </div>
    </div>
  );
}

// =====================
// Performance Section
// =====================
export function Performance() {
  const t = useTranslations('landing.performance');

  return (
    <section className="px-4 py-6 bg-white border-b">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-medium">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            {t('title')}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="card-blue rounded-lg p-4 text-center">
            <div className="stat-number text-3xl text-nenkin">347件</div>
            <div className="text-xs text-gray-600 mt-1">2025年 {t('applications')}</div>
          </div>
          <div className="card-blue rounded-lg p-4 text-center">
            <div className="stat-number text-3xl text-nenkin">2.1億円</div>
            <div className="text-xs text-gray-600 mt-1">{t('totalAmount')}</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 text-center">
          <div>
            <div className="text-lg font-bold text-gray-800">14{t('languages')}</div>
            <div className="text-xs text-gray-500">対応</div>
          </div>
          <div className="w-px h-8 bg-gray-200" />
          <div>
            <div className="text-lg font-bold text-gray-800">98.5%</div>
            <div className="text-xs text-gray-500">{t('approvalRate')}</div>
          </div>
          <div className="w-px h-8 bg-gray-200" />
          <div>
            <div className="text-lg font-bold text-gray-800">4.8</div>
            <div className="text-xs text-gray-500">{t('satisfaction')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

// =====================
// Language Banner
// =====================
export function LanguageBanner() {
  const [isLangModalOpen, setIsLangModalOpen] = useState(false);

  return (
    <>
      <section 
        className="bg-nenkin text-white px-4 py-3 cursor-pointer"
        onClick={() => setIsLangModalOpen(true)}
      >
        <button className="w-full flex items-center justify-center gap-2 touch-manipulation">
          <span className="text-lg">🌏</span>
          <span className="text-sm">他の言語で見る / View in your language</span>
          <span>→</span>
        </button>
      </section>

      <LanguageModal
        isOpen={isLangModalOpen}
        onClose={() => setIsLangModalOpen(false)}
      />
    </>
  );
}

// =====================
// Journey Selector
// =====================
export function JourneySelector() {
  const t = useTranslations('landing.journey');
  const locale = useLocale();

  const journeys = [
    { id: 'intern', icon: '👷', color: 'orange' },
    { id: 'ssw', icon: '🔧', color: 'blue' },
    { id: 'left', icon: '✈️', color: 'green' },
    { id: 'longterm', icon: '📊', color: 'purple' },
  ] as const;

  return (
    <section className="px-4 py-6 bg-gray-50">
      <div className="max-w-lg mx-auto">
        <h2 className="text-base font-bold text-gray-800 text-center mb-1">
          {t('title')}
        </h2>
        <p className="text-xs text-gray-500 text-center mb-4">{t('subtitle')}</p>

        <div className="space-y-2">
          {journeys.map((j) => (
            <Link
              key={j.id}
              href={`/${locale}/eligibility?journey=${j.id}`}
              className="card w-full rounded-lg p-3 flex items-center gap-3 text-left hover:border-nenkin transition-colors"
            >
              <div className={`w-10 h-10 rounded-lg bg-${j.color}-50 flex items-center justify-center text-xl`}>
                {j.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-800 text-sm">
                  {t(`${j.id}.title` as any)}
                </div>
                <div className="text-xs text-gray-500">
                  {t(`${j.id}.subtitle` as any)}
                </div>
              </div>
              <span className="text-gray-300">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================
// Thanks Section
// =====================
export function ThanksSection() {
  const t = useTranslations('landing.thanks');

  return (
    <section className="px-4 py-8 bg-white border-t">
      <div className="max-w-lg mx-auto text-center">
        <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-3">
          <span className="text-2xl">🙏</span>
        </div>
        <h2 className="text-base font-bold text-gray-800 mb-2">{t('title')}</h2>
        <p className="text-sm text-gray-600 leading-relaxed">{t('description')}</p>
      </div>
    </section>
  );
}

// =====================
// Testimonials
// =====================
export function Testimonials() {
  const t = useTranslations('landing.testimonials');

  const testimonials = [
    {
      name: 'Nguyễn Thị Hoa',
      country: 'ベトナム',
      flag: '🇻🇳',
      visa: '技能実習3年',
      quote: '自分の言語で案内があり安心でした',
      amount: 520000,
      color: 'red',
    },
    {
      name: 'Budi Santoso',
      country: 'インドネシア',
      flag: '🇮🇩',
      visa: '特定技能5年',
      quote: '期限ギリギリでしたが間に合いました',
      amount: 890000,
      color: 'blue',
    },
    {
      name: 'Maria Santos',
      country: 'フィリピン',
      flag: '🇵🇭',
      visa: '介護4年',
      quote: '書類が用意されていて、郵送するだけでした',
      amount: 680000,
      color: 'yellow',
    },
  ];

  return (
    <section className="px-4 py-6 bg-gray-50 border-t">
      <div className="max-w-lg mx-auto">
        <h2 className="text-base font-bold text-gray-800 text-center mb-4">
          {t('title')}
        </h2>

        <div className="space-y-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className={`card rounded-lg p-4 border-l-4 border-l-${item.color}-400`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{item.flag}</span>
                <div>
                  <div className="font-medium text-gray-800 text-sm">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.visa}</div>
                </div>
              </div>
              <p className="text-sm text-gray-600 italic">"{item.quote}"</p>
              <div className="text-xs text-green-600 font-medium mt-2">
                受取額：約¥{item.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================
// Official Links
// =====================
export function OfficialLinks() {
  const t = useTranslations('landing.links');

  const links = [
    {
      icon: '🏛️',
      label: t('nenkin'),
      url: 'https://www.nenkin.go.jp/faq/jukyu/seido/sonota-kyufu/dattai-ichiji/index.html',
    },
    {
      icon: '📄',
      label: t('forms'),
      url: 'https://www.nenkin.go.jp/useful/forms/index.html',
    },
    {
      icon: '📞',
      label: t('office'),
      url: 'https://www.nenkin.go.jp/section/soudan/index.html',
    },
  ];

  return (
    <section className="px-4 py-6 bg-blue-50 border-t">
      <div className="max-w-lg mx-auto">
        <h3 className="text-sm font-bold text-gray-700 mb-3">📎 {t('title')}</h3>
        <div className="space-y-2">
          {links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card rounded-lg p-3 flex items-center justify-between hover:border-nenkin transition-colors"
            >
              <div className="flex items-center gap-2 text-nenkin text-sm">
                <span className="text-lg">{link.icon}</span>
                <span>{link.label}</span>
              </div>
              <span className="text-gray-400">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// =====================
// Footer
// =====================
export function Footer() {
  const t = useTranslations('footer');
  const locale = useLocale();

  return (
    <footer className="bg-gray-800 text-white px-4 py-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded bg-white flex items-center justify-center">
            <span className="text-nenkin font-bold text-xs">年</span>
          </div>
          <span className="font-bold text-sm">NenkinBack</span>
        </div>
        <p className="text-xs text-gray-400 mb-3">
          本サービスは日本年金機構の公式情報に基づき、
          <br />
          外国人の方の脱退一時金申請をサポートします。
        </p>
        <p className="text-xs text-gray-500">
          © 2026 SUGUKURU Co., Ltd. All rights reserved.
        </p>
        <div className="flex gap-4 mt-2 text-xs text-gray-500">
          <Link href={`/${locale}/terms`} className="hover:text-white transition-colors">
            利用規約
          </Link>
          <Link href={`/${locale}/privacy`} className="hover:text-white transition-colors">
            プライバシー
          </Link>
          <Link href={`/${locale}/contact`} className="hover:text-white transition-colors">
            お問い合わせ
          </Link>
        </div>
      </div>
    </footer>
  );
}
