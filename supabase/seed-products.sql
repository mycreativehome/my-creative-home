-- Sync 5 featured products with the latest, more sincere copy from src/data/products.ts.
-- Safe to re-run: updates ONLY the text fields by slug, leaves price/availability/sort_order untouched.
-- Run this in Supabase SQL Editor whenever you update product descriptions in code.

UPDATE products SET
  tagline_it = 'La gnoma con i ferri a maglia',
  tagline_en = 'The little knitting gnome',
  description_it = 'Greta è stata la prima. L''ho cucita dopo anni passati a guardare le mie nonne lavorare a maglia da piccola — è un po'' loro, un po'' me. Cappello in maglia di lino rosa antico con pailettes argentati (le ho cucite una per una, sì), due lunghe trecce di cotone avorio e un piccolo ferro tra le mani con un lavoro appena iniziato. Sul ventre, un cuoricino in lino a fiori — perché ogni gnoma ha un po'' di cuore che porta in giro.',
  description_en = 'Greta was the first one. I made her after years of watching my grandmothers knit as a kid — she''s a bit them, a bit me. Dusty pink linen knit hat with silver sequins (yes, sewn on one by one), two long ivory cotton braids, and a tiny knitting needle in her hands with a barely-started piece. On her belly, a floral linen heart — because every gnome carries a little bit of heart around.'
WHERE slug = 'greta-la-maglierina';

UPDATE products SET
  tagline_it = 'L''eleganza del lillà',
  tagline_en = 'The elegance of lilac',
  description_it = 'Viola è quella che metto sulla mensola del tinello, perché sta bene un po'' ovunque. Cappello in jersey lilla con un fiocco satinato rosa cipria che mi piace troppo (l''ho recuperato da un vecchio confezione di dolci, niente si butta). Una gnoma sobria, perfetta per chi non vuole cose troppo appariscenti.',
  description_en = 'Viola is the one I keep on my dining room shelf, because she fits anywhere. Lilac jersey hat with a powder-pink satin bow I love a bit too much (rescued from old packaging, nothing gets thrown away here). A quiet gnome, perfect if you don''t want things too showy.'
WHERE slug = 'viola';

UPDATE products SET
  tagline_it = 'Verde come il bosco a settembre',
  tagline_en = 'Green as the woods in September',
  description_it = 'Edera è la mia preferita per le case un po'' country. Cappello in maglia di lana mélange verde oliva con pailettes che fanno luce diversa a seconda dell''ora, fiocco in raso verde scuro. Barba lunga di pelo grigio chiaro che a tatto è ridicolo quanto è soffice. Sta benissimo appoggiata su un piatto bianco con dei rametti di eucalipto o di olivo.',
  description_en = 'Edera is my favourite for slightly country homes. Olive green mélange knit cap with sequins that catch the light differently throughout the day, dark green satin bow. Long beard in soft light grey faux fur — silly how soft. Looks lovely sitting on a white plate with sprigs of eucalyptus or olive.'
WHERE slug = 'edera';

UPDATE products SET
  tagline_it = 'Lo gnomo del giardino',
  tagline_en = 'The garden gnome',
  description_it = 'Margherita ha sempre il sorriso, si vede. È la giardiniera della famiglia di gnomi: cappello in velluto color ocra con un fiore in stoffa color salvia e bottone giallo (è uno di quelli che recupero dai vecchi golfini di mio nonno), e accanto a lei un piccolo secchiello in zinco vero. La metto sempre vicino alle piante in cucina o in veranda — sembra che le tenga d''occhio.',
  description_en = 'Margherita is always smiling, you can tell. She''s the gardener of the gnome family: ochre velvet hat with a sage fabric flower and a yellow button (one I salvaged from my grandfather''s old cardigans), and a real little zinc bucket beside her. I always place her near plants in the kitchen or on the porch — looks like she''s keeping an eye on them.'
WHERE slug = 'margherita';

UPDATE products SET
  tagline_it = 'Il profumo della Provenza',
  tagline_en = 'The scent of Provence',
  description_it = 'Lavanda nasce dopo un viaggio in Provenza qualche estate fa, dove ho capito che la lavanda non è solo un colore — è un''atmosfera. Cappello in velluto malva, treccia laterale avorio, e una vera spiga di lavanda essiccata cucita sul fianco. Dentro ci metto qualche goccia di olio essenziale, quindi profuma davvero per settimane. Bellissima sul comodino.',
  description_en = 'Lavanda came after a trip to Provence a few summers back, where I understood lavender isn''t just a colour — it''s an atmosphere. Mauve velvet hat, ivory side braid, and a real dried lavender stem sewn at her side. I add a few drops of essential oil into the stuffing, so she actually smells lovely for weeks. Beautiful on a bedside table.'
WHERE slug = 'lavanda';
