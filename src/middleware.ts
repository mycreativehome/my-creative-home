import { defineMiddleware } from 'astro:middleware';
import { isAdmin, supabaseEnabled } from './lib/supabase';

const PROTECTED = '/admin';
const PUBLIC_ADMIN = ['/admin/login', '/admin/callback', '/admin/logout'];

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  if (!pathname.startsWith(PROTECTED)) return next();
  if (PUBLIC_ADMIN.some((p) => pathname === p || pathname === `${p}/`)) return next();

  if (!supabaseEnabled) {
    return new Response('Supabase non configurato. Imposta PUBLIC_SUPABASE_URL e PUBLIC_SUPABASE_ANON_KEY.', { status: 503 });
  }

  const ok = await isAdmin({ cookies: context.cookies, request: context.request });
  if (!ok) {
    const redirectTo = encodeURIComponent(pathname);
    return context.redirect(`/admin/login?next=${redirectTo}`, 302);
  }

  return next();
});
