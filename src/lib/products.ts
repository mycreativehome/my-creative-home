import { createPublicSupabase, supabaseEnabled } from './supabase';
import {
  LOCAL_PRODUCTS,
  type LocalProduct,
  getLocalProductBySlug as fallbackGetBySlug,
} from '../data/products';

export type Locale = 'it' | 'en';

export interface Product {
  id?: string;
  slug: string;
  name_it: string;
  name_en: string | null;
  tagline_it: string | null;
  tagline_en: string | null;
  description_it: string | null;
  description_en: string | null;
  category_it: string | null;
  category_en: string | null;
  materials_it: string | null;
  materials_en: string | null;
  dimensions: string | null;
  available: boolean;
  featured: boolean;
  images: string[];
  sort_order: number;
}

function localToProduct(p: LocalProduct, idx: number): Product {
  return {
    slug: p.slug,
    name_it: p.name.it,
    name_en: p.name.en,
    tagline_it: p.tagline.it,
    tagline_en: p.tagline.en,
    description_it: p.description.it,
    description_en: p.description.en,
    category_it: p.category.it,
    category_en: p.category.en,
    materials_it: p.materials.it,
    materials_en: p.materials.en,
    dimensions: p.dimensions,
    available: p.available,
    featured: Boolean(p.featured),
    images: p.images,
    sort_order: idx + 1,
  };
}

let memo: Product[] | null = null;
let memoAt = 0;
// Admin save calls clearProductsCache(), so a long TTL is safe for public hits.
const MEMO_TTL_MS = 5 * 60 * 1000;

export async function getAllProducts(force = false): Promise<Product[]> {
  const now = Date.now();
  if (!force && memo && now - memoAt < MEMO_TTL_MS) return memo;

  if (!supabaseEnabled) {
    return LOCAL_PRODUCTS.map(localToProduct);
  }

  try {
    const supabase = createPublicSupabase();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return LOCAL_PRODUCTS.map(localToProduct);
    }

    memo = data as Product[];
    memoAt = now;
    return memo;
  } catch {
    return memo ?? LOCAL_PRODUCTS.map(localToProduct);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const list = await getAllProducts();
  return list.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProducts(limit = 3): Promise<Product[]> {
  const list = await getAllProducts();
  return list.filter((p) => p.featured).slice(0, limit);
}

export async function getCategories(lang: Locale): Promise<string[]> {
  const list = await getAllProducts();
  const seen = new Set<string>();
  const out: string[] = [];
  for (const p of list) {
    const v = lang === 'it' ? p.category_it : (p.category_en ?? p.category_it);
    if (v && !seen.has(v)) {
      seen.add(v);
      out.push(v);
    }
  }
  return out.sort((a, b) => a.localeCompare(b));
}

export async function getRelatedProducts(slug: string, lang: Locale, count = 3): Promise<Product[]> {
  const list = await getAllProducts();
  const current = list.find((p) => p.slug === slug);
  if (!current) return list.slice(0, count);
  const cat = lang === 'it' ? current.category_it : (current.category_en ?? current.category_it);
  const sameCategory = list.filter(
    (p) => p.slug !== slug && (lang === 'it' ? p.category_it : (p.category_en ?? p.category_it)) === cat
  );
  const others = list.filter(
    (p) => p.slug !== slug && (lang === 'it' ? p.category_it : (p.category_en ?? p.category_it)) !== cat
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function productName(p: Product, lang: Locale): string {
  return lang === 'it' ? p.name_it : (p.name_en || p.name_it);
}
export function productTagline(p: Product, lang: Locale): string {
  const v = lang === 'it' ? p.tagline_it : (p.tagline_en || p.tagline_it);
  return v ?? '';
}
export function productDescription(p: Product, lang: Locale): string {
  const v = lang === 'it' ? p.description_it : (p.description_en || p.description_it);
  return v ?? '';
}
export function productCategory(p: Product, lang: Locale): string {
  const v = lang === 'it' ? p.category_it : (p.category_en || p.category_it);
  return v ?? '';
}
export function productMaterials(p: Product, lang: Locale): string {
  const v = lang === 'it' ? p.materials_it : (p.materials_en || p.materials_it);
  return v ?? '';
}

export function clearProductsCache() {
  memo = null;
  memoAt = 0;
}
