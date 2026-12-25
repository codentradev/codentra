import Link from 'next/link';
import { ArrowUpRight, Mail, Plus } from 'lucide-react';
import type { Locale } from '@/lib/i18n-config';
import type { GuideContent, GuideSlug, StepGroup } from '@/lib/mimi-guides/types';
import { GuideShot } from './GuideShot';
import { GuideText } from './GuideText';

export const CONTACT_EMAIL = 'hello@codentra.pl';

/** Kroki jednej części. Numeracja biegnie przez całą instrukcję, nie od nowa w każdej części. */
export function GuideSteps({
  group,
  start,
  lang,
  ui,
}: {
  group: StepGroup;
  start: number;
  lang: Locale;
  ui: GuideContent['ui'];
}) {
  return (
    <section className="container-x max-w-6xl py-10 md:py-14">
      <h2 className="font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
        {group.title}
      </h2>
      {group.intro && (
        <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-fg-muted">
          <GuideText>{group.intro}</GuideText>
        </p>
      )}

      <ol start={start} className="mt-8 flex flex-col">
        {group.steps.map((step, i) => (
          <li
            key={step.title}
            id={`krok-${start + i}`}
            className="grid scroll-mt-28 gap-x-12 gap-y-6 border-t border-white/[0.06] py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_auto]"
          >
            <div className="flex max-w-xl gap-4">
              <span
                aria-hidden
                className="flex h-9 min-w-9 items-center justify-center rounded-full border border-brand-teal/40 font-display text-base font-semibold tabular-nums text-brand-teal"
              >
                {start + i}
              </span>
              <div className="min-w-0 pt-1">
                <h3 className="text-balance font-display text-lg font-semibold leading-snug text-fg md:text-xl">
                  <GuideText plain>{step.title}</GuideText>
                </h3>
                <div className="mt-3 flex flex-col gap-3 text-pretty leading-relaxed text-fg-muted">
                  {step.body.filter(Boolean).map((line) => (
                    <p key={line}>
                      <GuideText>{line}</GuideText>
                    </p>
                  ))}
                </div>
                {step.tip && (
                  <p className="mt-5 rounded-xl bg-brand-yellow/[0.07] px-4 py-3 text-pretty text-[15px] leading-relaxed text-fg/85">
                    <span className="font-semibold text-brand-yellow">{ui.tipLabel}: </span>
                    <GuideText>{step.tip}</GuideText>
                  </p>
                )}
              </div>
            </div>

            {step.shots && (
              <div className="-mx-6 flex snap-x scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0">
                {step.shots.map((shot) => (
                  <GuideShot key={shot.src} shot={shot} lang={lang} zoom={ui.zoom} />
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Rozwijany blok w tym samym stylu co na stronie pomocy. */
export function GuideDetails({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <details
      id={id}
      className="group scroll-mt-28 rounded-2xl border border-white/[0.06] bg-ink-800/40 p-5 md:p-6 [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-fg">
        <span>
          <GuideText plain>{title}</GuideText>
        </span>
        <Plus
          size={18}
          aria-hidden
          className="shrink-0 text-brand-teal transition-transform group-open:rotate-45"
        />
      </summary>
      <div className="mt-3 text-pretty leading-relaxed text-fg-muted">{children}</div>
    </details>
  );
}

/** Odnośniki do pozostałych instrukcji. */
export function GuideLinks({
  content,
  slugs,
  lang,
}: {
  content: GuideContent;
  slugs: readonly GuideSlug[];
  lang: Locale;
}) {
  return (
    <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
      {slugs.map((slug) => {
        const g = content.guides[slug];
        return (
          <li key={slug}>
            <Link
              href={`/${lang}/mimi/skroty/${slug}`}
              className="group flex items-center justify-between gap-6 py-5"
            >
              <span>
                <span className="font-display font-semibold text-fg">
                  <GuideText plain>{g.cardTitle}</GuideText>
                </span>
                <span className="mt-1 block text-pretty text-sm leading-relaxed text-fg-muted">
                  <GuideText>{g.cardDescription}</GuideText>
                </span>
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden
                className="shrink-0 text-fg-subtle transition-colors group-hover:text-brand-teal"
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function GuideHelp({ ui }: { ui: GuideContent['ui'] }) {
  return (
    <div className="rounded-3xl border border-white/[0.08] bg-ink-900/60 p-8 md:p-10">
      <h2 className="font-display text-2xl font-semibold text-fg">{ui.helpTitle}</h2>
      <p className="mt-3 max-w-xl text-pretty leading-relaxed text-fg-muted">{ui.helpBody}</p>
      <a href={`mailto:${CONTACT_EMAIL}`} className="btn-primary mt-6 w-fit">
        <Mail size={16} aria-hidden />
        {ui.helpButton}
      </a>
    </div>
  );
}
