const G = (file: string) => `/gnomi/${file}`;

export type Bilingual = { it: string; en: string };

export interface LocalProduct {
  slug: string;
  name: Bilingual;
  tagline: Bilingual;
  description: Bilingual;
  images: string[];
  category: Bilingual;
  materials: Bilingual;
  dimensions: string;
  available: boolean;
  featured?: boolean;
}

export const LOCAL_PRODUCTS: LocalProduct[] = [
  {
    slug: 'greta-la-maglierina',
    name: { it: 'Greta', en: 'Greta' },
    tagline: { it: 'La gnoma con i ferri a maglia', en: 'The little knitting gnome' },
    description: {
      it: "Greta è stata la prima. L'ho cucita dopo anni passati a guardare le mie nonne lavorare a maglia da piccola — è un po' loro, un po' me. Cappello in maglia di lino rosa antico con pailettes argentati (le ho cucite una per una, sì), due lunghe trecce di cotone avorio e un piccolo ferro tra le mani con un lavoro appena iniziato. Sul ventre, un cuoricino in lino a fiori — perché ogni gnoma ha un po' di cuore che porta in giro.",
      en: "Greta was the first one. I made her after years of watching my grandmothers knit as a kid — she's a bit them, a bit me. Dusty pink linen knit hat with silver sequins (yes, sewn on one by one), two long ivory cotton braids, and a tiny knitting needle in her hands with a barely-started piece. On her belly, a floral linen heart — because every gnome carries a little bit of heart around.",
    },
    images: [G('FB_IMG_1733209933749.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Lino, lana, cotone, pailettes', en: 'Linen, wool, cotton, sequins' },
    dimensions: '~22 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'celeste-trio',
    name: { it: 'Trio Celeste', en: 'Celeste Trio' },
    tagline: { it: 'Tre piccoli amici in altalena', en: 'Three little friends on a swing' },
    description: {
      it: "Una piccola famiglia di tre gnomi in tonalità di azzurro polvere e turchese. Il più grande siede su un'altalena di legno e corda di canapa, con calze a righe bianche e azzurre; i due piccoli sono fratellini con cappello a pois e fiocchetti. Pensati per essere appesi insieme o separati, sopra una cassettiera o accanto al letto dei bambini.",
      en: "A small family of three gnomes in dusty blue and teal. The biggest sits on a wooden-and-hemp swing wearing white-and-blue striped socks; the two little ones are siblings with polka dot caps and tiny bows. Designed to hang together or apart, above a dresser or by a child's bed.",
    },
    images: [G('FB_IMG_1733784717374.jpg'), G('FB_IMG_1733784728694.jpg'), G('FB_IMG_1733784764815.jpg')],
    category: { it: 'Gruppi & scene', en: 'Groups & scenes' },
    materials: { it: 'Maglia, velluto, cotone, legno, canapa', en: 'Knit, velvet, cotton, wood, hemp' },
    dimensions: '~18 cm (grande) · ~9 cm (piccoli)',
    available: true,
    featured: true,
  },
  {
    slug: 'olivia',
    name: { it: 'Olivia', en: 'Olivia' },
    tagline: { it: 'Lo gnomo che ascolta il silenzio', en: 'The gnome who listens to the silence' },
    description: {
      it: "Olivia ha un cappello in feltro color salvia, lavorato a punto basso e impreziosito da un bottone in legno. Una creatura sobria, perfetta per chi cerca una decorazione discreta e adatta a qualsiasi stile, dal moderno al country chic.",
      en: "Olivia has a sage felt cap, hand-finished with low-stitch work and a small wooden button. A quiet little creature, perfect for those who want a discreet decoration that suits any style, from modern to country chic.",
    },
    images: [G('FB_IMG_1738772643379.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Feltro, cotone, legno', en: 'Felt, cotton, wood' },
    dimensions: '~18 cm',
    available: true,
  },
  {
    slug: 'viola',
    name: { it: 'Viola', en: 'Viola' },
    tagline: { it: 'L\'eleganza del lillà', en: 'The elegance of lilac' },
    description: {
      it: "Viola è quella che metto sulla mensola del tinello, perché sta bene un po' ovunque. Cappello in jersey lilla con un fiocco satinato rosa cipria che mi piace troppo (l'ho recuperato da un vecchio confezione di dolci, niente si butta). Una gnoma sobria, perfetta per chi non vuole cose troppo appariscenti.",
      en: "Viola is the one I keep on my dining room shelf, because she fits anywhere. Lilac jersey hat with a powder-pink satin bow I love a bit too much (rescued from old packaging, nothing gets thrown away here). A quiet gnome, perfect if you don't want things too showy.",
    },
    images: [G('FB_IMG_1739394096403.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Jersey, raso, cotone', en: 'Jersey, satin, cotton' },
    dimensions: '~24 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'bianca',
    name: { it: 'Bianca', en: 'Bianca' },
    tagline: { it: 'Per momenti di festa', en: 'For special moments' },
    description: {
      it: "Bianca è una gnoma elegante con cappello in lana bouclé color panna e un cuoricino glitterato sul ventre. Tiene fra le mani una calla in feltro. La creo spesso come bomboniera per battesimi e prime comunioni, su richiesta nei colori desiderati.",
      en: "Bianca is an elegant gnome with a cream bouclé wool hat and a glittery little heart on her belly. She holds a felt calla lily. Often made as a favor for christenings and first communions, custom colours available on request.",
    },
    images: [G('FB_IMG_1739997342255.jpg')],
    category: { it: 'Bomboniere', en: 'Favors' },
    materials: { it: 'Bouclé, feltro, cotone', en: 'Bouclé, felt, cotton' },
    dimensions: '~20 cm',
    available: true,
  },
  {
    slug: 'edera',
    name: { it: 'Edera', en: 'Edera' },
    tagline: { it: 'Verde come il bosco a settembre', en: 'Green as the woods in September' },
    description: {
      it: "Edera è la mia preferita per le case un po' country. Cappello in maglia di lana mélange verde oliva con pailettes che fanno luce diversa a seconda dell'ora, fiocco in raso verde scuro. Barba lunga di pelo grigio chiaro che a tatto è ridicolo quanto è soffice. Sta benissimo appoggiata su un piatto bianco con dei rametti di eucalipto o di olivo.",
      en: "Edera is my favourite for slightly country homes. Olive green mélange knit cap with sequins that catch the light differently throughout the day, dark green satin bow. Long beard in soft light grey faux fur — silly how soft. Looks lovely sitting on a white plate with sprigs of eucalyptus or olive.",
    },
    images: [G('FB_IMG_1740574646986.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Lana mélange, pailettes, raso, pelliccia sintetica', en: 'Mélange wool, sequins, satin, faux fur' },
    dimensions: '~22 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'marta',
    name: { it: 'Marta', en: 'Marta' },
    tagline: { it: 'La piccola di casa', en: 'The little one of the house' },
    description: {
      it: "Marta è una mini gnoma alta circa 12 cm, ideale come complemento ad altri pezzi della collezione o come piccolo regalo. Cappello in lana ruvida e barba bianca.",
      en: "Marta is a mini gnome about 12 cm tall, ideal as a companion to other pieces in the collection or as a small gift. Rough wool hat and white beard.",
    },
    images: [G('FB_IMG_1742839972096.jpg')],
    category: { it: 'Mini gnomi', en: 'Mini gnomes' },
    materials: { it: 'Lana, cotone', en: 'Wool, cotton' },
    dimensions: '~12 cm',
    available: true,
  },
  {
    slug: 'sofia',
    name: { it: 'Sofia', en: 'Sofia' },
    tagline: { it: 'Quella che porta fortuna', en: 'The one who brings luck' },
    description: {
      it: "Sofia tiene tra le mani un piccolo quadrifoglio in feltro. Cappello in velluto a costine color burro e bottone in legno tornito. La regalo spesso per inaugurazioni di case nuove e nuovi capitoli di vita.",
      en: "Sofia holds a tiny felt four-leaf clover. Butter corduroy velvet hat and a turned wooden button. Often gifted for new home celebrations and new chapters in life.",
    },
    images: [G('FB_IMG_1744140330274.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Velluto, feltro, legno', en: 'Velvet, felt, wood' },
    dimensions: '~19 cm',
    available: true,
  },
  {
    slug: 'caterina',
    name: { it: 'Caterina', en: 'Caterina' },
    tagline: { it: 'Quella che sa di casa', en: 'The one that smells like home' },
    description: {
      it: "Caterina veste un cappello in maglia caramello con riga decorativa più scura. La sua barba è particolarmente lunga e morbida, color sabbia. Sta benissimo posata su un tagliere in legno o su una madia in cucina.",
      en: "Caterina wears a caramel knit cap with a darker decorative stripe. Her beard is especially long and soft, sand-coloured. Beautiful sitting on a wooden cutting board or in a kitchen sideboard.",
    },
    images: [G('FB_IMG_1758735320226.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Maglia, cotone, pelliccia sintetica', en: 'Knit, cotton, faux fur' },
    dimensions: '~21 cm',
    available: true,
  },
  {
    slug: 'margherita',
    name: { it: 'Margherita', en: 'Margherita' },
    tagline: { it: 'Lo gnomo del giardino', en: 'The garden gnome' },
    description: {
      it: "Margherita ha sempre il sorriso, si vede. È la giardiniera della famiglia di gnomi: cappello in velluto color ocra con un fiore in stoffa color salvia e bottone giallo (è uno di quelli che recupero dai vecchi golfini di mio nonno), e accanto a lei un piccolo secchiello in zinco vero. La metto sempre vicino alle piante in cucina o in veranda — sembra che le tenga d'occhio.",
      en: "Margherita is always smiling, you can tell. She's the gardener of the gnome family: ochre velvet hat with a sage fabric flower and a yellow button (one I salvaged from my grandfather's old cardigans), and a real little zinc bucket beside her. I always place her near plants in the kitchen or on the porch — looks like she's keeping an eye on them.",
    },
    images: [G('FB_IMG_1759263338495.jpg'), G('FB_IMG_1759263342370.jpg')],
    category: { it: 'Gnomi giardinieri', en: 'Garden gnomes' },
    materials: { it: 'Velluto, cotone, zinco, bottoni', en: 'Velvet, cotton, zinc, buttons' },
    dimensions: '~23 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'lavanda',
    name: { it: 'Lavanda', en: 'Lavanda' },
    tagline: { it: 'Il profumo della Provenza', en: 'The scent of Provence' },
    description: {
      it: "Lavanda nasce dopo un viaggio in Provenza qualche estate fa, dove ho capito che la lavanda non è solo un colore — è un'atmosfera. Cappello in velluto malva, treccia laterale avorio, e una vera spiga di lavanda essiccata cucita sul fianco. Dentro ci metto qualche goccia di olio essenziale, quindi profuma davvero per settimane. Bellissima sul comodino.",
      en: "Lavanda came after a trip to Provence a few summers back, where I understood lavender isn't just a colour — it's an atmosphere. Mauve velvet hat, ivory side braid, and a real dried lavender stem sewn at her side. I add a few drops of essential oil into the stuffing, so she actually smells lovely for weeks. Beautiful on a bedside table.",
    },
    images: [G('FB_IMG_1760385152898.jpg'), G('FB_IMG_1760385178520.jpg'), G('FB_IMG_1760385189276.jpg'), G('FB_IMG_1760385198914.jpg')],
    category: { it: 'Gnomi profumati', en: 'Scented gnomes' },
    materials: { it: 'Velluto, lavanda essiccata, cotone, olio essenziale', en: 'Velvet, dried lavender, cotton, essential oil' },
    dimensions: '~22 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'iris',
    name: { it: 'Iris', en: 'Iris' },
    tagline: { it: 'Sognante e poetica', en: 'Dreamy and poetic' },
    description: {
      it: "Iris ha un cappello in bouclé rosa cipria con un piccolo bottone-fiore della stessa tonalità. La sua espressione semplice — solo un nasino — la rende perfetta per qualsiasi stanza, dal salotto al bagno.",
      en: "Iris wears a powder pink bouclé hat with a small flower-button in the same shade. Her simple expression — just a little nose — makes her perfect for any room, from the living room to the bathroom.",
    },
    images: [G('FB_IMG_1761775290945.jpg'), G('FB_IMG_1761775330430.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Bouclé, cotone, bottoni', en: 'Bouclé, cotton, buttons' },
    dimensions: '~20 cm',
    available: true,
  },
  {
    slug: 'rosa',
    name: { it: 'Rosa', en: 'Rosa' },
    tagline: { it: 'Tre angolazioni, una storia', en: 'Three angles, one story' },
    description: {
      it: "Rosa è una gnoma fotografata in tre momenti — di fronte, di profilo, in atmosfera notturna con luci calde. Cappello in lana mohair rosa antico, barba grigio chiaro, dettaglio floreale dipinto a mano. Pezzo unico, non replicabile esattamente.",
      en: "Rosa is a gnome photographed in three moments — front, profile, in warm evening light. Antique pink mohair wool hat, light grey beard, hand-painted floral detail. One-of-a-kind piece, not exactly replicable.",
    },
    images: [G('FB_IMG_1762719949029.jpg'), G('FB_IMG_1762719970667.jpg'), G('FB_IMG_1762719980724.jpg')],
    category: { it: 'Pezzi unici', en: 'One of a kind' },
    materials: { it: 'Mohair, cotone, vernice acrilica', en: 'Mohair, cotton, acrylic paint' },
    dimensions: '~25 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'stella',
    name: { it: 'Stella', en: 'Stella' },
    tagline: { it: 'Quattro angolazioni, mille dettagli', en: 'Four angles, a thousand details' },
    description: {
      it: "Stella è una delle mie creazioni più curate, con quattro foto che ne mostrano tutti i dettagli: cappello, tessitura, barba, bottoni decorativi e cucitura. Adatta a chi cerca un pezzo importante da regalare o da tenere in vista nel proprio salotto.",
      en: "Stella is one of my most detailed creations, with four photos showcasing all the details: hat, weave, beard, decorative buttons and stitching. For someone looking for an important piece to gift or display in the living room.",
    },
    images: [G('FB_IMG_1762891645842.jpg'), G('FB_IMG_1762891645842(1).jpg'), G('FB_IMG_1762891662501.jpg'), G('FB_IMG_1762891668376.jpg')],
    category: { it: 'Pezzi unici', en: 'One of a kind' },
    materials: { it: 'Lana, velluto, cotone, bottoni decorativi', en: 'Wool, velvet, cotton, decorative buttons' },
    dimensions: '~26 cm',
    available: true,
  },
  {
    slug: 'lucia',
    name: { it: 'Lucia', en: 'Lucia' },
    tagline: { it: 'Per il periodo dell\'Avvento', en: 'For the Advent season' },
    description: {
      it: "Lucia è una gnoma natalizia con cappello rosso bordeaux in panno fine, finito da un campanellino dorato sulla punta. Indossa una sciarpina in lana grezza color avorio. Sta benissimo in cima al camino o vicino al presepe.",
      en: "Lucia is a Christmas gnome with a burgundy red wool hat, finished with a tiny gold bell on the tip. She wears an ivory raw wool scarf. Beautiful on the mantelpiece or next to the nativity scene.",
    },
    images: [G('FB_IMG_1763473587243.jpg'), G('FB_IMG_1763473607435.jpg')],
    category: { it: 'Natale', en: 'Christmas' },
    materials: { it: 'Panno, lana, metallo dorato', en: 'Felted cloth, wool, gold metal' },
    dimensions: '~22 cm',
    available: true,
  },
  {
    slug: 'nora',
    name: { it: 'Nora', en: 'Nora' },
    tagline: { it: 'Discreta e sincera', en: 'Discreet and sincere' },
    description: {
      it: "Nora è la gnoma più semplice della collezione, perfetta per chi si avvicina per la prima volta agli gnomi fatti a mano. Cappello in cotone tinta unita, barba ben rifinita. Un buon regalo per dire 'pensavo a te'.",
      en: "Nora is the simplest gnome in the collection, perfect for those approaching handmade gnomes for the first time. Solid-colour cotton hat, neatly finished beard. A good gift to say 'I was thinking of you'.",
    },
    images: [G('FB_IMG_1764310462423.jpg')],
    category: { it: 'Mini gnomi', en: 'Mini gnomes' },
    materials: { it: 'Cotone, pelliccia sintetica', en: 'Cotton, faux fur' },
    dimensions: '~15 cm',
    available: true,
  },
  {
    slug: 'adele',
    name: { it: 'Adele', en: 'Adele' },
    tagline: { it: 'Gnoma giardiniera in verde salvia', en: 'Sage green garden gnome' },
    description: {
      it: "Adele indossa un cappello in jersey verde salvia con un fiore in stoffa giallo ocra. Tiene tra le mani un piccolo cactus in feltro fatto a mano e ha una paletta in legno gialla cucita sul grembiulino floreale. Una vera gnoma del verde.",
      en: "Adele wears a sage green jersey hat with an ochre fabric flower. She holds a tiny handmade felt cactus, and a yellow wooden trowel is sewn onto her floral apron. A true gardening gnome.",
    },
    images: [G('FB_IMG_1765548460807.jpg'), G('FB_IMG_1765548481973.jpg'), G('FB_IMG_1765548501589.jpg')],
    category: { it: 'Gnomi giardinieri', en: 'Garden gnomes' },
    materials: { it: 'Jersey, feltro, cotone floreale, legno', en: 'Jersey, felt, floral cotton, wood' },
    dimensions: '~21 cm',
    available: true,
    featured: true,
  },
  {
    slug: 'camilla',
    name: { it: 'Camilla', en: 'Camilla' },
    tagline: { it: 'L\'amica della buonanotte', en: 'The bedtime friend' },
    description: {
      it: "Camilla tiene tra le mani un piccolo cuscino rosa a pois con un orsetto disegnato — un dettaglio dolcissimo per la cameretta dei bambini. Cappello in bouclé rosa con fiore decorativo. Pensata come regalo di benvenuto per i neonati.",
      en: "Camilla holds a small pink polka-dot pillow with a teddy bear print — the sweetest detail for a children's room. Bouclé pink hat with a decorative flower. Designed as a welcome gift for newborns.",
    },
    images: [G('FB_IMG_1770395156795.jpg')],
    category: { it: 'Bambini', en: 'For children' },
    materials: { it: 'Bouclé, cotone a pois, stampa decorativa', en: 'Bouclé, polka dot cotton, decorative print' },
    dimensions: '~23 cm',
    available: true,
  },
  {
    slug: 'mirto',
    name: { it: 'Mirto', en: 'Mirto' },
    tagline: { it: 'Profumo di macchia mediterranea', en: 'A scent of Mediterranean scrub' },
    description: {
      it: "Mirto è uno gnomo nei toni del verde scuro e del marrone, ispirato alla macchia mediterranea. Cappello in lana cotta verde bosco, barba castano chiaro. Per chi ama gli arredi naturali, in legno grezzo e ceramiche artigianali.",
      en: "Mirto is a gnome in dark green and brown tones, inspired by Mediterranean scrubland. Boiled green wool hat, light brown beard. For lovers of natural decor — raw wood and artisan ceramics.",
    },
    images: [G('FB_IMG_1770816812315.jpg')],
    category: { it: 'Gnomi da collezione', en: 'Collectible gnomes' },
    materials: { it: 'Lana cotta, cotone', en: 'Boiled wool, cotton' },
    dimensions: '~20 cm',
    available: true,
  },
  {
    slug: 'aurora',
    name: { it: 'Aurora', en: 'Aurora' },
    tagline: { it: 'La luce del mattino', en: 'The morning light' },
    description: {
      it: "Aurora chiude la collezione con il suo cappello in misto seta rosa pesca che cattura la luce del mattino. Due foto ne mostrano la sfumatura cromatica diversa in due momenti della giornata — è davvero un pezzo da scegliere dal vivo o tramite WhatsApp video.",
      en: "Aurora closes the collection with her peach-pink silk-blend hat that catches the morning light. Two photos show how her colour shifts during the day — really a piece to choose in person or via WhatsApp video.",
    },
    images: [G('FB_IMG_1776624261116.jpg'), G('FB_IMG_1776624275357.jpg')],
    category: { it: 'Pezzi unici', en: 'One of a kind' },
    materials: { it: 'Misto seta, cotone', en: 'Silk blend, cotton' },
    dimensions: '~24 cm',
    available: true,
    featured: true,
  },
];

export function getLocalProductBySlug(slug: string): LocalProduct | undefined {
  return LOCAL_PRODUCTS.find((p) => p.slug === slug);
}

export function getLocalProductCategories(lang: 'it' | 'en'): string[] {
  return Array.from(new Set(LOCAL_PRODUCTS.map((p) => p.category[lang]))).sort();
}

export function getFeaturedLocalProducts(): LocalProduct[] {
  return LOCAL_PRODUCTS.filter((p) => p.featured);
}

export function getRelatedLocalProducts(slug: string, lang: 'it' | 'en', count = 3): LocalProduct[] {
  const current = getLocalProductBySlug(slug);
  if (!current) return LOCAL_PRODUCTS.slice(0, count);
  const sameCategory = LOCAL_PRODUCTS.filter(
    (p) => p.slug !== slug && p.category[lang] === current.category[lang]
  );
  const others = LOCAL_PRODUCTS.filter((p) => p.slug !== slug && p.category[lang] !== current.category[lang]);
  return [...sameCategory, ...others].slice(0, count);
}
