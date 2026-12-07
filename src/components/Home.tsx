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
// The "-cut" files have the plants cut out: leaves are fully opaque, and only
// the picture's own background fades to transparent towards the top.
const ART = {
  light: { name: 'leaves-cut', w: [900, 1536] },
  dark: { name: 'night-cut', w: [900, 1536] },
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

// The © line sits on the page itself, and the plants grow up out of the
// page right below it (the picture's background is faded out in the file).
function Footer() {
  return (
    <footer className="relative mt-24 sm:mt-28">
      <div className="relative z-10 pt-[clamp(2rem,5vw,4rem)]">
        <p className="label text-ink-soft">© {new Date().getFullYear()} Yusuf Anıl Yazıcı</p>
      </div>
      <div className="footer-art" aria-hidden="true">
        <ArtImg {...ART.light} className="footer-art-light" />
        <ArtImg {...ART.dark} className="footer-art-dark" />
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
      <Footer />
      <Reveal />
    </div>
  );
}
