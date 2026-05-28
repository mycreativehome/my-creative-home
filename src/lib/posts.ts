import { createPublicSupabase, supabaseEnabled } from './supabase';

export type Locale = 'it' | 'en';

export interface Post {
  id: string;
  slug: string;
  title_it: string;
  title_en: string | null;
  excerpt_it: string | null;
  excerpt_en: string | null;
  body_it: unknown | null;
  body_en: unknown | null;
  cover_image: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

let memoList: Post[] | null = null;
let memoListAt = 0;
// Admin save calls clearPostsCache(), so a long TTL is safe for public hits.
const MEMO_TTL_MS = 5 * 60 * 1000;

export async function getPublishedPosts(force = false): Promise<Post[]> {
  const now = Date.now();
  if (!force && memoList && now - memoListAt < MEMO_TTL_MS) return memoList;

  if (!supabaseEnabled) return [];

  try {
    const supabase = createPublicSupabase();
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('published', true)
      .order('published_at', { ascending: false });
    if (error || !data) return memoList ?? [];
    memoList = data as Post[];
    memoListAt = now;
    return memoList;
  } catch {
    return memoList ?? [];
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const list = await getPublishedPosts();
  return list.find((p) => p.slug === slug) ?? null;
}

export function postTitle(p: Post, lang: Locale): string {
  if (lang === 'it') return p.title_it;
  return p.title_en?.trim() || p.title_it;
}
export function postExcerpt(p: Post, lang: Locale): string {
  const v = lang === 'it' ? p.excerpt_it : (p.excerpt_en?.trim() || p.excerpt_it);
  return v ?? '';
}
export function postBody(p: Post, lang: Locale): unknown {
  return lang === 'it' ? p.body_it : (p.body_en ?? p.body_it);
}

export function clearPostsCache() {
  memoList = null;
  memoListAt = 0;
}

export function estimateReadTimeFromTiptap(doc: any): number {
  if (!doc) return 1;
  let words = 0;
  const walk = (node: any) => {
    if (!node) return;
    if (typeof node.text === 'string') {
      words += node.text.split(/\s+/).filter(Boolean).length;
    }
    if (Array.isArray(node.content)) node.content.forEach(walk);
  };
  walk(doc);
  return Math.max(1, Math.round(words / 200));
}
