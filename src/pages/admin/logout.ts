export const prerender = false;

import type { APIRoute } from 'astro';
import { createServerSupabase, supabaseEnabled, type AstroAuthContext } from '../../lib/supabase';

async function doLogout(ctx: AstroAuthContext) {
  if (supabaseEnabled) {
    const supabase = createServerSupabase(ctx);
    await supabase.auth.signOut();
  }
}

export const POST: APIRoute = async ({ cookies, request, redirect }) => {
  await doLogout({ cookies, request });
  return redirect('/admin/login', 302);
};

export const GET: APIRoute = async ({ cookies, request, redirect }) => {
  await doLogout({ cookies, request });
  return redirect('/admin/login', 302);
};
