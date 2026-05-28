export function placeholder(seed: string, width: number, height: number): string {
  return `https://picsum.photos/seed/mch-${seed}/${width}/${height}`;
}

const G = (file: string) => `/gnomi/${file}`;

export const SIMONETTA_PORTRAIT = '/about/simonetta.jpg';

export const HERO_IMAGES = {
  primary: SIMONETTA_PORTRAIT,
  secondary: G('FB_IMG_1733209933749.jpg'),
  tertiary: G('FB_IMG_1739394096403.jpg'),
  bottom: G('FB_IMG_1759263338495.jpg'),
};

export const GNOME_GALLERY = [
  G('FB_IMG_1762891662501.jpg'),
  G('FB_IMG_1770395156795.jpg'),
  G('FB_IMG_1776624261116.jpg'),
  G('FB_IMG_1761775290945.jpg'),
  G('FB_IMG_1765548501589.jpg'),
  G('FB_IMG_1739997342255.jpg'),
  G('FB_IMG_1733784728694.jpg'),
  G('FB_IMG_1733784764815.jpg'),
  G('FB_IMG_1738772643379.jpg'),
];

const PRODUCT_FALLBACKS = [
  G('FB_IMG_1742839972096.jpg'),
  G('FB_IMG_1744140330274.jpg'),
  G('FB_IMG_1758735320226.jpg'),
  G('FB_IMG_1759263342370.jpg'),
  G('FB_IMG_1760385152898.jpg'),
  G('FB_IMG_1760385178520.jpg'),
  G('FB_IMG_1760385189276.jpg'),
  G('FB_IMG_1760385198914.jpg'),
];

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export const PRODUCT_PLACEHOLDERS = (slug: string) =>
  PRODUCT_FALLBACKS[hash(slug) % PRODUCT_FALLBACKS.length];

const POST_FALLBACKS = [
  G('FB_IMG_1761775330430.jpg'),
  G('FB_IMG_1762719949029.jpg'),
  G('FB_IMG_1762719970667.jpg'),
  G('FB_IMG_1762719980724.jpg'),
  G('FB_IMG_1762891668376.jpg'),
  G('FB_IMG_1763473587243.jpg'),
];

export const POST_PLACEHOLDERS = (slug: string) =>
  POST_FALLBACKS[hash(slug) % POST_FALLBACKS.length];

export const IG_PLACEHOLDERS = Array.from({ length: 6 }, (_, i) =>
  placeholder(`ig-${i + 1}`, 600, 600)
);
