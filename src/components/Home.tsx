import { COPY, type Lang } from '@/content/copy';
import { LINKS } from '@/lib/links';
import ContactForm from './ContactForm';
import Hero from './Hero';
import Nav from './Nav';
import Projects, { Craft } from './Projects';
import Reveal from './Reveal';
import Section from './Section';
import Work, { Education } from './Work';

function Contact({ lang }: { lang: Lang }) {
  const c = COPY[lang].contact;
  return (
    <Section id="contact" title={c.title} lede={c.lede}>
      <a href={LINKS.email} className="display link text-[1.4rem] break-all">
        yusufanilyazici@gmail.com
      </a>
      <div className="mt-8">
        <ContactForm lang={lang} />
      </div>
    </Section>
  );
}

// Footer art: grainy illustrations made with ChatGPT image generation, one
// per theme. Only the visible one loads (the other is display:none + lazy).
const ART = {
  light: { name: 'leaves', w: [900, 1536] },
  dark: { name: 'night', w: [900, 1536] },
};

function ArtImg({ name, w, className }: { name: string; w: number[]; className: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized webp, decorative
    <img
      className={className}
      src={`/footer/${name}-${w[w.length - 1]}.webp`}
      srcSet={w.map((x) => `/footer/${name}-${x}.webp ${x}w`).join(', ')}
      sizes="100vw"
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

// The footer is the picture itself: it starts on a straight edge below the
// contact section, and the sign-off is set on its sky.
function Footer({ lang }: { lang: Lang }) {
  const c = COPY[lang].footer;
  return (
    <footer className="relative mt-24 sm:mt-28">
      <div className="footer-art" aria-hidden="true">
        <ArtImg {...ART.light} className="footer-art-light" />
        <ArtImg {...ART.dark} className="footer-art-dark" />
      </div>
      <div className="absolute inset-x-0 top-0 pt-[clamp(2rem,5vw,4rem)]">
        <p className="display text-[1.35rem] font-[500] italic">{c.grown}</p>
        <p className="label mt-2 text-ink-soft">{c.type}</p>
        <p className="label mt-1 text-ink-soft">© {new Date().getFullYear()} Yusuf Anıl Yazıcı</p>
      </div>
    </footer>
  );
}

// One narrow column, top to bottom. <html lang> comes from the shared root
// layout, so the Turkish page marks its own language here.
export default function Home({ lang }: { lang: Lang }) {
  return (
    <div lang={lang} className="page">
      <Nav lang={lang} />
      <main>
        <Hero lang={lang} />
        <Work lang={lang} />
        <Projects lang={lang} />
        <Craft lang={lang} />
        <Education lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
      <Reveal />
    </div>
  );
}
