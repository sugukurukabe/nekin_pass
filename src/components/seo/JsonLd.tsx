import { Locale } from '@/i18n';

interface JsonLdProps {
  locale: Locale;
  type?: 'website' | 'organization' | 'faq';
}

export function JsonLd({ locale, type = 'website' }: JsonLdProps) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://nenkinback.com';

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'NenkinBack',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description:
      '脱退一時金申請サポートサービス。14言語対応で外国人労働者の年金返還をサポートします。',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+81-3-1234-5678',
      contactType: 'customer service',
      email: 'support@nenkinback.com',
      availableLanguage: [
        'ja',
        'en',
        'vi',
        'id',
        'tl',
        'zh',
        'my',
        'ne',
        'km',
        'th',
        'mn',
        'pt',
        'es',
        'ko',
      ],
    },
    sameAs: [
      'https://twitter.com/nenkinback',
      'https://www.facebook.com/nenkinback',
      'https://www.instagram.com/nenkinback',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'NenkinBack',
    url: `${baseUrl}/${locale}`,
    description:
      'Lump-sum withdrawal payment support for foreign workers in Japan. 14 languages supported.',
    inLanguage: locale,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${baseUrl}/${locale}/faq?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: '脱退一時金とは何ですか？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '脱退一時金は、日本の年金制度に加入していた外国人が帰国する際に、支払った年金保険料の一部を返還してもらえる制度です。',
        },
      },
      {
        '@type': 'Question',
        name: '申請の条件は？',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '日本国籍を持たない方で、6ヶ月以上年金に加入し、日本を出国してから2年以内に申請する必要があります。',
        },
      },
    ],
  };

  let schema;
  switch (type) {
    case 'organization':
      schema = organizationSchema;
      break;
    case 'faq':
      schema = faqSchema;
      break;
    default:
      schema = websiteSchema;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
