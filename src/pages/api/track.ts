export const prerender = false;

import type { APIRoute } from 'astro';
import { createPublicSupabase, supabaseEnabled } from '../../lib/supabase';

const MAX_PROPS_BYTES = 4 * 1024;
const ALLOWED_EVENTS = new Set([
  'page_view',
  'whatsapp_click',
  'product_view',
  'lang_switch',
  'bottom_nav_tap',
  'cta_click',
]);

export const POST: APIRoute = async ({ request, clientAddress }) => {
  if (!supabaseEnabled) return new Response(null, { status: 204 });

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') return new Response(null, { status: 204 });

    const event = String(body.event ?? '').slice(0, 64);
    if (!ALLOWED_EVENTS.has(event)) return new Response(null, { status: 204 });

    const path = body.path ? String(body.path).slice(0, 512) : null;
    const referrer = body.referrer ? String(body.referrer).slice(0, 512) : null;
    const device = body.device ? String(body.device).slice(0, 32) : null;
    const sessionId = body.session_id ? String(body.session_id).slice(0, 96) : null;

    let props = {};
    if (body.props && typeof body.props === 'object') {
      const serialized = JSON.stringify(body.props);
      if (serialized.length <= MAX_PROPS_BYTES) {
        props = body.props;
      }
    }

    const country =
      request.headers.get('x-vercel-ip-country') ||
      request.headers.get('cf-ipcountry') ||
      null;

    const supabase = createPublicSupabase();
    await supabase.from('events').insert({
      event,
      path,
      referrer,
      device,
      session_id: sessionId,
      country,
      props,
    });

    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 204 });
  }
};
