// Every section is the same shape: a heading, an optional line under it, then content.
export default function Section({ id, title, lede, children }: { id: string; title: string; lede?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-20 scroll-mt-8 sm:mt-24" aria-labelledby={`${id}-title`} data-reveal>
      <h2 id={`${id}-title`} className="display text-[1.7rem] font-[600] leading-tight tracking-[-0.02em]">
        {title}
      </h2>
      {lede ? <p className="mt-2 text-ink-soft">{lede}</p> : null}
      <div className="mt-7">{children}</div>
    </section>
  );
}
