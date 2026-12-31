import { COPY, type Lang } from '@/content/copy';
import { PROJECTS } from '@/lib/projects';
import Section from './Section';
import { ExternalLink } from './ui';

// Each project is its name, linking to where it lives, and (when there is
// room) one line about it. This site itself is left out.
const LIST = PROJECTS.filter((p) => p.id !== 'cvsite');

export default function Projects({ lang }: { lang: Lang }) {
  return (
    <Section id="projects" title={COPY[lang].projects.title}>
      <ul className="space-y-1 sm:space-y-2">
        {LIST.map((p) => (
          <li key={p.id}>
            <h3 className="font-bold">
              <ExternalLink href={p.links[0].url}>{p.name}</ExternalLink>
            </h3>
            <p className="hidden text-[0.9rem] leading-snug text-ink-soft sm:block">{p.tagline[lang]}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
