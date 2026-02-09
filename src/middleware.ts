import createMiddleware from 'next-intl/middleware';
import { locales, defaultLocale } from '@/i18n';
import { updateSession } from '@/lib/supabase/middleware';
import { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware({
  // サポートする言語リスト
  locales,
  // デフォルト言語
  defaultLocale,
  // URLにロケールを含めるか
  localePrefix: 'always',
});

export async function middleware(request: NextRequest) {
  // First, handle Supabase session
  const supabaseResponse = await updateSession(request);
  
  // If Supabase middleware returned a redirect, return it
  if (supabaseResponse.status === 307 || supabaseResponse.status === 308) {
    return supabaseResponse;
  }
  
  // Then, handle i18n
  return intlMiddleware(request);
}

export const config = {
  // マッチするパス（API、静的ファイルを除く）
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
