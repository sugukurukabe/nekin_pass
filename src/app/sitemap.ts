import { MetadataRoute } from 'next';
import { locales } from '@/i18n';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://nenkinback.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/eligibility',
    '/register',
    '/documents',
    '/mypage',
    '/requirements',
    '/faq',
    '/terms',
    '/privacy',
    '/contact',
  ];

  const sitemap: MetadataRoute.Sitemap = [];

  // Generate URLs for all locales
  locales.forEach((locale) => {
    routes.forEach((route) => {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1.0 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${baseUrl}/${l}${route}`])
          ),
        },
      });
    });
  });

  return sitemap;
}
