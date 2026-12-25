/**
 * Instrukcje skrótów Mimi (`/mimi/skroty/…`).
 *
 * Treść jest osobno, a nie w `dictionaries/`, bo każdy krok niesie ze sobą zrzuty
 * i położenie podświetlenia, a te różnią się między językami.
 */

/** Podświetlenie na zrzucie: x, y, szerokość, wysokość w punktach ekranu 402 × 874. */
export type Ring = readonly [x: number, y: number, width: number, height: number];

export interface Shot {
  /** Nazwa pliku bez rozszerzenia z `public/mimi/skroty/<język>/`. */
  src: string;
  alt: string;
  rings?: readonly Ring[];
}

export interface Step {
  title: string;
  body: readonly string[];
  /** Uwaga pod treścią kroku — tylko to, na czym łatwo się potknąć. */
  tip?: string;
  shots?: readonly Shot[];
}

export interface StepGroup {
  title: string;
  intro?: string;
  steps: readonly Step[];
}

export const GUIDE_SLUGS = [
  'wysylanie-sms',
  'nowe-wiadomosci',
  'nieprzeczytane',
  'polaczenia',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

export interface Guide {
  metaTitle: string;
  metaDescription: string;
  /** Tytuł i opis na karcie w spisie instrukcji. */
  cardTitle: string;
  cardDescription: string;
  /** Znacznik na karcie i pod tytułem, np. wymagana wersja Mimi. */
  badge?: string;
  title: string;
  lead: string;
  notice?: string;
  requirements: readonly string[];
  /** Teksty, które użytkownik wpisuje — z przyciskiem „Kopiuj”. */
  copy?: readonly { label: string; value: string }[];
  groups: readonly StepGroup[];
  older: { title: string; intro?: string; steps?: readonly string[] };
  problems: readonly { q: string; a: string }[];
}

export interface GuideUi {
  back: string;
  backToList: string;
  requirementsTitle: string;
  copyTitle: string;
  copyNote: string;
  copyButton: string;
  copied: string;
  problemsTitle: string;
  otherTitle: string;
  helpTitle: string;
  helpBody: string;
  helpButton: string;
  zoom: string;
  tipLabel: string;
  screensNote: string;
  olderLink: string;
}

export interface GuideHub {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  before: { title: string; items: readonly { title: string; body: string }[] };
  listTitle: string;
  /** Nazwy czynności Mimi w językach, dla których nie ma osobnej instrukcji. */
  names?: { title: string; intro: string; columns: readonly string[]; rows: readonly (readonly string[])[] };
}

export interface GuideContent {
  ui: GuideUi;
  hub: GuideHub;
  guides: Record<GuideSlug, Guide>;
}
