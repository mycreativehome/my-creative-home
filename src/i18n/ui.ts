export const ui = {
  it: {
    'nav.home': 'Home',
    'nav.about': 'Chi sono',
    'nav.shop': 'Gnomi',
    'nav.blog': 'Diario',
    'nav.contact': 'Contatti',

    'home.heroKicker': 'Gnomi fatti a mano in Veneto',
    'home.heroTitle': 'Una casa fatta a mano, una creatura alla volta',
    'home.heroLead':
      'Faccio gnomi e piccoli oggetti per la casa con le mie mani, da quando le mie nonne mi hanno insegnato a tenere in mano i ferri. Niente produzione in serie, niente fretta — solo lana, lino, stoffe naturali e tutto il tempo che serve perché ogni pezzo venga bene.',
    'home.heroCtaShop': 'Guarda gli gnomi',
    'home.heroCtaAbout': 'Ciao, sono Simonetta',

    'home.featuredTitle': 'In evidenza',
    'home.latestTitle': 'Dal diario',
    'home.followTitle': 'Seguimi su Instagram',

    'shop.title': 'Gli gnomi',
    'shop.lead':
      'Ogni gnomo nasce nel mio piccolo laboratorio, tra ritagli di stoffa, gomitoli di lana e tante prove. Nessuno è uguale all’altro, ciascuno prende forma lentamente e trova la propria personalità.',
    'shop.orderCta': 'Ordina su WhatsApp',
    'shop.contactCta': 'Scrivimi',
    'shop.shippingNote': 'Spedisco in tutta Italia e in Europa',

    'blog.title': 'Diario',
    'blog.lead':
      'Cosa sto cucendo: tra fili, idee e piccoli imprevisti nascono le mie creazioni. Qui raccolgo storie del laboratorio, quando sento il bisogno di raccontarle.',
    'blog.readMore': 'Leggi tutto',
    'blog.readTime': 'min di lettura',

    'about.title': 'Chi sono',

    'contact.title': 'Contatti',
    'contact.lead':
      "Scrivimi pure. Per una creazione che ti piace, un'idea regalo, una richiesta speciale — rispondo io, di mano mia, sempre.",
    'contact.name': 'Nome',
    'contact.email': 'Email',
    'contact.message': 'Messaggio',
    'contact.send': 'Invia',

    'footer.tagline': 'Gnomi e piccoli oggetti fatti a mano, in Veneto.',
    'footer.rights': 'Tutti i diritti riservati',
    'footer.follow': 'Seguimi',

    'lang.switch': 'English',
  },
  en: {
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.shop': 'Gnomes',
    'nav.blog': 'Journal',
    'nav.contact': 'Contact',

    'home.heroKicker': 'Handmade gnomes from northern Italy',
    'home.heroTitle': 'A home made by hand, one creature at a time',
    'home.heroLead':
      "I make gnomes and small things for the home with my own hands, ever since my grandmothers taught me how to hold knitting needles. No mass production, no rush — just wool, linen, natural fabrics and all the time each piece needs to come out right.",
    'home.heroCtaShop': 'See the gnomes',
    'home.heroCtaAbout': "Hi, I'm Simonetta",

    'home.featuredTitle': 'Featured',
    'home.latestTitle': 'From the journal',
    'home.followTitle': 'Follow on Instagram',

    'shop.title': 'The gnomes',
    'shop.lead':
      "Every gnome is born here, on my work table, surrounded by fabric scraps, balls of yarn and lots of trials. No two are ever the same — they each pass through my hands, one by one.",
    'shop.orderCta': 'Order on WhatsApp',
    'shop.contactCta': 'Message me',
    'shop.shippingNote': 'I ship across Italy and Europe',

    'blog.title': 'Journal',
    'blog.lead':
      "What I'm sewing, where I find ideas, the small messes and lovely surprises from the studio. I write when I have something to say, not to fill space.",
    'blog.readMore': 'Read more',
    'blog.readTime': 'min read',

    'about.title': 'About',

    'contact.title': 'Contact',
    'contact.lead':
      "Please, write me. For a creation you love, a gift idea, a special request — I'm the one who replies, always.",
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send',

    'footer.tagline': 'Handmade gnomes and small things, from the Veneto countryside.',
    'footer.rights': 'All rights reserved',
    'footer.follow': 'Follow',

    'lang.switch': 'Italiano',
  },
} as const;

export type UIKey = keyof (typeof ui)['it'];
