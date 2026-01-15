import { notFound } from 'next/navigation';
import { getRequestConfig } from 'next-intl/server';

// サポートする言語（14言語）
export const locales = [
  'ja',  // 日本語
  'en',  // English
  'vi',  // Tiếng Việt
  'id',  // Bahasa Indonesia
  'tl',  // Filipino
  'zh',  // 中文
  'my',  // မြန်မာ (Myanmar)
  'ne',  // नेपाली (Nepali)
  'km',  // ភាសាខ្មែរ (Khmer)
  'th',  // ไทย (Thai)
  'mn',  // Монгол (Mongolian)
  'pt',  // Português
  'es',  // Español
  'ko',  // 한국어
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'ja';

// 言語情報
export const languageInfo: Record<Locale, { name: string; flag: string; greeting: string }> = {
  ja: { name: '日本語', flag: '🇯🇵', greeting: '日本で働いてくれて、ありがとうございます' },
  en: { name: 'English', flag: '🇺🇸', greeting: 'Thank you for working in Japan' },
  vi: { name: 'Tiếng Việt', flag: '🇻🇳', greeting: 'Cảm ơn bạn đã làm việc tại Nhật Bản' },
  id: { name: 'Bahasa Indonesia', flag: '🇮🇩', greeting: 'Terima kasih telah bekerja di Jepang' },
  tl: { name: 'Filipino', flag: '🇵🇭', greeting: 'Salamat sa pagtrabaho sa Japan' },
  zh: { name: '中文', flag: '🇨🇳', greeting: '感谢您在日本工作' },
  my: { name: 'မြန်မာ', flag: '🇲🇲', greeting: 'ဂျပန်မှာ အလုပ်လုပ်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်' },
  ne: { name: 'नेपाली', flag: '🇳🇵', greeting: 'जापानमा काम गर्नुभएकोमा धन्यवाद' },
  km: { name: 'ភាសាខ្មែរ', flag: '🇰🇭', greeting: 'សូមអរគុណសម្រាប់ការធ្វើការនៅជប៉ុន' },
  th: { name: 'ไทย', flag: '🇹🇭', greeting: 'ขอบคุณที่ทำงานในญี่ปุ่น' },
  mn: { name: 'Монгол', flag: '🇲🇳', greeting: 'Японд ажилласанд баярлалаа' },
  pt: { name: 'Português', flag: '🇧🇷', greeting: 'Obrigado por trabalhar no Japão' },
  es: { name: 'Español', flag: '🇪🇸', greeting: 'Gracias por trabajar en Japón' },
  ko: { name: '한국어', flag: '🇰🇷', greeting: '일본에서 일해주셔서 감사합니다' },
};

export default getRequestConfig(async ({ locale }) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as Locale)) notFound();

  return {
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
