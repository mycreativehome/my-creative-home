import { createPublicSupabase, supabaseEnabled } from './supabase';

export type Locale = 'it' | 'en';

export interface ContentBlock {
  key: string;
  value_it: string | null;
  value_en: string | null;
  description: string | null;
}

let memo: Map<string, ContentBlock> | null = null;
let memoAt = 0;
const MEMO_TTL_MS = 5 * 60 * 1000;

export async function getAllContent(force = false): Promise<Map<string, ContentBlock>> {
  const now = Date.now();
  if (!force && memo && now - memoAt < MEMO_TTL_MS) return memo;

  const map = new Map<string, ContentBlock>();
  if (!supabaseEnabled) return map;

  try {
    const supabase = createPublicSupabase();
    const { data, error } = await supabase.from('content_blocks').select('key, value_it, value_en, description');
    if (error) return memo ?? map;
    for (const row of (data ?? []) as ContentBlock[]) {
      map.set(row.key, row);
    }
    memo = map;
    memoAt = now;
    return map;
  } catch {
    return memo ?? map;
  }
}

export function pickContent(block: ContentBlock | undefined, lang: Locale, fallback: string): string {
  if (!block) return fallback;
  const value = lang === 'it' ? block.value_it : block.value_en;
  if (value && value.trim()) return value;
  if (lang === 'en' && block.value_it && block.value_it.trim()) return block.value_it;
  return fallback;
}

export function getContent(map: Map<string, ContentBlock>, key: string, lang: Locale, fallback: string): string {
  return pickContent(map.get(key), lang, fallback);
}

export function clearContentCache() {
  memo = null;
  memoAt = 0;
}
