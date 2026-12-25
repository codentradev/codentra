import 'server-only';
import type { Locale } from '@/lib/i18n-config';
import type { GuideContent } from './types';

const contents: Record<Locale, () => Promise<GuideContent>> = {
  pl: () => import('./pl').then((m) => m.default),
  en: () => import('./en').then((m) => m.default),
};

export const getGuides = (locale: Locale): Promise<GuideContent> => contents[locale]();

export * from './types';
