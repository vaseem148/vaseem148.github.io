import type { MetadataRoute } from 'next';
import { SITE } from '@/content/me';
import { home, work } from '@/content/ui';
import { SLUGS } from '@/lib/towers';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [home, ...SLUGS.map((slug) => (locale: 'en' | 'ar') => work(locale, slug))];
  return pages.flatMap((path) => {
    const languages = { en: SITE + path('en'), ar: SITE + path('ar') };
    return [languages.en, languages.ar].map((url) => ({ url, alternates: { languages } }));
  });
}
