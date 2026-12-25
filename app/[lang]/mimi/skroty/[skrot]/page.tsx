import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Check } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { CopyText } from '@/components/mimi/CopyText';
import { GuideDetails, GuideHelp, GuideLinks, GuideSteps } from '@/components/mimi/GuideParts';
import { GuideText } from '@/components/mimi/GuideText';
import { getDictionary } from '@/lib/get-dictionary';
import { getGuides, GUIDE_SLUGS, type GuideSlug } from '@/lib/mimi-guides';
import { guideMetadata, resolveLang } from '@/lib/mimi-guides/meta';

type Props = { params: Promise<{ lang: string; skrot: string }> };

const isGuideSlug = (value: string): value is GuideSlug =>
  (GUIDE_SLUGS as readonly string[]).includes(value);

export function generateStaticParams() {
  return GUIDE_SLUGS.map((skrot) => ({ skrot }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: rawLang, skrot } = await params;
  if (!isGuideSlug(skrot)) return {};
  const lang = resolveLang(rawLang);
  const { guides } = await getGuides(lang);
  return guideMetadata(lang, `/mimi/skroty/${skrot}`, guides[skrot]);
}

export default async function MimiGuidePage({ params }: Props) {
  const { lang: rawLang, skrot } = await params;
  if (!isGuideSlug(skrot)) notFound();
  const lang = resolveLang(rawLang);
  const [dict, content] = await Promise.all([getDictionary(lang), getGuides(lang)]);
  const { ui } = content;
  const guide = content.guides[skrot];

  let next = 1;
  const groups = guide.groups.map((group) => {
    const start = next;
    next += group.steps.length;
    return { group, start };
  });

  return (
    <>
      <Navigation lang={lang} dict={dict.nav} />

      <main className="relative">
        <section className="relative overflow-hidden pb-12 pt-40 md:pt-48">
          <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
          <div className="container-x relative max-w-6xl">
            <Link
              href={`/${lang}/mimi/skroty`}
              className="mb-8 inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft size={14} aria-hidden />
              {ui.backToList}
            </Link>
            <h1 className="max-w-3xl text-balance font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              <GuideText plain>{guide.title}</GuideText>
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted">
              <GuideText>{guide.lead}</GuideText>
            </p>
            {guide.notice && (
              <p className="mt-6 max-w-2xl rounded-2xl border border-brand-yellow/25 bg-brand-yellow/[0.07] px-5 py-4 text-pretty leading-relaxed text-fg/90">
                <GuideText>{guide.notice}</GuideText>
              </p>
            )}
          </div>
        </section>

        <section className="container-x max-w-6xl pb-6">
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="font-display text-lg font-semibold text-fg">{ui.requirementsTitle}</h2>
              <ul className="mt-4 flex flex-col gap-3 text-fg-muted">
                {guide.requirements.map((r) => (
                  <li key={r} className="flex items-start gap-3">
                    <Check size={18} aria-hidden className="mt-1 shrink-0 text-brand-green" />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-pretty text-sm leading-relaxed text-fg-muted">
                {ui.screensNote}{' '}
                <a
                  href="#starszy-ios"
                  className="text-brand-teal underline decoration-brand-teal/30 underline-offset-2 hover:decoration-brand-teal"
                >
                  {ui.olderLink}
                </a>
              </p>
            </div>
            {guide.copy && (
              <div>
                <h2 className="font-display text-lg font-semibold text-fg">{ui.copyTitle}</h2>
                <div className="mt-4 flex flex-col gap-3">
                  {guide.copy.map((c) => (
                    <CopyText key={c.label} {...c} copy={ui.copyButton} copied={ui.copied} />
                  ))}
                </div>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-fg-muted">{ui.copyNote}</p>
              </div>
            )}
          </div>
        </section>

        {groups.map(({ group, start }) => (
          <GuideSteps key={group.title} group={group} start={start} lang={lang} ui={ui} />
        ))}

        <section className="container-x max-w-6xl py-10 md:py-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
            {ui.problemsTitle}
          </h2>
          <div className="mt-6 grid max-w-3xl gap-3">
            <GuideDetails title={guide.older.title} id="starszy-ios">
              {guide.older.intro && (
                <p>
                  <GuideText>{guide.older.intro}</GuideText>
                </p>
              )}
              {guide.older.steps && (
                <ol className="mt-3 flex list-decimal flex-col gap-2 pl-5 marker:text-fg-subtle">
                  {guide.older.steps.map((s) => (
                    <li key={s} className="pl-1">
                      <GuideText>{s}</GuideText>
                    </li>
                  ))}
                </ol>
              )}
            </GuideDetails>
            {guide.problems.map((p) => (
              <GuideDetails key={p.q} title={p.q}>
                <p>
                  <GuideText>{p.a}</GuideText>
                </p>
              </GuideDetails>
            ))}
          </div>
        </section>

        <section className="container-x max-w-6xl pb-24">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
            {ui.otherTitle}
          </h2>
          <div className="mt-6 max-w-3xl">
            <GuideLinks content={content} slugs={GUIDE_SLUGS.filter((s) => s !== skrot)} lang={lang} />
          </div>
          <div className="mt-14">
            <GuideHelp ui={ui} />
          </div>
        </section>
      </main>

      <Footer lang={lang} dict={dict.footer} />
    </>
  );
}
