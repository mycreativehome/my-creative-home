-- Sync content_blocks with the latest hardcoded fallbacks in source.
-- Safe to re-run: upserts by `key`, only updates the value columns.
-- Run this in Supabase SQL Editor whenever you change copy in code that
-- corresponds to a key here, to keep the admin in sync with the site fallback.

INSERT INTO content_blocks (key, value_it, value_en, description) VALUES
  (
    'home.hero.line1',
    'Una casa',
    'A home',
    'Hero homepage — riga 1 (roman, non corsivo)'
  ),
  (
    'home.hero.line2_italic',
    'fatta a mano,',
    'made by hand,',
    'Hero homepage — riga 2 (corsivo, colore clay)'
  ),
  (
    'home.hero.line3',
    'una creatura',
    'one creature',
    'Hero homepage — riga 3 (roman)'
  ),
  (
    'home.hero.line4_italic',
    'alla volta.',
    'at a time.',
    'Hero homepage — riga 4 (corsivo)'
  ),
  (
    'home.hero.lead',
    'Faccio gnomi e piccoli oggetti per la casa con le mie mani, da quando le mie nonne mi hanno insegnato a tenere in mano i ferri. Niente produzione in serie, niente fretta — solo lana, lino, stoffe naturali e tutto il tempo che serve perché ogni pezzo venga bene.',
    'I make gnomes and small things for the home with my own hands, ever since my grandmothers taught me how to hold knitting needles. No mass production, no rush — just wool, linen, natural fabrics and all the time each piece needs to come out right.',
    'Hero homepage — paragrafo introduttivo sotto il titolo'
  ),
  (
    'home.hero.caption_line1',
    'ogni gnomo',
    'each gnome',
    'Hero — annotazione scritta a mano sopra la foto (riga 1)'
  ),
  (
    'home.hero.caption_line2',
    'ha un nome',
    'has a name',
    'Hero — annotazione scritta a mano sopra la foto (riga 2)'
  ),
  (
    'about.kicker',
    'Creativa da sempre',
    'Creative from the start',
    'Pagina Chi sono — etichetta sopra il titolo'
  ),
  (
    'about.intro_paragraph',
    'Benvenuto/a nella mia casa creativa, un luogo dove, da sempre, prendono forma idee, emozioni e piccoli sogni attraverso le mani e la fantasia.',
    'Welcome to my creative home, a place where, as always, ideas, emotions and little dreams take shape through hands and imagination.',
    'Pagina Chi sono — primo paragrafo (apertura)'
  ),
  (
    'about.closing',
    'Ogni creazione nasce lentamente, tra idee, prove e cura per i dettagli. Il mio desiderio è che possa regalare a chi la incontra un''emozione autentica e un pizzico di meraviglia.',
    'Every creation comes to life slowly, among ideas, experiments and care for the details. My wish is that it brings whoever meets it a genuine emotion and a touch of wonder.',
    'Pagina Chi sono — chiusura'
  )
ON CONFLICT (key) DO UPDATE SET
  value_it = EXCLUDED.value_it,
  value_en = EXCLUDED.value_en,
  description = EXCLUDED.description;
