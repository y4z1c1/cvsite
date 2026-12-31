import { COPY, type Lang } from '@/content/copy';
import { PROJECTS } from '@/lib/projects';
import LiveStats from './LiveStats';
import Section from './Section';
import { delay, ExternalLink, Logo } from './ui';

// Each project is its logo, its name linking to where it lives, its numbers
// if it has any, and (when there is room) one line about it. This site
// itself is left out.
const LIST = PROJECTS.filter((p) => p.id !== 'cvsite');

// Files in /public/logos, by project id. The rest show an initial.
const LOGOS: Record<string, string> = { bogazicicim: 'bogazicicim.png', planstudio: 'planstudio.png' };

const AT = 0.42;

export default function Projects({ lang }: { lang: Lang }) {
  return (
    <Section id="projects" title={COPY[lang].projects.title} at={AT - 0.06}>
      <ul className="space-y-1 sm:space-y-2">
        {LIST.map((p, i) => {
          const at = AT + i * 0.07;
          return (
            <li key={p.id} className="rise flex gap-2.5 sm:gap-3" style={delay(at)}>
              <Logo file={LOGOS[p.id]} href={p.links[0].url} name={p.name} />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold">
                  <ExternalLink href={p.links[0].url}>{p.name}</ExternalLink>
                </h3>
                <p className="hidden text-[0.9rem] leading-snug text-ink-soft sm:block">{p.tagline[lang]}</p>
                {p.stats.length ? <LiveStats stats={p.stats.slice(0, 3)} lang={lang} wait={at + 0.15} /> : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
