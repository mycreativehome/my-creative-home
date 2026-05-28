import { createServerClient, parseCookieHeader, type CookieOptionsWithName } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import type { AstroCookies } from 'astro';

const url = (typeof process !== 'undefined' && process.env?.PUBLIC_SUPABASE_URL) || import.meta.env.PUBLIC_SUPABASE_URL || '';
const anonKey = (typeof process !== 'undefined' && process.env?.PUBLIC_SUPABASE_ANON_KEY) || import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';

export const SUPABASE_URL = url;
export const SUPABASE_ANON_KEY = anonKey;
export const supabaseEnabled = Boolean(url && anonKey);

const COOKIE_DEFAULTS: CookieOptionsWithName = {
  name: 'mch-auth',
  path: '/',
  sameSite: 'lax',
  secure: import.meta.env.PROD,
  httpOnly: true,
};

export interface AstroAuthContext {
  cookies: AstroCookies;
  request: Request;
}

export function createServerSupabase(ctx: AstroAuthContext) {
  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        const header = ctx.request.headers.get('cookie') ?? '';
        return parseCookieHeader(header).map(({ name, value }) => ({
          name,
          value: value ?? '',
        }));
      },
      setAll(cookiesToSet) {
        for (const { name, value, options } of cookiesToSet) {
          try {
            ctx.cookies.set(name, value, { ...COOKIE_DEFAULTS, ...options });
          } catch {
            // Cookies cannot be set after the response has been sent — ignore.
          }
        }
      },
    },
    cookieOptions: COOKIE_DEFAULTS,
  });
}

export function createPublicSupabase() {
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

export async function getSession(ctx: AstroAuthContext) {
  if (!supabaseEnabled) return null;
  try {
    const supabase = createServerSupabase(ctx);
    const { data } = await supabase.auth.getUser();
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function isAdmin(ctx: AstroAuthContext): Promise<boolean> {
  try {
    const user = await getSession(ctx);
    if (!user?.email) return false;
    const supabase = createServerSupabase(ctx);
    const { data } = await supabase
      .from('admin_users')
      .select('email')
      .eq('email', user.email)
      .maybeSingle();
    return Boolean(data);
  } catch {
    return false;
  }
}
