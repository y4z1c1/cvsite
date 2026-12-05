import type { Metadata } from 'next';
import Home from '@/components/Home';
import { COPY } from '@/content/copy';

const c = COPY.tr.meta;

export const metadata: Metadata = {
  title: c.title,
  description: c.description,
  alternates: { canonical: '/tr', languages: { en: '/', tr: '/tr' } },
  openGraph: { title: c.title, description: c.description, url: '/tr', locale: 'tr_TR' },
  twitter: { title: c.title, description: c.description },
};

export default function Page() {
  return <Home lang="tr" />;
}
