import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@fontsource-variable/instrument-sans';
import '@fontsource-variable/kufam';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@/app/globals.css';
import { ME, SITE } from '@/content/me';
import { UI, home, type Locale } from '@/content/ui';
import { FIRST_SKY } from '@/lib/first-sky';

/** The frame around every page. Each language has its own, because `lang` and `dir` belong to the whole document. */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
      data-sky="night"
      suppressHydrationWarning
    >
      {/* eslint-disable-next-line @next/next/no-head-element -- this is the root of an App Router page */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: FIRST_SKY }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

export const viewport: Viewport = {
  themeColor: '#0c1426',
  colorScheme: 'dark light',
};

const PICTURE = { url: '/og.jpg', width: 1200, height: 630 };

export function metadata(locale: Locale): Metadata {
  const t = UI[locale];
  return {
    metadataBase: new URL(SITE),
    title: { default: t.title, template: `%s · ${locale === 'ar' ? ME.arabicName : ME.name}` },
    description: t.description,
    authors: [{ name: ME.name, url: SITE }],
    alternates: alternates(locale, ''),
    openGraph: {
      type: 'website',
      siteName: ME.name,
      title: t.title,
      description: t.description,
      url: home(locale),
      locale: locale === 'ar' ? 'ar_AE' : 'en_AE',
      images: [{ ...PICTURE, alt: t.still }],
    },
    twitter: { card: 'summary_large_image', images: [PICTURE.url] },
  };
}

export const alternates = (locale: Locale, path: string) => ({
  canonical: home(locale) + path,
  languages: { en: home('en') + path, ar: home('ar') + path, 'x-default': home('en') + path },
});
