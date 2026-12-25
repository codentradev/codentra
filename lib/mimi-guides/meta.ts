import type { Metadata } from 'next';
import { OG_IMAGE } from '@/lib/seo';
import { i18n, type Locale } from '@/lib/i18n-config';

export function resolveLang(rawLang: string): Locale {
  return (i18n.locales as readonly string[]).includes(rawLang)
    ? (rawLang as Locale)
    : i18n.defaultLocale;
}

/** Metadane stron z instrukcjami; `path` bez prefiksu języka. */
export function guideMetadata(
  lang: Locale,
  path: string,
  page: { metaTitle: string; metaDescription: string },
): Metadata {
  const url = `https://codentra.pl/${lang}${path}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: url,
      languages: {
        pl: `https://codentra.pl/pl${path}`,
        en: `https://codentra.pl/en${path}`,
        'x-default': `https://codentra.pl${path}`,
      },
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      type: 'article',
      siteName: 'Codentra',
      images: [OG_IMAGE],
    },
  };
}
