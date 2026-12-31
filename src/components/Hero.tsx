import { COPY, type Lang } from '@/content/copy';
import { LINKS } from '@/lib/links';
import Avatar from './Avatar';
import Nav from './Nav';
import { ExternalLink } from './ui';

// Who I am, in a few plain lines: portrait, name, one sentence, links.
export default function Hero({ lang }: { lang: Lang }) {
  const c = COPY[lang].hero;
  return (
    <header>
      <div className="flex items-center gap-3">
        <Avatar alt={c.portrait} />
        <div className="min-w-0 flex-1">
          <h1 className="display text-[1.1rem] font-bold sm:text-[1.25rem] leading-tight">Yusuf Anıl Yazıcı</h1>
          <p className="label text-ink-soft">
            {c.role}
            <span className="hidden sm:inline">
              {' '}
              · <span lang="tr">{c.place}</span>
            </span>
          </p>
        </div>
        <Nav lang={lang} />
      </div>

      <p className="mt-4 text-ink-soft">{c.lede}</p>

      <div className="label mt-3 flex flex-wrap gap-x-5 gap-y-1 text-ink-soft">
        <a className="link" href={LINKS.cv} download="yusuf-anil-yazici-cv.pdf">
          {c.cv}
        </a>
        <ExternalLink href={LINKS.github}>GitHub</ExternalLink>
        <ExternalLink href={LINKS.linkedin}>LinkedIn</ExternalLink>
        <a className="link" href={LINKS.email}>
          yusufanilyazici@gmail.com
        </a>
      </div>
    </header>
  );
}
