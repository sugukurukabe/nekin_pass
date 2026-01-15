import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from '@/i18n';

export default createMiddleware({
  // サポートする言語リスト
  locales,
  // デフォルト言語
  defaultLocale,
  // URLにロケールを含めるか
  localePrefix: 'always',
});

export const config = {
  // マッチするパス（API、静的ファイルを除く）
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
