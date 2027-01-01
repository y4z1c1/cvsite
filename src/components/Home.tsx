import type { Lang } from '@/content/copy';
import Hero from './Hero';
import { delay } from './ui';
import Projects from './Projects';
import Work, { Education } from './Work';
import Year from './Year';

// The whole site is one screen: who I am on top, then work and education
// beside projects (stacked on a phone). Nothing to scroll. <html lang> comes
// from the shared root layout, so the Turkish page marks its own language here.
export default function Home({ lang }: { lang: Lang }) {
  return (
    <div lang={lang} className="page flex min-h-dvh flex-col justify-center py-5 sm:py-8">
      <Hero lang={lang} />
      <main className="mt-5 grid gap-x-10 gap-y-4 sm:mt-8 sm:grid-cols-2">
        <div className="space-y-4 sm:space-y-6">
          <Work lang={lang} />
          <Education lang={lang} />
        </div>
        <Projects lang={lang} />
      </main>
      <footer className="rise mt-8 hidden sm:block" style={delay(0.9)}>
        <p className="label text-ink-faint">© <Year built={new Date().getFullYear()} /> Yusuf Anıl Yazıcı</p>
      </footer>
    </div>
  );
}
