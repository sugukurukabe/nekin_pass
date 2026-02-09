import { Metadata } from 'next';
import { Header } from '@/components/landing/Header';
import {
  Hero,
  StatsWarning,
  Performance,
  LanguageBanner,
  JourneySelector,
  ThanksSection,
  Testimonials,
  OfficialLinks,
  Footer,
} from '@/components/landing/LandingSections';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'NenkinBack - 脱退一時金申請サポート | 14言語対応',
  description:
    '日本で働いた外国人の方の脱退一時金（年金返還金）申請を完全サポート。14言語対応で安心・簡単に申請できます。Lump-sum withdrawal payment support for foreign workers in Japan.',
  keywords: [
    '脱退一時金',
    'lump-sum withdrawal',
    '年金返還',
    'pension refund japan',
    '外国人労働者',
    'foreign worker',
    '技能実習',
    '特定技能',
    'nenkin',
  ],
  openGraph: {
    title: 'NenkinBack - 脱退一時金申請サポート',
    description: '14言語対応の脱退一時金申請サポートサービス。簡単・安心・確実に申請できます。',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd locale="ja" type="website" />
      <main className="min-h-screen">
        <Header />
        <Hero />
        <StatsWarning />
        <Performance />
        <LanguageBanner />
        <JourneySelector />
        <ThanksSection />
        <Testimonials />
        <OfficialLinks />
        <Footer />
      </main>
    </>
  );
}
