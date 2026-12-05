import type { Metadata } from 'next';
import Home from '@/components/Home';
import { COPY } from '@/content/copy';

const c = COPY.en.meta;

export const metadata: Metadata = {
  title: c.title,
  description: c.description,
  alternates: { canonical: '/', languages: { en: '/', tr: '/tr' } },
  openGraph: { title: c.title, description: c.description, url: '/', locale: 'en_US' },
  twitter: { title: c.title, description: c.description },
};

export default function Page() {
  return <Home lang="en" />;
}
