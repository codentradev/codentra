import Image from 'next/image';
import type { Locale } from '@/lib/i18n-config';
import type { Shot } from '@/lib/mimi-guides/types';

/** Ekran iPhone’a 17 w punktach — w tych jednostkach podane są podświetlenia. */
const SCREEN = { width: 402, height: 874 };
/** Zrzuty zapisane są w podwójnej gęstości. */
const FILE = { width: 804, height: 1748 };

const pct = (value: number, of: number) => `${((value / of) * 100).toFixed(3)}%`;

/**
 * Zrzut ekranu w ramce telefonu. Miejsce do stuknięcia zaznacza ramka narysowana
 * w HTML, więc sam zrzut zostaje taki, jaki zrobił symulator.
 */
export function GuideShot({ shot, lang, zoom }: { shot: Shot; lang: Locale; zoom: string }) {
  const src = `/mimi/skroty/${lang}/${shot.src}.webp`;

  return (
    <a
      href={src}
      target="_blank"
      rel="noopener"
      title={zoom}
      className="group block w-[218px] shrink-0 snap-start rounded-[34px] border border-white/10 bg-ink-950 p-[7px] shadow-[0_18px_50px_rgba(0,0,0,0.45)] transition-colors hover:border-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
    >
      <span className="relative block overflow-hidden rounded-[27px]">
        <Image
          src={src}
          alt={shot.alt}
          width={FILE.width}
          height={FILE.height}
          // Pliki mają już docelowy rozmiar i format. Przeliczanie ich na serwerze przy
          // pierwszym wejściu trwało na produkcji 7–9 s na stronę.
          unoptimized
          className="block h-auto w-full"
        />
        {/* Wyspa: na części zrzutów symulator jej nie rysuje. */}
        <span
          aria-hidden
          className="absolute left-[34.4%] top-[1.55%] h-[4.25%] w-[31.2%] rounded-full bg-black"
        />
        {shot.rings?.map(([x, y, w, h]) => (
          <span
            key={`${x}-${y}`}
            aria-hidden
            className="absolute rounded-[10px] border-[2.5px] border-brand-orange shadow-[0_0_0_3px_rgba(245,141,42,0.28)]"
            style={{
              left: pct(x, SCREEN.width),
              top: pct(y, SCREEN.height),
              width: pct(w, SCREEN.width),
              height: pct(h, SCREEN.height),
            }}
          />
        ))}
      </span>
    </a>
  );
}
