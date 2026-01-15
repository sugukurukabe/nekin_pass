import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// サポートする言語
export const locales = [
  'ja', 'en', 'vi', 'id', 'tl', 'zh', 
  'my', 'ne', 'km', 'th', 'mn', 'pt', 'es', 'ko'
] as const;

export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ locale }) => {
  // Validate locale
  if (!locales.includes(locale as Locale)) notFound();

  return {
    messages: (await import(`./messages/${locale}.json`)).default
  };
});
