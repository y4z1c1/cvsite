import type { TechId } from './career';
import type { MetricKey } from './liveStats';

type L10n = { en: string; tr: string };

export type Project = {
  id: string;
  name: string;
  tagline: L10n;
  description: L10n;
  tech: TechId[];
  /**
   * Platform numbers, formatted per-locale at render time. `value` is the
   * last-known-good fallback and is what renders until — or unless — the live
   * count for `metricKey` arrives from /api/stats. Stats without a `metricKey`
   * are static by definition.
   */
  stats: { value: number; metricKey?: MetricKey; label: L10n; /** shorter label for the one-line stats row */ short?: L10n }[];
  links: { label: string; url: string }[];
  /** Screenshot shown in a device frame. Files live in /public/projects. */
  shot?: { device: 'laptop' | 'tv'; src: string; phone?: string };
};

export const PROJECTS: Project[] = [
  {
    id: 'bogazicicim',
    name: 'Boğaziçi Çim',
    tagline: {
      en: 'course & teacher reviews + a forum for Boğaziçi students',
      tr: 'Boğaziçi öğrencileri için ders & hoca yorumları + forum',
    },
    description: {
      en: 'Where Boğaziçi students review courses, teachers and clubs, and argue on a forum. Built and run solo: product, backend, frontend, moderation and all the infrastructure.',
      tr: 'Boğaziçi öğrencilerinin dersleri, hocaları ve kulüpleri değerlendirip forumda tartıştığı yer. Tek başıma geliştirip yürütüyorum: ürün, backend, frontend, moderasyon ve tüm altyapı.',
    },
    tech: ['nextjs', 'typescript', 'supabase', 'docker', 'github-actions', 'cloudflare', 'hetzner'],
    // Live from bogazicicim.com/api/public/stats; these values are the
    // fallback. `courseTeacherReviews` is deliberately ONE combined count —
    // upstream attaches a review to a course x teacher pair, so splitting it
    // into separate course and teacher numbers would double-count.
    // `clubReviews` is disjoint from it.
    stats: [
      { value: 7036, metricKey: 'users', label: { en: 'users', tr: 'kullanıcı' } },
      { value: 19315, metricKey: 'courseTeacherReviews', label: { en: 'course & teacher reviews', tr: 'ders & hoca yorumu' }, short: { en: 'reviews', tr: 'yorum' } },
      { value: 59004, metricKey: 'forumPosts', label: { en: 'forum posts', tr: 'forum gönderisi' }, short: { en: 'posts', tr: 'gönderi' } },
      { value: 4425, metricKey: 'courses', label: { en: 'courses', tr: 'ders' } },
      { value: 2059, metricKey: 'teachers', label: { en: 'teachers', tr: 'hoca' } },
      { value: 2027, metricKey: 'clubReviews', label: { en: 'club reviews', tr: 'kulüp yorumu' } },
    ],
    links: [{ label: 'bogazicicim.com', url: 'https://bogazicicim.com' }],
    shot: { device: 'laptop', src: '/projects/bogazicicim-desktop.jpg', phone: '/projects/bogazicicim-phone.jpg' },
  },
  {
    id: 'opentiktok',
    name: 'OpenTikTok',
    tagline: {
      en: 'open-source TikTok app for Android TV & Google TV',
      tr: 'Android TV ve Google TV için açık kaynak TikTok uygulaması',
    },
    description: {
      en: "TikTok shut its own TV app down in 2025. OpenTikTok turns TikTok's website into a real TV app: its own player for the For You feed (the next video in about 0.2 s), comments, creators' pages and messages, all with the remote. Under 400 KB.",
      tr: "TikTok 2025'te kendi TV uygulamasını kapattı. OpenTikTok, TikTok'un web sitesini gerçek bir TV uygulamasına çeviriyor: For You akışı için kendi oynatıcısı (sonraki video yaklaşık 0,2 sn'de), yorumlar, içerik üretici sayfaları ve mesajlar, hepsi kumandayla. 400 KB'ın altında.",
    },
    tech: ['android', 'javascript'],
    stats: [],
    links: [{ label: 'github.com/y4z1c1/opentiktok', url: 'https://github.com/y4z1c1/opentiktok' }],
  },
  {
    id: 'falcon-launcher',
    name: 'Falcon Launcher',
    tagline: {
      en: 'an Apple TV–style home screen for Google TV',
      tr: 'Google TV için Apple TV tarzı bir ana ekran',
    },
    description: {
      en: 'A home screen for my own TV: a live background drawn from the album art of what is playing, Now Playing, indoor climate from a Bluetooth sensor, and WiZ lights on an isometric 3D floor plan of my flat, made from a PlanStudio scan.',
      tr: 'Kendi televizyonum için bir ana ekran: çalan şarkının albüm kapağından renk alan canlı arka plan, Now Playing, Bluetooth sensörden ev içi iklim ve PlanStudio taramasından yapılmış izometrik 3D ev planında WiZ lambaları.',
    },
    tech: ['kotlin', 'android', 'opengl'],
    stats: [],
    links: [{ label: 'github.com/y4z1c1/falcon-launcher', url: 'https://github.com/y4z1c1/falcon-launcher' }],
    shot: { device: 'tv', src: '/projects/falcon-home.jpg' },
  },
  {
    id: 'planstudio',
    name: 'PlanStudio',
    tagline: {
      en: '3D floor plans from phone scans: exact m², furniture that fits',
      tr: 'telefon taramasından 3D ev planı: kesin m², sığan mobilya',
    },
    description: {
      en: "Scan a home with Polycam and drop the file in: every room's area is measured exactly from the scan, real-scale furniture shows what fits, and a first-person walk mode with opening doors lets you tour it. Plain three.js, no build step.",
      tr: "Evi Polycam ile tara, dosyayı bırak: her odanın alanı taramadan kesin ölçülür, gerçek ölçekli mobilyalar neyin sığacağını gösterir, kapıları açılan birinci şahıs moduyla evi gezersin. Saf three.js, build adımı yok.",
    },
    tech: ['javascript', 'threejs', 'docker', 'cloudflare', 'hetzner'],
    stats: [],
    links: [
      { label: 'plan.yusufanilyazici.com', url: 'https://plan.yusufanilyazici.com' },
      { label: 'github.com/y4z1c1/planstudio', url: 'https://github.com/y4z1c1/planstudio' },
    ],
    shot: { device: 'laptop', src: '/projects/planstudio.jpg' },
  },
  {
    id: 'cvsite',
    name: 'yusufanilyazici.com',
    tagline: {
      en: 'this site',
      tr: 'bu site',
    },
    description: {
      en: 'Built from scratch with Next.js and Tailwind, statically rendered in English and Turkish, self-hosted on Hetzner behind Cloudflare.',
      tr: 'Next.js ve Tailwind ile sıfırdan yazıldı; Türkçe ve İngilizce statik olarak üretiliyor, Cloudflare arkasında Hetzner üzerinde kendi sunucumda.',
    },
    tech: ['nextjs', 'typescript', 'tailwind', 'docker', 'hetzner'],
    stats: [],
    links: [{ label: 'github.com/y4z1c1/cvsite', url: 'https://github.com/y4z1c1/cvsite' }],
  },
];
