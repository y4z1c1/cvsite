import { COPY, type Lang } from '@/content/copy';
import { CRAFT } from '@/lib/career';
import { PROJECTS, type Project } from '@/lib/projects';
import { Laptop, Phone, Tv } from './Device';
import LiveStats from './LiveStats';
import Section from './Section';
import { ExternalLink } from './ui';

function Shot({ p }: { p: Project }) {
  if (!p.shot) return null;
  const alt = `${p.name} screenshot`;
  if (p.shot.device === 'tv') return <Tv src={p.shot.src} alt={alt} className="mt-6 w-full" />;
  return (
    <div className="relative mt-6 pb-[6%]">
      <Laptop src={p.shot.src} alt={alt} className={p.shot.phone ? 'w-[88%]' : 'w-full'} />
      {p.shot.phone ? <Phone src={p.shot.phone} alt={`${p.name} on a phone`} className="absolute bottom-0 right-0 w-[22%]" /> : null}
    </div>
  );
}

export default function Projects({ lang }: { lang: Lang }) {
  return (
    <Section id="projects" title={COPY[lang].projects.title}>
      <ul>
        {PROJECTS.map((p) => (
          <li
            key={p.id}
            id={`project-${p.id}`}
            className="scroll-mt-8 border-t border-rule py-8 first:border-t-0 first:pt-0 last:pb-0"
          >
            <div>
              <h3 className="display text-[1.35rem] font-[600] leading-snug">{p.name}</h3>
              <p className="label text-ink-faint">{p.tagline[lang]}</p>
              <p className="mt-2.5 text-[0.97rem] text-ink-soft">{p.description[lang]}</p>
              {p.stats.length ? <LiveStats stats={p.stats.slice(0, 3)} lang={lang} /> : null}
              <p className="label mt-3 flex flex-wrap gap-x-4 gap-y-1">
                {p.links.map((l) => (
                  <ExternalLink key={l.url} href={l.url}>
                    {l.label}
                  </ExternalLink>
                ))}
              </p>
              <Shot p={p} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

// "How I work" replaces the old wall of language logos: one honest sentence,
// then where the tools actually get used.
export function Craft({ lang }: { lang: Lang }) {
  const c = COPY[lang].craft;
  return (
    <Section id="craft" title={c.title}>
      <p className="display text-[1.3rem] font-[380] italic leading-[1.4]">{c.statement}</p>
      <dl className="mt-7 divide-y divide-rule border-y border-rule">
        {CRAFT.map((g) => (
          <div key={g.id} className="grid gap-x-4 gap-y-0.5 py-3 sm:grid-cols-[9.5rem_1fr]">
            <dt className="label pt-0.5 text-ink-faint">{g.label[lang]}</dt>
            <dd className="text-[0.97rem]">{g.items.map((i) => i[lang]).join(' · ')}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
