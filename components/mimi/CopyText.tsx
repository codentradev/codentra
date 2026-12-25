'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Tekst do wpisania w Skrótach z przyciskiem kopiowania — bez spacji na końcu. */
export function CopyText({
  label,
  value,
  copy,
  copied,
}: {
  label: string;
  value: string;
  copy: string;
  copied: string;
}) {
  const [done, setDone] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      // Bez dostępu do schowka tekst da się zaznaczyć palcem (`select-all`).
    }
  };

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-ink-950/50 py-3 pl-5 pr-3">
      <div className="min-w-0">
        <div className="text-sm text-fg-muted">{label}</div>
        <div className="mt-0.5 select-all break-words font-medium text-fg">{value}</div>
      </div>
      <button
        type="button"
        onClick={onCopy}
        aria-label={`${copy}: ${value}`}
        className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-fg transition-colors hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal"
      >
        {done ? <Check size={16} className="text-brand-green" /> : <Copy size={16} />}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
