import { COPY, type Lang } from '@/content/copy';
import { EXPERIENCES } from '@/lib/career';
import Section from './Section';

const WORK = EXPERIENCES.filter((e) => e.kind === 'work');
const EDUCATION = EXPERIENCES.filter((e) => e.kind === 'education');

const row = 'border-t border-rule py-6 first:border-t-0 first:pt-0 last:pb-0';

function Heading({ title, date }: { title: string; date: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="display text-[1.22rem] font-[500] leading-snug">{title}</h3>
      <span className="label text-ink-faint">{date}</span>
    </div>
  );
}

export default function Work({ lang }: { lang: Lang }) {
  const c = COPY[lang].work;
  return (
    <Section id="work" title={c.title}>
      <ul>
        {WORK.map((e) => (
          <li key={e.id} className={row}>
            <Heading title={e.role[lang]} date={e.date[lang]} />
            <p className="text-ink-soft">{e.company}</p>
            <ul className="mt-3 space-y-1 text-[0.97rem] text-ink-soft">
              {e.bullets[lang].map((b) => (
                <li key={b} className="relative pl-4 before:absolute before:left-0 before:text-leaf-mid before:content-['–']">
                  {b}
                </li>
              ))}
            </ul>
            {e.previousPositions?.map((p) => (
              <p key={p.date.en} className="label mt-3 text-ink-faint">
                {c.earlier}: {p.role[lang]}, {p.date[lang]}
              </p>
            ))}
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Education({ lang }: { lang: Lang }) {
  return (
    <Section id="education" title={COPY[lang].roots.title}>
      <ul>
        {EDUCATION.map((e) => (
          <li key={e.id} className={row}>
            <Heading title={e.company} date={e.date[lang]} />
            <p className="text-ink-soft">{e.role[lang]}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
