import { Fragment, type ReactNode } from 'react';

const OPEN = new Set(['„', '“']);

/** „SMS-ów” nie może się złamać na łączniku. */
function keepTogether(text: string): ReactNode {
  return text.split(/(SMS-\p{L}+)/u).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * Wyróżnia nazwy z ekranu, czyli wszystko w cudzysłowie: „Dodaj filtr”, “Add Filter”.
 *
 * Cudzysłowy bywają zagnieżdżone, bo tak brzmią napisy w Mimi
 * („Skrót „Mimi SMS” jest gotowy”), więc liczymy głębokość zamiast używać wyrażenia
 * regularnego. Otwierający cudzysłów angielski jest inny niż zamykający, polski też.
 */
export function GuideText({ children, plain }: { children: string; plain?: boolean }) {
  // W nagłówkach nazwy z ekranu mają ten sam kolor co reszta tekstu.
  if (plain) return <>{keepTogether(children)}</>;

  const parts: ReactNode[] = [];
  let depth = 0;
  let from = 0;

  for (let i = 0; i < children.length; i++) {
    const c = children[i]!;
    if (OPEN.has(c)) {
      if (depth === 0) {
        parts.push(keepTogether(children.slice(from, i)));
        from = i;
      }
      depth++;
    } else if (c === '”' && depth > 0) {
      depth--;
      if (depth === 0) {
        parts.push(
          <span className="font-medium text-fg">{keepTogether(children.slice(from, i + 1))}</span>,
        );
        from = i + 1;
      }
    }
  }
  parts.push(keepTogether(children.slice(from)));

  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{part}</Fragment>
      ))}
    </>
  );
}
