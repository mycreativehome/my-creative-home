import type { AstroAuthContext } from './supabase';
import { createServerSupabase } from './supabase';
import { clearPostsCache } from './posts';

export interface PostFormResult {
  status: 'idle' | 'saved' | 'deleted' | 'error';
  errorMsg?: string;
  redirectTo?: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

function safeJSON(str: string): any {
  if (!str?.trim()) return null;
  try { return JSON.parse(str); } catch { return null; }
}

async function uploadCover(ctx: AstroAuthContext, slug: string, file: File): Promise<string | null> {
  if (!file || file.size === 0) return null;
  if (file.size > 10 * 1024 * 1024) throw new Error('Foto copertina troppo grande (max 10MB)');
  const supabase = createServerSupabase(ctx);
  const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const timestamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  const path = `posts/${slug}/cover-${timestamp}-${rand}.${ext}`;
  const buf = await file.arrayBuffer();
  const { error } = await supabase.storage
    .from('product-images')
    .upload(path, buf, { contentType: file.type || 'image/jpeg', upsert: false });
  if (error) throw new Error(`Errore upload copertina: ${error.message}`);
  const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(path);
  return publicUrl;
}

export async function handlePostForm(
  ctx: AstroAuthContext,
  formData: FormData,
  existing?: { id: string; slug: string }
): Promise<PostFormResult> {
  const supabase = createServerSupabase(ctx);
  const action = String(formData.get('action') ?? 'save');

  if (action === 'delete' && existing) {
    const { error } = await supabase.from('posts').delete().eq('id', existing.id);
    if (error) return { status: 'error', errorMsg: error.message };
    clearPostsCache();
    return { status: 'deleted', redirectTo: `/admin/blog?deleted=${encodeURIComponent(existing.slug)}` };
  }

  const title_it = String(formData.get('title_it') ?? '').trim();
  if (!title_it) return { status: 'error', errorMsg: 'Il titolo italiano è obbligatorio.' };

  const rawSlug = String(formData.get('slug') ?? '').trim();
  const slug = existing ? existing.slug : (rawSlug ? slugify(rawSlug) : slugify(title_it));
  if (!slug) return { status: 'error', errorMsg: 'Slug non valido.' };

  let coverImage = String(formData.get('current_cover') ?? '').trim() || null;
  const removeCover = formData.get('remove_cover') === 'true';
  if (removeCover) coverImage = null;

  const coverFile = formData.get('new_cover');
  if (coverFile instanceof File && coverFile.size > 0) {
    try {
      const url = await uploadCover(ctx, slug, coverFile);
      if (url) coverImage = url;
    } catch (err) {
      return { status: 'error', errorMsg: err instanceof Error ? err.message : 'Upload error' };
    }
  }

  const publish = action === 'publish' || (action === 'save' && formData.get('published') === 'true');
  const wasPublished = existing
    ? !!(await supabase.from('posts').select('published').eq('id', existing.id).maybeSingle()).data?.published
    : false;

  const data: any = {
    slug,
    title_it,
    title_en: String(formData.get('title_en') ?? '').trim() || null,
    excerpt_it: String(formData.get('excerpt_it') ?? '').trim() || null,
    excerpt_en: String(formData.get('excerpt_en') ?? '').trim() || null,
    body_it: safeJSON(String(formData.get('body_it') ?? '')),
    body_en: safeJSON(String(formData.get('body_en') ?? '')),
    cover_image: coverImage,
    published: publish,
  };

  if (publish && !wasPublished) {
    data.published_at = new Date().toISOString();
  } else if (!publish) {
    data.published_at = null;
  }

  if (existing) {
    const { error } = await supabase.from('posts').update(data).eq('id', existing.id);
    if (error) return { status: 'error', errorMsg: error.message };
    clearPostsCache();
    return { status: 'saved', redirectTo: `/admin/blog/${existing.id}?saved=1` };
  } else {
    const { data: inserted, error } = await supabase.from('posts').insert(data).select('id').single();
    if (error) return { status: 'error', errorMsg: error.message };
    clearPostsCache();
    return { status: 'saved', redirectTo: `/admin/blog/${inserted.id}?saved=1` };
  }
}
