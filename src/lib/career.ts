// Plain labels, no logos: the new design is type-only on purpose.
export type TechId =
  | 'python' | 'java' | 'typescript' | 'javascript' | 'react' | 'vue'
  | 'spring' | 'spring-boot' | 'django' | 'solidity' | 'sui' | 'node'
  | 'mongodb' | 'mysql' | 'postgresql' | 'soap'
  | 'nextjs' | 'supabase' | 'docker' | 'github-actions' | 'cloudflare'
  | 'hetzner' | 'coolify' | 'tailwind' | 'ml' | 'threejs'
  | 'kotlin' | 'android' | 'opengl';

export const TECH: Record<TechId, string> = {
  python: 'Python',
  java: 'Java',
  typescript: 'TypeScript',
  javascript: 'JavaScript',
  react: 'React',
  vue: 'Vue.js',
  spring: 'Java Spring',
  'spring-boot': 'Spring Boot',
  django: 'Django',
  solidity: 'Solidity',
  sui: 'Sui Move',
  node: 'Node.js',
  mongodb: 'MongoDB',
  mysql: 'MySQL',
  postgresql: 'PostgreSQL',
  soap: 'SOAP services',
  nextjs: 'Next.js',
  supabase: 'Supabase',
  docker: 'Docker',
  'github-actions': 'GitHub Actions',
  cloudflare: 'Cloudflare',
  hetzner: 'Hetzner',
  coolify: 'Coolify',
  tailwind: 'Tailwind CSS',
  ml: 'machine learning',
  threejs: 'three.js',
  kotlin: 'Kotlin',
  android: 'Android TV',
  opengl: 'OpenGL',
};

type L10n = { en: string; tr: string };

// "How I work" — replaces the old logo grid. Grouped by where the tools are
// used rather than by language, because in the agent era the language is the
// least interesting part. Single source for the site and the CV.
export const CRAFT: { id: string; label: L10n; items: L10n[] }[] = [
  {
    id: 'work',
    label: { en: 'At work', tr: 'İşte' },
    items: [
      { en: 'Java Spring & Spring Boot', tr: 'Java Spring & Spring Boot' },
      { en: 'Vue.js', tr: 'Vue.js' },
      { en: 'PostgreSQL', tr: 'PostgreSQL' },
      { en: 'SOAP services', tr: 'SOAP servisleri' },
    ],
  },
  {
    id: 'own',
    label: { en: 'On my own', tr: 'Kendi projelerimde' },
    items: [
      { en: 'TypeScript & Next.js', tr: 'TypeScript & Next.js' },
      { en: 'Python', tr: 'Python' },
      { en: 'Kotlin for Android TV', tr: 'Android TV için Kotlin' },
      { en: 'three.js, Supabase', tr: 'three.js, Supabase' },
    ],
  },
  {
    id: 'ships',
    label: { en: 'Ships on', tr: 'Yayına aldığım yer' },
    items: [
      { en: 'Docker & GitHub Actions', tr: 'Docker & GitHub Actions' },
      { en: 'Hetzner + Coolify', tr: 'Hetzner + Coolify' },
      { en: 'Cloudflare in front', tr: 'Önünde Cloudflare' },
      { en: 'self-hosted, on a budget', tr: 'kendi sunucumda, bütçe dostu' },
    ],
  },
  {
    id: 'ai',
    label: { en: 'With AI', tr: 'Yapay zekayla' },
    items: [
      { en: 'Claude Code, every day', tr: 'Claude Code, her gün' },
      { en: 'agents write, I review', tr: 'ajanlar yazar, ben review ederim' },
      { en: 'LLMs inside products', tr: 'ürünlerin içinde LLM' },
      { en: 'OpenAI, OpenRouter, fal.ai', tr: 'OpenAI, OpenRouter, fal.ai' },
    ],
  },
];

// A single stint at a company — used both as the top-level (current/most
// recent) role on an Experience and, when a company has multiple stints
// (promotion, intern-to-hire), as an entry in `previousPositions` — mirrors
// how LinkedIn nests grouped positions under one company card.
export type Position = {
  role: { en: string; tr: string };
  employmentType?: { en: string; tr: string };
  date: { en: string; tr: string };
  bullets: { en: string[]; tr: string[] };
};

