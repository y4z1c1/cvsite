import { COPY, type Lang } from '@/content/copy';
import { EXPERIENCES, type Experience } from '@/lib/career';
import Section from './Section';

const WORK = EXPERIENCES.filter((e) => e.kind === 'work');
// Only the degree: the page is one screen long.
const EDUCATION = EXPERIENCES.filter((e) => e.id === 'bogazici');

// "2025 –" or "2022 – 2024": the years an entry spans, counting earlier
// stints at the same company. Months are in the CV.
function years(e: Experience) {
  const all = [e, ...(e.previousPositions ?? [])].flatMap((p) => p.date.en.match(/\d{4}/g) ?? []).map(Number);
  const from = Math.min(...all);
  if (e.date.en.includes('Present')) return `${from} –`;
  const to = Math.max(...all);
  return from === to ? `${from}` : `${from} – ${to}`;
}

// One entry: where, when, and (when there is room) as what.
function Rows({ items, lang }: { items: Experience[]; lang: Lang }) {
  return (
    <ul className="space-y-1 sm:space-y-2">
      {items.map((e) => (
        <li key={e.id}>
          <div className="flex items-baseline justify-between gap-x-4">
            <h3 className="truncate font-bold sm:whitespace-normal">{e.company}</h3>
            <span className="label shrink-0 text-ink-faint">{years(e)}</span>
          </div>
          <p className="hidden text-[0.9rem] leading-snug text-ink-soft sm:block">{e.role[lang]}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Work({ lang }: { lang: Lang }) {
  return (
    <Section id="work" title={COPY[lang].work.title}>
      <Rows items={WORK} lang={lang} />
    </Section>
  );
}

export function Education({ lang }: { lang: Lang }) {
  return (
    <Section id="education" title={COPY[lang].roots.title}>
      <Rows items={EDUCATION} lang={lang} />
    </Section>
  );
}
