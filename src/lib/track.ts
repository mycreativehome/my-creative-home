type Props = Record<string, string | number | boolean | null | undefined>;

const SESSION_COOKIE = 'mch-session';
const SESSION_TTL_MS = 30 * 60 * 1000;

function getOrCreateSessionId(): string {
  if (typeof document === 'undefined') return '';
  const cookies = document.cookie.split(';').map((c) => c.trim());
  const found = cookies.find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  let id = found?.split('=')[1] ?? '';
  if (!id) {
    id = (crypto.randomUUID?.() ?? Math.random().toString(36).slice(2)) + '-' + Date.now().toString(36);
  }
  const expires = new Date(Date.now() + SESSION_TTL_MS).toUTCString();
  document.cookie = `${SESSION_COOKIE}=${id}; path=/; expires=${expires}; samesite=lax`;
  return id;
}

function detectDevice(): string {
  if (typeof navigator === 'undefined') return '';
  const ua = navigator.userAgent;
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  if (/Mobi|Android|iPhone/i.test(ua)) return 'mobile';
  return 'desktop';
}

export async function track(event: string, props: Props = {}): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    const payload = {
      event,
      path: window.location.pathname + window.location.search,
      referrer: document.referrer || null,
      device: detectDevice(),
      session_id: getOrCreateSessionId(),
      props,
    };

    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', blob);
    } else {
      void fetch('/api/track', {
        method: 'POST',
        body: blob,
        keepalive: true,
      });
    }
  } catch {
    // silent — analytics must never break the page
  }
}

declare global {
  interface Window {
    mchTrack?: typeof track;
  }
}

export function exposeGlobalTracker() {
  if (typeof window === 'undefined') return;
  window.mchTrack = track;
}
