import { delay } from './ui';

// Every section is the same shape: a small heading on a hairline, then
// content. `at` is when (in seconds) the heading appears.
export default function Section({ id, title, at, children }: { id: string; title: string; at: number; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="label section-title rise text-ink-faint" style={delay(at)}>
        {title}
      </h2>
      <div className="mt-2">{children}</div>
    </section>
  );
}
