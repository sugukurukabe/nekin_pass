import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { locales, type Locale } from '@/i18n';
import { ToastProvider } from '@/components/ui';
import { DesktopHeader, MobileBottomNav } from '@/components/ui/Navigation';
import { SkipLink } from '@/components/ui/Accessibility';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { ChatWidget } from '@/components/ai/ChatWidget';
import { useTranslations } from 'next-intl';
import '@/app/globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s | NenkinBack',
    default: 'NenkinBack - 脱退一時金申請サポート',
  },
  description:
    '日本で働いた外国人の方の脱退一時金（年金返還金）申請サポートします。14言語対応。Lump-sum withdrawal payment support for foreign workers.',
  keywords: [
    '脱退一時金',
    'lump-sum withdrawal',
    '年金返還',
    'pension refund',
    '外国人',
    'foreign worker',
    '技能実習',
    '特定技能',
  ],
  authors: [{ name: 'SUGUKURU Co., Ltd.' }],
  openGraph: {
    title: 'NenkinBack - 脱退一時金申請サポート',
    description: '日本で働いた外国人の方の脱退一時金申請をサポートします',
    url: 'https://nenkinback.com',
    siteName: 'NenkinBack',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NenkinBack - 脱退一時金申請サポート',
    description: '日本で働いた外国人中方脱退一時金申請をサポートします',
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'NenkinBack',
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#003f8c',
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: Locale };
}

export default async function RootLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  // Enable static rendering with the correct locale
  setRequestLocale(locale);
  const messages = await getMessages();
  const a11y = messages.accessibility as Record<string, string>;

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen font-sans antialiased bg-gray-50">
        <GoogleAnalytics />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-nenkin focus:text-white focus:rounded-lg focus:font-medium focus:shadow-lg"
        >
          {a11y?.skipToMain || 'Skip to main content'}
        </a>

        <NextIntlClientProvider messages={messages} locale={locale}>
          <ToastProvider>
            {/* Desktop Header - hidden on mobile */}
            <div className="hidden md:block">
              <DesktopHeader />
            </div>

            {/* Main Content */}
            <main
              id="main-content"
              className="pb-20 md:pb-0"
              role="main"
              aria-label={a11y?.loading || 'Main content'}
            >
              {children}
            </main>

            {/* Mobile Bottom Navigation */}
            <div className="md:hidden">
              <MobileBottomNav />
            </div>

            {/* AI Chat Widget */}
            <ChatWidget />
          </ToastProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
