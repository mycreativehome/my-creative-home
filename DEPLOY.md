# Deploy — My Creative Home

Due deploy separati: lo **Studio Sanity** (CMS per Simonetta) e il **sito Astro** (front-end pubblico).

---

## 1) Deploy Sanity Studio

Lo Studio diventa accessibile da qualunque PC su un URL tipo `https://mycreativehome.sanity.studio` — Simonetta non avrà più bisogno del tuo computer per modificare contenuti.

### Comandi

Apri un terminale PowerShell nella cartella del progetto ed esegui:

```powershell
cd C:\Users\simon\Desktop\claude\my_creative_home\studio
npx sanity deploy
```

Il CLI ti chiederà:

| Domanda | Risposta |
|---|---|
| `Studio hostname?` | `mycreativehome` (o variante se occupato) |

Alla fine vedrai:
```
Success! Studio deployed to https://mycreativehome.sanity.studio
```

### Invitare Simonetta come editor

1. Vai su https://www.sanity.io/manage
2. Apri il progetto **My Creative Home**
3. Tab **Members** → **Invite member**
4. Inserisci la sua email Google (`hello.mycreativehome@gmail.com`)
5. Ruolo: **Editor**
6. Lei riceve invito via mail, accetta, e accede su `https://mycreativehome.sanity.studio`

---

## 2) Deploy sito Astro su Vercel

### Setup iniziale (una volta sola)

1. Crea account gratuito su https://vercel.com (signup con GitHub o email)
2. Dal terminale, nella **root** del progetto (non in `studio/`):

```powershell
cd C:\Users\simon\Desktop\claude\my_creative_home
npx vercel
```

Il CLI ti chiederà:

| Domanda | Risposta |
|---|---|
| `Set up and deploy?` | `Y` |
| `Which scope?` | il tuo account |
| `Link to existing project?` | `N` |
| `What's your project's name?` | `my-creative-home` |
| `In which directory is your code located?` | premi Invio (`./`) |
| `Want to modify these settings?` | `N` (auto-detect Astro) |

Il primo deploy parte. Alla fine ti dà un URL tipo `https://my-creative-home-xxxx.vercel.app`.

### Configurare le environment variables

Subito dopo il primo deploy esegui:

```powershell
npx vercel env add PUBLIC_SANITY_PROJECT_ID
```
→ valore: `zlsl8g32`  
→ ambiente: scegli tutti (Production, Preview, Development) con la barra spaziatrice

```powershell
npx vercel env add PUBLIC_SANITY_DATASET
```
→ valore: `production`  
→ ambiente: tutti

Ridistribuisci per applicare le env vars:
```powershell
npx vercel --prod
```

### Deploy futuri

Da quel momento, ogni volta che vuoi pubblicare modifiche:
```powershell
npx vercel --prod
```

Oppure (consigliato), collega il progetto a un repo GitHub dal dashboard Vercel → ogni push su `main` triggera deploy automatico.

---

## 3) Webhook rebuild automatico (Sanity → Vercel)

Quando Simonetta pubblica un nuovo articolo o prodotto, il sito si deve rebuildare per mostrarlo. Configura un webhook:

### Su Vercel
1. Dashboard progetto → **Settings** → **Git** → **Deploy Hooks**
2. Nome: `Sanity publish`, Branch: `main` (o quello che usi)
3. Crea → copia l'URL del hook (`https://api.vercel.com/v1/integrations/deploy/...`)

### Su Sanity
1. https://www.sanity.io/manage → progetto My Creative Home
2. Tab **API** → **Webhooks** → **Create webhook**
3. Name: `Vercel rebuild`
4. URL: incolla l'URL Vercel copiato
5. Trigger on: `Create`, `Update`, `Delete`
6. Filter: `_type in ["post","product","siteSettings","page","author","category"]`
7. Save

Da ora: lei pubblica → 30-60 secondi dopo il sito è aggiornato online.

---

## 4) Dominio personalizzato (opzionale)

1. Compra dominio su Cloudflare/Namecheap (~10€/anno) — es. `mycreativehome.it`
2. Vercel → Settings → Domains → Add → inserisci `mycreativehome.it` e `www.mycreativehome.it`
3. Vercel ti dà i DNS records → li aggiungi nel pannello del provider del dominio
4. Aspetta propagazione DNS (qualche minuto–ora)
5. Aggiorna in [`src/consts.ts`](src/consts.ts): `SITE.url = 'https://mycreativehome.it'`
6. Aggiorna [`astro.config.mjs`](astro.config.mjs): `site: 'https://mycreativehome.it'`
7. Ridistribuisci con `npx vercel --prod`

---

## Checklist post-deploy

- [ ] Studio accessibile su `https://mycreativehome.sanity.studio`
- [ ] Sito Astro accessibile su URL Vercel
- [ ] Env vars `PUBLIC_SANITY_PROJECT_ID` e `PUBLIC_SANITY_DATASET` configurate
- [ ] Simonetta invitata come Editor in Sanity
- [ ] Webhook Sanity → Vercel attivo (test: pubblica un post, controlla che il sito rebuildi)
- [ ] (Eventuale) Dominio custom collegato e SSL attivo
- [ ] Sostituito form `REPLACE_ME` Formspree in `src/pages/contatti.astro` e `src/pages/en/contact.astro`
- [ ] Google Search Console: aggiungi proprietà e invia sitemap (`<dominio>/sitemap-index.xml`)
- [ ] Google Business Profile creato (per ranking locale Veneto)