export type Experience = Position & {
  id: string;
  company: string;
  kind: 'work' | 'education';
  tech: TechId[];
  /** Earlier stints at the same company, newest first — rendered nested beneath the current role. */
  previousPositions?: Position[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'turkish-tech',
    company: 'Turkish Technology',
    role: { en: 'Junior Associate Software Developer', tr: 'Junior Associate Yazılım Geliştirici' },
    employmentType: { en: 'Full-time', tr: 'Tam zamanlı' },
    date: { en: 'Aug 2026 – Present', tr: 'Ağu 2026 – Günümüz' },
    kind: 'work',
    tech: ['java', 'spring', 'spring-boot', 'vue', 'postgresql', 'soap'],
    bullets: {
      en: [
        'Full-stack web apps with Java Spring + Vue.js',
        'Enterprise-level software with high code-quality standards',
      ],
      tr: [
        'Java Spring + Vue.js ile full-stack web uygulamaları',
        'Yüksek kod kalitesiyle kurumsal yazılım çözümleri',
      ],
    },
    previousPositions: [
      {
        role: { en: 'Part-Time Full-Stack Developer', tr: 'Yarı Zamanlı Full-Stack Geliştirici' },
        employmentType: { en: 'Part-time', tr: 'Yarı zamanlı' },
        date: { en: 'Oct 2025 – Aug 2026', tr: 'Eki 2025 – Ağu 2026' },
        bullets: {
          en: [
            'Full-stack web apps with Java Spring + Vue.js, part-time alongside university',
            'Promoted to full-time Junior Associate Software Developer in Aug 2026',
          ],
          tr: [
            'Üniversite yanında yarı zamanlı, Java Spring + Vue.js ile full-stack web uygulamaları',
            'Ağustos 2026\'da tam zamanlı Junior Associate Yazılım Geliştirici pozisyonuna terfi',
          ],
        },
      },
    ],
  },
  {
    id: 'riskoptima',
    company: 'RiskOptima WealthTech Corp.',
    role: { en: 'Software Developer', tr: 'Yazılım Geliştirici' },
    date: { en: 'Jul 2025 – Oct 2025', tr: 'Tem 2025 – Eki 2025' },
    kind: 'work',
    tech: ['python', 'ml'],
    bullets: {
      en: [
        'Algorithmic trading & ML models for financial markets',
        'Automated trading systems and risk management algorithms',
        'Started as intern, promoted to Software Developer',
      ],
      tr: [
        'Finansal piyasalar için algoritmik ticaret ve ML modelleri',
        'Otomatik ticaret sistemleri ve risk yönetimi algoritmaları',
        'Stajyer olarak başlayıp Yazılım Geliştirici olarak terfi',
      ],
    },
  },
  {
    id: 'suicity',
    company: 'SuiCityP2E',
    role: { en: 'Blockchain Developer', tr: 'Blockchain Geliştiricisi' },
    date: { en: 'Aug 2024 – Jul 2025', tr: 'Ağu 2024 – Tem 2025' },
    kind: 'work',
    tech: ['sui', 'react', 'typescript', 'node', 'mongodb'],
    bullets: {
      en: [
        'Play-to-earn blockchain game, full-stack (React/TS/Node/MongoDB)',
        'Smart contracts in Sui Move for game mechanics & asset ownership',
        'Managed DevOps pipeline: deployment and infrastructure',
      ],
      tr: [
        'Oyna-kazan blockchain oyunu, full-stack (React/TS/Node/MongoDB)',
        'Oyun mekanikleri ve varlık sahipliği için Sui Move akıllı sözleşmeleri',
        'DevOps: dağıtım ve altyapı yönetimi',
      ],
    },
  },
  {
    id: 'freelance',
    company: 'Freelance',
    role: { en: 'Full-Stack Developer', tr: 'Full-Stack Geliştirici' },
    date: { en: 'Sep 2022 – May 2024', tr: 'Eyl 2022 – May 2024' },
    kind: 'work',
    tech: ['react', 'solidity', 'javascript'],
    bullets: {
      en: [
        'Frontends + smart contracts for blockchain NFT projects',
        'NFT minting dApps with responsive, cross-browser design',
      ],
      tr: [
        'Blockchain NFT projeleri için ön yüz ve akıllı sözleşmeler',
        'Duyarlı tasarımlı NFT basım dApp\'leri',
      ],
    },
  },
  {
    id: 'bogazici',
    company: 'Boğaziçi University',
    role: { en: 'B.Sc. Computer Engineering', tr: 'Bilgisayar Mühendisliği Lisans' },
    date: { en: 'Sep 2021 – Jun 2026', tr: 'Eyl 2021 – Haz 2026' },
    kind: 'education',
    tech: [],
    bullets: {
      en: ['Graduated June 2026'],
      tr: ['Haziran 2026 mezunu'],
    },
  },
  {
    id: 'sakarya-fen',
    company: 'Sakarya Cevat Ayhan Science High School',
    role: { en: 'High School Diploma', tr: 'Lise Diploması' },
    date: { en: 'Sep 2017 – Jun 2021', tr: 'Eyl 2017 – Haz 2021' },
    kind: 'education',
    tech: [],
    bullets: {
      en: ['Graduated June 2021'],
      tr: ['Haziran 2021 mezunu'],
    },
  },
];
