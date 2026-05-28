import type { AstroAuthContext } from './supabase';
import { createServerSupabase } from './supabase';
import { clearProductsCache } from './products';

export interface ProductFormResult {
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

async function uploadImages(
  ctx: AstroAuthContext,
  slug: string,
  files: File[]
): Promise<string[]> {
  const supabase = createServerSupabase(ctx);
  const out: string[] = [];

  for (const file of files) {
    if (!file || file.size === 0) continue;
    if (file.size > 10 * 1024 * 1024) {
      throw new Error(`Foto troppo grande: ${file.name} (max 10MB)`);
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const timestamp = Date.now().toString(36);
    const rand = Math.random().toString(36).slice(2, 6);
    const path = `${slug}/${timestamp}-${rand}.${ext}`;

    const arrayBuf = await file.arrayBuffer();
    const { error: uploadError } = await supabase.storage
      .from('product-images')
      .upload(path, arrayBuf, {
        contentType: file.type || 'image/jpeg',
        upsert: false,
      });
    if (uploadError) throw new Error(`Errore upload foto: ${uploadError.message}`);

    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(path);
    out.push(publicUrl);
  }

  return out;
}

export async function handleProductForm(
  ctx: AstroAuthContext,
  formData: FormData,
  existing?: { id: string; slug: string }
): Promise<ProductFormResult> {
  const supabase = createServerSupabase(ctx);
  const action = String(formData.get('action') ?? 'save');

  if (action === 'delete' && existing) {
    const { error } = await supabase.from('products').delete().eq('id', existing.id);
    if (error) return { status: 'error', errorMsg: error.message };
    clearProductsCache();
    return { status: 'deleted', redirectTo: `/admin/prodotti?deleted=${encodeURIComponent(existing.slug)}` };
  }

  const rawSlug = String(formData.get('slug') ?? '').trim();
  const name_it = String(formData.get('name_it') ?? '').trim();

  if (!name_it) {
    return { status: 'error', errorMsg: 'Il nome italiano è obbligatorio.' };
  }

  const slug = existing ? existing.slug : (rawSlug ? slugify(rawSlug) : slugify(name_it));
  if (!slug) {
    return { status: 'error', errorMsg: 'Slug non valido.' };
  }

  const sortStr = String(formData.get('sort_order') ?? '999').trim();
  const sortOrder = parseInt(sortStr, 10);

  const orderTokens = formData.getAll('image_order').map((v) => String(v));
  const newFiles = formData.getAll('new_images').filter((v): v is File => v instanceof File);
  const validFiles = newFiles.filter((f) => f.size > 0);

  let uploadedUrls: string[] = [];
  if (validFiles.length > 0) {
    try {
      uploadedUrls = await uploadImages(ctx, slug, validFiles);
    } catch (err) {
      return { status: 'error', errorMsg: err instanceof Error ? err.message : 'Errore upload.' };
    }
  }

  let finalImages: string[];
  if (orderTokens.length > 0) {
    finalImages = orderTokens
      .map((token) => {
        if (token.startsWith('kept:')) return token.slice('kept:'.length);
        if (token.startsWith('pending:')) {
          const idx = parseInt(token.slice('pending:'.length), 10);
          return Number.isFinite(idx) ? uploadedUrls[idx] : undefined;
        }
        return undefined;
      })
      .filter((u): u is string => !!u);
  } else {
    // Fallback for any caller that still sends keep_images
    const keepImages = formData.getAll('keep_images').map((v) => String(v));
    finalImages = [...keepImages, ...uploadedUrls];
  }

  const data = {
    slug,
    name_it,
    name_en: String(formData.get('name_en') ?? '').trim() || null,
    tagline_it: String(formData.get('tagline_it') ?? '').trim() || null,
    tagline_en: String(formData.get('tagline_en') ?? '').trim() || null,
    description_it: String(formData.get('description_it') ?? '').trim() || null,
    description_en: String(formData.get('description_en') ?? '').trim() || null,
    category_it: String(formData.get('category_it') ?? '').trim() || null,
    category_en: String(formData.get('category_en') ?? '').trim() || null,
    materials_it: String(formData.get('materials_it') ?? '').trim() || null,
    materials_en: String(formData.get('materials_en') ?? '').trim() || null,
    dimensions: String(formData.get('dimensions') ?? '').trim() || null,
    available: formData.get('available') === 'true',
    featured: formData.get('featured') === 'true',
    images: finalImages,
    sort_order: Number.isFinite(sortOrder) ? sortOrder : 999,
  };

  if (existing) {
    const { error } = await supabase.from('products').update(data).eq('id', existing.id);
    if (error) return { status: 'error', errorMsg: error.message };
    clearProductsCache();
    return { status: 'saved', redirectTo: `/admin/prodotti?saved=1` };
  } else {
    const { data: inserted, error } = await supabase.from('products').insert(data).select('id').single();
    if (error) return { status: 'error', errorMsg: error.message };
    clearProductsCache();
    return { status: 'saved', redirectTo: `/admin/prodotti/${inserted.id}?saved=1` };
  }
}
