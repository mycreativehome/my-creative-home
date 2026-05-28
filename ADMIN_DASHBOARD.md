# Admin Dashboard — Guida tecnica

Dashboard privata su `/admin` per gestire contenuti, prodotti, blog e visualizzare analytics. Solo gli indirizzi email presenti nella tabella `admin_users` di Supabase possono accedere.

## Stato attuale (post-Fase 1)

- ✅ Progetto Supabase creato (`ddxztkojkmwjmskdjhzd`, eu-central-1)
- ✅ Schema DB: `admin_users`, `products`, `posts`, `content_blocks`, `events`
- ✅ Astro in modalità SSR con Vercel adapter
- ✅ Middleware proteggi `/admin/*`
- ✅ Login con magic link (Supabase Auth)
- ✅ Dashboard `/admin` con quick stats e azioni rapide

Email autorizzata attualmente: `hello.mycreativehome@gmail.com`

## ENV vars necessarie

| Variabile | Valore | Note |
|---|---|---|
| `PUBLIC_SUPABASE_URL` | `https://ddxztkojkmwjmskdjhzd.supabase.co` | URL del progetto Supabase |
| `PUBLIC_SUPABASE_ANON_KEY` | `sb_publishable_nYWuBQbEjogFn1JyLc94wA_Rj54NqMf` | Anon/publishable key, sicura da esporre |

### Locale

Crea un file `.env` nella root del progetto:

```
PUBLIC_SUPABASE_URL=https://ddxztkojkmwjmskdjhzd.supabase.co
PUBLIC_SUPABASE_ANON_KEY=sb_publishable_nYWuBQbEjogFn1JyLc94wA_Rj54NqMf
```

Avvia `npm run dev` e apri `http://localhost:4321/admin` — verrai rediretto a `/admin/login`.

### Vercel (produzione)

Dashboard Vercel → Project Settings → Environment Variables → aggiungi entrambe per Production, Preview e Development:

```
PUBLIC_SUPABASE_URL = https://ddxztkojkmwjmskdjhzd.supabase.co
PUBLIC_SUPABASE_ANON_KEY = sb_publishable_nYWuBQbEjogFn1JyLc94wA_Rj54NqMf
```

Dopo aver salvato, fai un nuovo deploy (push su `main` o `npx vercel --prod`).

## Configurazione Supabase Auth

In Supabase dashboard → Authentication → URL Configuration, imposta:

- **Site URL**: `https://my-creative-home.vercel.app` _(temporaneo finché non passi al dominio custom)_
- **Redirect URLs** (aggiungi entrambi):
  - `https://my-creative-home.vercel.app/admin/callback`
  - `http://localhost:4321/admin/callback`

Quando in futuro attiverai il dominio `mycreativehome.it`, aggiungi anche:
- Site URL → cambialo a `https://mycreativehome.it`
- Aggiungi `https://mycreativehome.it/admin/callback` alla whitelist (senza rimuovere quello vercel.app, così entrambi continuano a funzionare)

Authentication → Email Templates → Magic Link → personalizza il testo italiano (opzionale ma consigliato):

```
<p>Ciao Simonetta,</p>
<p>Clicca il link qui sotto per accedere alla tua dashboard:</p>
<p><a href="{{ .ConfirmationURL }}">Accedi alla dashboard</a></p>
<p>Se non hai richiesto tu questo accesso, puoi ignorare questa email.</p>
```

## Aggiungere/rimuovere admin

Tramite SQL editor Supabase:

```sql
-- Aggiungi
INSERT INTO admin_users (email) VALUES ('altra.email@example.com');

-- Rimuovi
DELETE FROM admin_users WHERE email = 'vecchia.email@example.com';
```

## Flusso di login

1. Utente apre `/admin` → middleware vede che non c'è sessione → redirect `/admin/login`
2. Utente inserisce email → submit → server chiama `supabase.auth.signInWithOtp({ email })` con redirect a `/admin/callback`
3. Supabase invia email con magic link
4. Utente clicca link → arriva a `/admin/callback?code=...`
5. Callback scambia code → session, verifica che email sia in `admin_users`, set cookie HttpOnly, redirect `/admin`
6. Da ora in poi cookie valido per 30 giorni

## File creati in Fase 1

- [src/lib/supabase.ts](src/lib/supabase.ts) — client SSR + helper `isAdmin`, `getSession`
- [src/middleware.ts](src/middleware.ts) — protezione `/admin/*`
- [src/layouts/AdminLayout.astro](src/layouts/AdminLayout.astro) — shell della dashboard
- [src/pages/admin/login.astro](src/pages/admin/login.astro) — form magic link
- [src/pages/admin/callback.ts](src/pages/admin/callback.ts) — handler verifica
- [src/pages/admin/logout.ts](src/pages/admin/logout.ts) — esci
- [src/pages/admin/index.astro](src/pages/admin/index.astro) — dashboard home

## Prossime fasi

- **Fase 2**: tracking eventi (visite, click WhatsApp) → tabella `events`
- **Fase 3**: pagina `/admin/analytics` con metriche live
- **Fase 4**: pagina `/admin/contenuti` per modificare testi del sito
- **Fase 5**: pagina `/admin/prodotti` per CRUD prodotti
- **Fase 6**: pagina `/admin/blog` con editor TipTap
- **Fase 7**: rimozione di Sanity (sostituito da Supabase)
