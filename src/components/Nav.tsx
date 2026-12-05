'use client';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { COPY, type Lang } from '@/content/copy';

// Remembered so the middleware stops redirecting Turkish browsers to /tr
// once someone has picked English on purpose (and vice versa).
const rememberLang = (lang: Lang) => {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`;
};

const pill =
  'label-caps grid h-9 min-w-9 place-items-center rounded-full border border-rule px-2.5 text-ink-soft transition-colors hover:border-leaf-mid hover:text-ink';

function ThemeToggle({ lang }: { lang: Lang }) {
  const c = COPY[lang].nav;
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className={pill}
      aria-label={dark ? c.toLight : c.toDark}
      title={dark ? c.toLight : c.toDark}
    >
      <svg viewBox="0 0 20 20" className="h-[17px] w-[17px]" aria-hidden>
        {dark ? (
          <g fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
            <circle cx="10" cy="10" r="3.6" />
            <path d="M10 2.2v1.8M10 16v1.8M2.2 10H4M16 10h1.8M4.5 4.5l1.3 1.3M14.2 14.2l1.3 1.3M4.5 15.5l1.3-1.3M14.2 5.8l1.3-1.3" />
          </g>
        ) : (
          <path d="M15.6 12.6A6.6 6.6 0 0 1 7.4 4.4a6.6 6.6 0 1 0 8.2 8.2Z" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );
}

export default function Nav({ lang }: { lang: Lang }) {
  const c = COPY[lang].nav;
  const other: Lang = lang === 'en' ? 'tr' : 'en';
  return (
    <header className="flex items-center justify-end pt-6">
      <div className="flex items-center gap-2">
        <a
          href={other === 'tr' ? '/tr' : '/'}
          hrefLang={other}
          lang={other}
          onClick={() => rememberLang(other)}
          className={pill}
          aria-label={c.otherLabel}
          title={c.otherLabel}
        >
          {c.other}
        </a>
        <ThemeToggle lang={lang} />
      </div>
    </header>
  );
}
