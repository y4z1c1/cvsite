// Every user-facing string on the page, in both languages. The page is
// rendered once per language (/ and /tr), so components receive `lang` and
// read from here; nothing switches language on the client.

export type Lang = 'en' | 'tr';

export const COPY = {
  en: {
    meta: {
      title: 'Yusuf Anıl Yazıcı — computer engineer',
      description:
        'Computer engineer in Istanbul. Where I work, a few things I have made, and how to reach me.',
    },
    nav: {
      other: 'TR',
      otherLabel: 'Türkçe',
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    hero: {
      portrait: 'Portrait of Yusuf Anıl Yazıcı',
      role: 'Computer engineer',
      place: 'Şişli, İstanbul',
      lede: 'I work as a software developer at Turkish Technology, and make small things of my own on the side.',
      now: 'Now',
      nowText: 'full-time at Turkish Technology',
      hello: 'Say hello',
      cv: 'Download CV',
    },
    work: { title: 'Work', earlier: 'Earlier' },
    projects: { title: 'Projects' },
    craft: {
      title: 'How I work',
      statement:
        'Languages are an implementation detail now. What I bring is the taste for what to build, the plan for how, and the review that makes it hold up. Agents do most of the typing.',
    },
    roots: { title: 'Education' },
    contact: {
      title: 'Contact',
      lede: 'The easiest way to reach me is email:',
      name: 'Your name (optional)',
      email: 'Your email, so I can reply (optional)',
      message: 'Your message',
      send: 'Send message',
      sending: 'Sending…',
      success: "Thanks, it's on its way. If you left an email, I'll get back to you.",
      error: 'Something went wrong sending that. Try again, or email me directly.',
      rateLimited: "You've sent a few already. Give it a few minutes.",
      invalidEmail: "That email address doesn't look right.",
      again: 'Write another',
    },
  },
  tr: {
    meta: {
      title: 'Yusuf Anıl Yazıcı — bilgisayar mühendisi',
      description:
        "İstanbul'da bilgisayar mühendisi. Nerede çalıştığım, yaptığım birkaç şey ve bana nasıl ulaşılır.",
    },
    nav: {
      other: 'EN',
      otherLabel: 'English',
      toDark: 'Karanlık moda geç',
      toLight: 'Aydınlık moda geç',
    },
    hero: {
      portrait: "Yusuf Anıl Yazıcı'nın portresi",
      role: 'Bilgisayar mühendisi',
      place: 'Şişli, İstanbul',
      lede: "Turkish Technology'de yazılım geliştirici olarak çalışıyorum, boş zamanımda da kendi küçük projelerimi yapıyorum.",
      now: 'Şu an',
      nowText: "Turkish Technology'de tam zamanlı",
      hello: 'Merhaba de',
      cv: 'CV indir',
    },
    work: { title: 'Deneyim', earlier: 'Önce' },
    projects: { title: 'Projeler' },
    craft: {
      title: 'Nasıl çalışırım',
      statement:
        'Programlama dilleri artık bir uygulama detayı. Benim kattığım şey: neyin yapılacağına dair zevk, nasıl yapılacağının planı ve işi sağlam kılan review. Yazma işinin çoğunu ajanlar yapıyor.',
    },
    roots: { title: 'Eğitim' },
    contact: {
      title: 'İletişim',
      lede: 'Bana ulaşmanın en kolay yolu e-posta:',
      name: 'Adın (opsiyonel)',
      email: 'E-postan, cevap verebilmem için (opsiyonel)',
      message: 'Mesajın',
      send: 'Mesajı gönder',
      sending: 'Gönderiliyor…',
      success: 'Teşekkürler, yola çıktı. E-posta bıraktıysan sana dönerim.',
      error: 'Gönderirken bir sorun oldu. Tekrar dene ya da bana doğrudan e-posta at.',
      rateLimited: 'Birkaç tane gönderdin bile. Birkaç dakika bekle.',
      invalidEmail: 'Bu e-posta adresi doğru görünmüyor.',
      again: 'Bir tane daha yaz',
    },
  },
} as const;

export type Copy = (typeof COPY)[Lang];
