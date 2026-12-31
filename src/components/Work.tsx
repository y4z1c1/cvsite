import { COPY, type Lang } from '@/content/copy';
import { EXPERIENCES, type Experience } from '@/lib/career';
import Section from './Section';
import { delay, Logo } from './ui';

const WORK = EXPERIENCES.filter((e) => e.kind === 'work');
// Only the degree: the page is one screen long.
const EDUCATION = EXPERIENCES.filter((e) => e.id === 'bogazici');

// Each entry's logo (a file in /public/logos) and the site its tile links to,
// by experience id. Freelance has neither, and SuiCity's site is gone.
const MARKS: Record<string, { file: string; url?: string }> = {
  'turkish-tech': { file: 'turkish-technology.png', url: 'https://turkishtechnology.com' },
  riskoptima: { file: 'riskoptima.png', url: 'https://riskoptima.io' },
  suicity: { file: 'suicity.png' },
  bogazici: { file: 'bogazici.svg', url: 'https://bogazici.edu.tr' },
};

// "2025 –" or "2022 – 2024": the years an entry spans, counting earlier
// stints at the same company. Months are in the CV.
function years(e: Experience) {
  const all = [e, ...(e.previousPositions ?? [])].flatMap((p) => p.date.en.match(/\d{4}/g) ?? []).map(Number);
  const from = Math.min(...all);
  if (e.date.en.includes('Present')) return `${from} –`;
  const to = Math.max(...all);
  return from === to ? `${from}` : `${from} – ${to}`;
}

// One entry: logo, where, when, and (when there is room) as what. Rows
// appear one after another, starting `at` seconds in.
function Rows({ items, lang, at }: { items: Experience[]; lang: Lang; at: number }) {
  return (
    <ul className="space-y-1 sm:space-y-2">
      {items.map((e, i) => (
        <li key={e.id} className="rise flex gap-2.5 sm:gap-3" style={delay(at + i * 0.07)}>
          <Logo file={MARKS[e.id]?.file} href={MARKS[e.id]?.url} name={e.company} />
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-x-4">
              <h3 className="truncate font-bold sm:whitespace-normal">{e.company}</h3>
              <span className="label shrink-0 text-ink-faint">{years(e)}</span>
            </div>
            <p className="hidden text-[0.9rem] leading-snug text-ink-soft sm:block">{e.role[lang]}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Work({ lang }: { lang: Lang }) {
  return (
    <Section id="work" title={COPY[lang].work.title} at={0.3}>
      <Rows items={WORK} lang={lang} at={0.36} />
    </Section>
  );
}

export function Education({ lang }: { lang: Lang }) {
  return (
    <Section id="education" title={COPY[lang].roots.title} at={0.64}>
      <Rows items={EDUCATION} lang={lang} at={0.7} />
    </Section>
  );
}
