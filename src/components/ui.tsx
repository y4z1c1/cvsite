import type { CSSProperties } from 'react';

// The few glyphs the page needs, drawn in the same stroke weight as the
// illustrations instead of pulling in an icon library.

export function Arrow({ className = 'h-[0.9em] w-[0.9em]', dir = 'right' }: { className?: string; dir?: 'right' | 'down' | 'up-right' }) {
  const rot = dir === 'down' ? 90 : dir === 'up-right' ? -45 : 0;
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M2 8.2h11M8.6 3.6 13.2 8.2 8.6 12.8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ExternalLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link inline-flex items-center gap-1 ${className}`}>
      {children}
      <Arrow dir="up-right" className="h-[0.8em] w-[0.8em] opacity-60" />
    </a>
  );
}

/** Inline style that starts an element's `.rise` (or line draw) `s` seconds in. */
export const delay = (s: number) => ({ '--rise-delay': `${s.toFixed(2)}s` }) as CSSProperties;

/**
 * A logo tile. `file` is a name in /public/logos; without one the tile shows
 * the name's initial. With `href` the tile is a link (labelled with the
 * name); without, it is decoration next to the name it sits beside.
 */
export function Logo({ file, name, href }: { file?: string; name: string; href?: string }) {
  const mark = file ? (
    // eslint-disable-next-line @next/next/no-img-element -- tiny pre-sized logo
    <img src={`/logos/${file}`} alt="" width={32} height={32} decoding="async" />
  ) : (
    name[0]
  );
  return href ? (
    <a className="logo" href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name}>
      {mark}
    </a>
  ) : (
    <span className="logo" aria-hidden>
      {mark}
    </span>
  );
}
