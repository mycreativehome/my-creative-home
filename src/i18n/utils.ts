import { ui } from './ui';
import { DEFAULT_LOCALE, type Locale } from '../consts';

export function getLangFromUrl(url: URL): Locale {
  const [, segment] = url.pathname.split('/');
  if (segment === 'en') return 'en';
  return DEFAULT_LOCALE;
}

export function useTranslations(lang: Locale) {
  return function t(key: keyof (typeof ui)['it']): string {
    return ui[lang][key] ?? ui[DEFAULT_LOCALE][key];
  };
}

const ROUTE_MAP: Record<string, { it: string; en: string }> = {
  home: { it: '/', en: '/en/' },
  about: { it: '/chi-sono/', en: '/en/about/' },
  shop: { it: '/prodotti/', en: '/en/shop/' },
  blog: { it: '/blog/', en: '/en/blog/' },
  contact: { it: '/contatti/', en: '/en/contact/' },
};

export function localizedPath(key: keyof typeof ROUTE_MAP, lang: Locale): string {
  return ROUTE_MAP[key][lang];
}

export function alternateLocaleUrl(currentPath: string, currentLang: Locale): string {
  const target: Locale = currentLang === 'it' ? 'en' : 'it';
  for (const route of Object.values(ROUTE_MAP)) {
    if (route[currentLang] === currentPath || route[currentLang] === currentPath + '/') {
      return route[target];
    }
  }
  if (currentLang === 'it') return '/en' + currentPath;
  return currentPath.replace(/^\/en/, '') || '/';
}
