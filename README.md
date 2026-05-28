# My Creative Home

Sito ufficiale di [My Creative Home](https://www.instagram.com/my_creative_home/) — decorazioni e creazioni artigianali per la casa.

**Stack:** Astro 6 · Tailwind CSS 4 · Sanity CMS · Vercel

## Struttura del repo

```
my_creative_home/
├── src/                  # Sito Astro (front-end)
│   ├── components/       # Nav, Footer, Hero, Card, Button, ...
│   ├── i18n/             # Stringhe UI + utility per IT/EN
│   ├── layouts/          # Layout principale con SEO/meta
│   ├── lib/              # Client Sanity + GROQ queries
│   ├── pages/            # Pagine IT (root) e EN (/en/)
│   ├── styles/           # CSS globale (Tailwind v4 + design system)
│   └── consts.ts         # Config sito
├── studio/               # Sanity Studio (CMS)
└── public/               # Asset statici (favicon, og-image, robots.txt)
```

## Setup iniziale

### 1. Sito Astro

```bash
npm install
cp .env.example .env       # poi compila con i valori reali
npm run dev                # http://localhost:4321
```

### 2. Sanity Studio (CMS)

Vedi [`studio/README.md`](./studio/README.md) per la procedura completa.

In sintesi:
1. Crea account su [sanity.io](https://www.sanity.io/)
2. `cd studio && npm install && sanity init --env`
3. Copia il Project ID in `studio/.env` E in `.env` del root
4. `cd studio && npm run dev` per Studio in locale
5. `sanity deploy` per Studio hostato gratis

## Comandi principali

| Comando | Dove | Cosa fa |
|---|---|---|
| `npm run dev` | root | Sito Astro in locale |
| `npm run build` | root | Build statico in `dist/` |
| `npm run preview` | root | Anteprima build |
| `npm run dev` | `studio/` | Sanity Studio in locale |
| `npm run deploy` | `studio/` | Pubblica lo Studio online |

## Internazionalizzazione

Le pagine IT sono in `src/pages/` (URL root). Le pagine EN in `src/pages/en/` (prefisso `/en/`).
Le stringhe della UI sono in `src/i18n/ui.ts`. I contenuti (blog, prodotti, ecc.) vivono in Sanity con campi `it` ed `en` per ogni testo.

## Deploy su Vercel

1. Push del repo su GitHub
2. Su [vercel.com](https://vercel.com), New Project → importa il repo
3. Framework: **Astro** (autodetect)
4. Environment Variables:
   - `PUBLIC_SANITY_PROJECT_ID`
   - `PUBLIC_SANITY_DATASET=production`
5. Deploy

Webhook di rebuild automatico al publish:
- Vercel → Settings → Git → Deploy Hooks → crea hook "Sanity publish"
- Sanity → Manage → API → Webhooks → URL del hook Vercel, trigger su `create/update/delete` di `post`, `product`, `siteSettings`

## Form contatti

Il form usa Formspree (free tier 50 invii/mese). Crea un form su [formspree.io](https://formspree.io) e sostituisci `REPLACE_ME` con il tuo form ID in:
- `src/pages/contatti.astro`
- `src/pages/en/contact.astro`

## Cose da personalizzare prima del lancio

- [ ] Dominio reale in `src/consts.ts` (`SITE.url`) e `astro.config.mjs` (`site`)
- [ ] Numero WhatsApp di mamma in Sanity → Impostazioni sito
- [ ] Logo + favicon dentro `public/`
- [ ] OG image di default in `public/og-default.jpg`
- [ ] Form ID Formspree
- [ ] Foto reali al posto dei placeholder
- [ ] Google Search Console + Google Business Profile
