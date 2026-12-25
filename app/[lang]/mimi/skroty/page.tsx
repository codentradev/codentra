import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { GuideHelp } from '@/components/mimi/GuideParts';
import { GuideText } from '@/components/mimi/GuideText';
import { getDictionary } from '@/lib/get-dictionary';
import { getGuides, GUIDE_SLUGS, type GuideSlug } from '@/lib/mimi-guides';
import { guideMetadata, resolveLang } from '@/lib/mimi-guides/meta';

type Props = { params: Promise<{ lang: string }> };

/** Zrzut gotowego skrótu na karcie. */
const PREVIEW: Record<GuideSlug, string> = {
  'wysylanie-sms': 'sms-gotowy',
  'nowe-wiadomosci': 'new-gotowy',
  nieprzeczytane: 'unr-pola',
  polaczenia: 'call-gotowy',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = resolveLang((await params).lang);
  const { hub } = await getGuides(lang);
  return guideMetadata(lang, '/mimi/skroty', hub);
}

export default async function MimiGuidesPage({ params }: Props) {
  const lang = resolveLang((await params).lang);
  const [dict, content] = await Promise.all([getDictionary(lang), getGuides(lang)]);
  const { hub, ui, guides } = content;

  return (
    <>
      <Navigation lang={lang} dict={dict.nav} />

      <main className="relative">
        <section className="relative overflow-hidden pb-14 pt-40 md:pt-48">
          <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
          <div className="container-x relative max-w-6xl">
            <Link
              href={`/${lang}/mimi`}
              className="mb-8 inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowLeft size={14} aria-hidden />
              {ui.back}
            </Link>
            <h1 className="text-balance font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              {hub.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted">
              <GuideText>{hub.lead}</GuideText>
            </p>
          </div>
        </section>

        <section className="container-x max-w-6xl pb-16">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">
            {hub.listTitle}
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {GUIDE_SLUGS.map((slug) => {
              const g = guides[slug];
              return (
                <li key={slug}>
                  <Link
                    href={`/${lang}/mimi/skroty/${slug}`}
                    className="group flex h-full gap-5 overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-800/40 pl-6 transition-colors hover:border-white/20 md:pl-8"
                  >
                    <span className="flex min-w-0 flex-1 flex-col items-start py-6 md:py-8">
                      <span className="font-display text-xl font-semibold leading-snug text-fg">
                        <GuideText plain>{g.cardTitle}</GuideText>
                      </span>
                      <span className="mt-3 text-pretty leading-relaxed text-fg-muted">
                        <GuideText>{g.cardDescription}</GuideText>
                      </span>
                      {g.badge && <span className="badge mt-4">{g.badge}</span>}
                      <ArrowUpRight
                        size={20}
                        aria-hidden
                        className="mt-auto box-content pt-5 text-brand-teal"
                      />
                    </span>
                    <span className="relative w-[38%] max-w-[190px] shrink-0 self-stretch pt-6">
                      <Image
                        src={`/mimi/skroty/${lang}/${PREVIEW[slug]}.webp`}
                        alt=""
                        width={804}
                        height={1748}
                        sizes="190px"
                        className="absolute right-[-14px] top-8 h-auto w-full rounded-[22px] ring-1 ring-white/10 transition-transform duration-300 group-hover:-translate-y-1"
                      />
                      <span aria-hidden className="block h-56" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="container-x max-w-6xl pb-16">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">
            {hub.before.title}
          </h2>
          <dl className="mt-6 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {hub.before.items.map((item) => (
              <div key={item.title} className="border-t border-white/[0.08] pt-5">
                <dt className="font-display font-semibold text-fg">{item.title}</dt>
                <dd className="mt-2 text-pretty leading-relaxed text-fg-muted">
                  <GuideText>{item.body}</GuideText>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {hub.names && (
          <section className="container-x max-w-6xl pb-16">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-fg">
              {hub.names.title}
            </h2>
            <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-fg-muted">
              {hub.names.intro}
            </p>
            <div className="-mx-6 mt-6 overflow-x-auto px-6">
              <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-white/15 text-fg">
                    {hub.names.columns.map((c) => (
                      <th key={c} scope="col" className="py-3 pr-6 font-semibold">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {hub.names.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-white/[0.06] text-fg-muted">
                      {row.map((cell) => (
                        <td key={cell} className="py-3 pr-6 align-top">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <section className="container-x max-w-6xl pb-24">
          <GuideHelp ui={ui} />
        </section>
      </main>

      <Footer lang={lang} dict={dict.footer} />
    </>
  );
}
