import type { MetadataRoute } from 'next';

// One page, two languages.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: 'https://yusufanilyazici.com', tr: 'https://yusufanilyazici.com/tr' };
  return [
    { url: languages.en, changeFrequency: 'monthly', priority: 1, alternates: { languages } },
    { url: languages.tr, changeFrequency: 'monthly', priority: 0.8, alternates: { languages } },
  ];
}
