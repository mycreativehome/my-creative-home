export const prerender = false;

import type { APIRoute } from 'astro';
import { createServerSupabase, supabaseEnabled } from '../../lib/supabase';

export const GET: APIRoute = async ({ url, cookies, request, redirect }) => {
  if (!supabaseEnabled) {
    return new Response('Supabase non configurato.', { status: 503 });
  }

  const code = url.searchParams.get('code');
  const tokenHash = url.searchParams.get('token_hash');
  const type = url.searchParams.get('type');
  const next = url.searchParams.get('next') || '/admin';

  const supabase = createServerSupabase({ cookies, request });

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      return redirect(`/admin/login?error=${encodeURIComponent(error.message)}`, 302);
    }
  } else if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type: type as 'magiclink' | 'email',
      token_hash: tokenHash,
    });
    if (error) {
      return redirect(`/admin/login?error=${encodeURIComponent(error.message)}`, 302);
    }
  } else {
    return redirect('/admin/login?error=Link%20non%20valido%20o%20scaduto', 302);
  }

  const { data: { user } } = await supabase.auth.getUser();
  if (!user?.email) {
    return redirect('/admin/login?error=Sessione%20non%20valida', 302);
  }

  const { data: adminRow } = await supabase
    .from('admin_users')
    .select('email')
    .eq('email', user.email)
    .maybeSingle();

  if (!adminRow) {
    await supabase.auth.signOut();
    return redirect('/admin/login?error=Questa%20email%20non%20%C3%A8%20autorizzata', 302);
  }

  return redirect(next, 302);
};
