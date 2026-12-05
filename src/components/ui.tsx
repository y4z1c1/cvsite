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
