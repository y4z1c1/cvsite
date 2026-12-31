// Every section is the same shape: a small heading, then content.
export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="label border-b border-rule pb-0.5 text-ink-faint">
        {title}
      </h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}
