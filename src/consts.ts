export const SITE = {
  name: 'My Creative Home',
  tagline: {
    it: 'Gnomi e decorazioni artigianali per una casa calda e accogliente',
    en: 'Handmade gnomes and decor for a warm, welcoming home',
  },
  url: 'https://mycreativehome.it',
  email: 'hello.mycreativehome@gmail.com',
  whatsapp: '+39XXXXXXXXXX',
  instagram: 'https://www.instagram.com/my_creative_home/',
  facebook: 'https://www.facebook.com/mycreativehomesimo/',
  defaultOgImage: '/branding/logo_scuro.png',
} as const;

export const LOCALES = ['it', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'it';
