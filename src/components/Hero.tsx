import type { CSSProperties } from 'react';
import { COPY, type Lang } from '@/content/copy';
import { LINKS } from '@/lib/links';
import Avatar from './Avatar';
import { Arrow, ExternalLink } from './ui';

const delay = (s: number) => ({ '--rise-delay': `${s}s` }) as CSSProperties;

export default function Hero({ lang }: { lang: Lang }) {
  const c = COPY[lang].hero;
  return (
    <section id="top" className="pt-8 sm:pt-12">
      <div className="rise">
        <Avatar alt={c.portrait} />
      </div>
      <p className="label-caps rise mt-7 text-ink-soft" style={delay(0.04)}>
        {c.role} · <span lang="tr">{c.place}</span>
      </p>
      <h1
        className="display rise mt-4 text-[clamp(2.75rem,10vw,4.25rem)] font-[600] leading-[0.95] tracking-[-0.03em]"
        style={delay(0.08)}
      >
        Yusuf Anıl
        <br />
        <em className="font-[400] text-leaf dark:text-leaf-light">Yazıcı</em>
      </h1>

      <p className="rise mt-8 text-[1.13rem] leading-relaxed text-ink-soft" style={delay(0.16)}>
        {c.lede}
      </p>

      <p className="label rise mt-5 text-ink-soft" style={delay(0.22)}>
        <span className="text-ink">{c.now}</span> — {c.nowText}
      </p>

      <div className="rise mt-8 flex flex-wrap items-center gap-3" style={delay(0.28)}>
        <a href={LINKS.cv} download="yusuf-anil-yazici-cv.pdf" className="btn">
          {c.cv} <Arrow dir="down" />
        </a>
        <a href="#contact" className="btn btn-ghost">
          {c.hello} <Arrow />
        </a>
      </div>

      <div className="label rise mt-6 flex flex-wrap gap-x-5 gap-y-2 text-ink-soft" style={delay(0.34)}>
        <ExternalLink href={LINKS.github}>GitHub</ExternalLink>
        <ExternalLink href={LINKS.linkedin}>LinkedIn</ExternalLink>
        <a className="link" href={LINKS.email}>
          yusufanilyazici@gmail.com
        </a>
      </div>
    </section>
  );
}
