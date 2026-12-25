import type { MetadataRoute } from 'next';
import { i18n } from '@/lib/i18n-config';
import { GUIDE_SLUGS } from '@/lib/mimi-guides/types';

const BASE = 'https://codentra.pl';

// Ścieżki (bez prefiksu języka) wraz z priorytetem i częstotliwością zmian.
const PATHS: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }> = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/oprogramowanie-dedykowane', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/wdrozenia-ai', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/contivo', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/contivo/ksiegowosc-ai', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/contivo/alternatywa-dla-optima-enova-symfonia', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/mimi', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/mimi/skroty', priority: 0.8, changeFrequency: 'monthly' },
  ...GUIDE_SLUGS.map((slug) => ({
    path: `/mimi/skroty/${slug}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  })),
  { path: '/mimi/prywatnosc', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/mimi/warunki', priority: 0.4, changeFrequency: 'yearly' },
  { path: '/mimi/pomoc', priority: 0.6, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PATHS.flatMap(({ path, priority, changeFrequency }) =>
    i18n.locales.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
      alternates: {
        languages: {
          ...Object.fromEntries(i18n.locales.map((l) => [l, `${BASE}/${l}${path}`])),
          // Adres bez prefiksu języka — middleware kieruje na wersję właściwą
          // dla kraju gościa.
          'x-default': `${BASE}${path || '/'}`,
        },
      },
    })),
  );
}
