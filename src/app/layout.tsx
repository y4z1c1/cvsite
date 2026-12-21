import type { Metadata, Viewport } from 'next';
import { Courier_Prime } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import './devices.css';
import { Providers } from './providers';

// One typeface for everything: Courier Prime, a typewriter face in the
// Courier New mould, drawn for screens. latin-ext covers ı, ş and ğ.
const courier = Courier_Prime({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-courier',
  display: 'swap',
});

const SITE_URL = 'https://yusufanilyazici.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Yusuf Anıl Yazıcı — computer engineer',
  openGraph: { siteName: 'Yusuf Anıl Yazıcı', type: 'profile' },
  twitter: { card: 'summary_large_image' },
};

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yusuf Anıl Yazıcı',
  jobTitle: 'Computer Engineer',
  url: SITE_URL,
  email: 'mailto:yusufanilyazici@gmail.com',
  sameAs: ['https://github.com/y4z1c1', 'https://www.linkedin.com/in/y4z1c1/'],
  worksFor: { '@type': 'Organization', name: 'Turkish Technology' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Boğaziçi University' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#eee6d3' },
    { media: '(prefers-color-scheme: dark)', color: '#111b15' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={courier.variable} suppressHydrationWarning>
      <head>
        {/* Reveal-on-scroll only hides content once we know JS will reveal it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }} />
        <Providers>{children}</Providers>
        {process.env.NEXT_PUBLIC_UMAMI_SRC && process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ? (
          <Script
            src={process.env.NEXT_PUBLIC_UMAMI_SRC}
            data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
