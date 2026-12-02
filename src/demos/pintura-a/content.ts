import { demoLangs, demoLocale, type DemoBusiness, type DemoCopy, type DemoLang } from "../types";

/**
 * Three fictional businesses for the "Presupuesto por foto" design: a Valencia painter (es), a Boston
 * painter (en) and a Rio de Janeiro painter (pt). Names checked to be unused; phone numbers are fictional and never dialled.
 */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Línea Limpia",
    tagline: "Pintores con precio cerrado",
    city: "Valencia",
    phoneDisplay: "600 000 033",
    rating: 4.8,
    reviews: 64,
    years: 12,
    areas: ["Valencia", "Mislata", "Paterna", "Burjassot", "Torrent", "Alboraya"],
    category: "Pintor",
    hours: "Lun–Vie 8:00–19:00 · Sáb 9:00–14:00",
    reviewSamples: [
      { name: "Beatriz F.", text: "Mandé cuatro fotos del piso por WhatsApp y al día siguiente tenía el precio cerrado. Pintaron tres habitaciones en dos días.", when: "hace 2 semanas" },
      { name: "Pablo S.", text: "Nos quitaron el gotelé de todo el salón y las paredes quedaron lisas de verdad. Protegieron el suelo y lo dejaron todo limpio.", when: "hace 1 mes" },
      { name: "Ana M.", text: "Pintaron el piso de alquiler en Mislata entre dos inquilinos. Cumplieron la fecha que pusieron por escrito.", when: "hace 3 meses" },
    ],
    brand: { primary: "#1E3A5F", onPrimary: "#FFFFFF", secondary: "#F2C230", ink: "#15233A", paper: "#F6F4EF" },
  },
  en: {
    name: "Bluetape Painting Co.",
    tagline: "Boston painters, fixed-price estimates",
    city: "Boston",
    phoneDisplay: "(617) 555-0147",
    rating: 4.9,
    reviews: 37,
    years: 8,
    areas: ["Boston", "Cambridge", "Somerville", "Brookline", "Quincy", "Newton"],
    category: "Painter",
    hours: "Mon–Fri 7am–5pm · Sat 8am–noon",
    reviewSamples: [
      { name: "Megan R.", text: "Texted photos of three bedrooms and had a fixed price the next morning. They were done in two days, exactly like the estimate said.", when: "2 weeks ago" },
      { name: "Kevin D.", text: "They took down the popcorn ceiling in our living room and skim-coated it. Perfectly smooth now, and the hardwood floors stayed covered the whole time.", when: "1 month ago" },
      { name: "Priya S.", text: "Repainted our Somerville triple-decker unit between tenants and finished on the date they put in writing.", when: "3 months ago" },
    ],
    brand: { primary: "#263C80", onPrimary: "#FFFFFF", secondary: "#FFD23F", ink: "#121A33", paper: "#F4F5F8" },
  },
  pt: {
    name: "Duas Demãos Pinturas",
    tagline: "Pintura com preço fechado",
    city: "Rio de Janeiro",
    phoneDisplay: "(21) 90000-0034",
    rating: 4.7,
    reviews: 92,
    years: 15,
    areas: ["Rio de Janeiro", "Niterói", "São Gonçalo", "Duque de Caxias", "Nova Iguaçu", "Maricá"],
    category: "Pintor",
    hours: "Seg–Sex 8h–18h · Sáb 8h–12h",
    reviewSamples: [
      { name: "Carolina V.", text: "Mandei fotos do apartamento pelo WhatsApp e no dia seguinte tinha o preço fechado. Pintaram tudo em três dias.", when: "há 2 semanas" },
      { name: "Thiago R.", text: "Tiraram o grafiato da sala e a parede ficou lisinha. Cobriram os móveis e deixaram tudo limpo.", when: "há 1 mês" },
      { name: "Luana P.", text: "Pintaram o apartamento em Niterói antes da mudança e entregaram na data combinada por escrito.", when: "há 3 meses" },
    ],
    brand: { primary: "#12467A", onPrimary: "#FFFFFF", secondary: "#EDBE1F", ink: "#0E2238", paper: "#F3F6F8" },
  },
};

const es = business.es;
const en = business.en;
const pt = business.pt;
/** The Google rating as each market prints it, e.g. "4,8" / "4.9". */
const rating = Object.fromEntries(demoLangs.map((l) => [l, business[l].rating.toLocaleString(demoLocale[l], { minimumFractionDigits: 1 })])) as Record<DemoLang, string>;

type Item = { title: string; body: string };
type Photo = { image: string; alt: string; caption: string };

/** Every visible string on the "Presupuesto por foto" home page. */
export type HomeCopy = {
  nav: { label: string; href: string }[];
  navLabel: string;
  /** Section ids, in the page's own language. */
  ids: { top: string; prices: string; services: string; work: string; reviews: string; areas: string; contact: string };
  hero: {
    badge: string;
    titleBefore: string;
    titleHighlight: string;
    body: string;
    whatsapp: string;
    call: string;
    ticks: string[];
    imageAlt: string;
    card: { label: string; question: string; answer: string; thumbs: { image: string; alt: string }[] };
  };
  prices: { eyebrow: string; title: string; note: string; items: { label: string; price: string }[]; cta: string; aside: string };
  process: { title: string; body: string; steps: Item[] };
  services: { title: string; list: (Item & { icon: "home" | "dots" | "drop" | "building" | "facade" | "shop" })[] };
  work: { title: string; note: string; before: Photo; after: Photo; gallery: Photo[] };
  guarantees: { title: string; items: (Item & { icon: "calendar" | "shield" | "clean" | "medal" })[] };
  zones: { title: string; body: string; cityLabel: string; city: string[]; metroLabel: string; metro: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    body: string;
    whatsapp: string;
    call: string;
    hours: string;
    form: { name: string; phone: string; type: string; types: string[]; message: string; placeholder: string; submit: string; note: string; intro: string };
  };
  footer: { tagline: string; legalLabel: string };
  mobileBar: { call: string; whatsapp: string };
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    navLabel: "Principal",
    ids: { top: "inicio", prices: "precios", services: "servicios", work: "trabajos", reviews: "opiniones", areas: "zonas", contact: "contacto" },
    nav: [
      { label: "Precios", href: "#precios" },
      { label: "Servicios", href: "#servicios" },
      { label: "Trabajos", href: "#trabajos" },
      { label: "Zonas", href: "#zonas" },
      { label: "Contacto", href: "#contacto" },
    ],
    hero: {
      badge: `★ ${rating.es} · ${es.reviews} reseñas en Google`,
      titleBefore: "Pintores en Valencia: pisos, gotelé y comunidades con ",
      titleHighlight: "precio cerrado",
      body: "Mándanos 3 o 4 fotos por WhatsApp y en menos de 24 horas tienes el precio. Te ponemos por escrito el día que empezamos y el día que acabamos, tapamos muebles y suelos, y la limpieza va incluida.",
      whatsapp: "Presupuesto con fotos por WhatsApp",
      call: `Llamar al ${es.phoneDisplay}`,
      ticks: [`${es.years} años pintando en Valencia`, "Fecha fija por escrito", "Limpieza final incluida"],
      imageAlt: "Salón recién pintado con una pared de acento verde salvia, con suelo y muebles limpios",
      card: {
        label: "Así pides presupuesto",
        thumbs: [
          { image: "pin-a-texture-close", alt: "Primer plano de una superficie con gotelé blanco" },
          { image: "pin-a-bedroom-unpainted", alt: "Foto de dormitorio a pintar" },
          { image: "pin-a-hallway-unpainted", alt: "Foto de pasillo a pintar" },
        ],
        question: "Salón y dos dormitorios, quitar gotelé. ¿Cuánto sería?",
        answer: "Con alisado y 2 manos. Ahora te paso el precio cerrado y el día que podemos empezar.",
      },
    },
    prices: {
      eyebrow: "Precios orientativos",
      title: "Lo que cuesta pintar, sin sorpresas",
      note: "Incluye 2 manos de pintura plástica lavable, protección de suelos y muebles, y limpieza al terminar. IVA no incluido. El precio final se cierra al ver tus fotos.",
      items: [
        { label: "Dormitorio (12–15 m²)", price: "desde 160 €" },
        { label: "Salón-comedor (20–25 m²)", price: "desde 260 €" },
        { label: "Piso completo de 70 m²", price: "desde 950 €" },
        { label: "Quitar gotelé y alisar", price: "desde 14 €/m²" },
      ],
      cta: "Enviar fotos y recibir mi precio",
      aside: "Comunidades, fachadas y locales: precio a medida tras visita gratuita.",
    },
    process: {
      title: "De la foto a la pared pintada, en 4 pasos",
      body: "Sin tener que pedir la mañana libre para que vengamos a verlo. Si el trabajo lo necesita, nos acercamos a medir sin coste.",
      steps: [
        { title: "Nos mandas fotos", body: "Una foto de cada pared y los metros aproximados. Si hay humedades o grietas, mejor de cerca." },
        { title: "Precio cerrado en 24 h", body: "Desglosado por partidas: preparación, gotelé, pintura y colores. Lo que pone es lo que pagas, sin extras." },
        { title: "Fecha fija", body: "Te damos día de inicio y de entrega por escrito. Tapamos muebles, suelos y enchufes antes de empezar." },
        { title: "Entrega y limpieza", body: "Repasamos contigo cada habitación, lo recogemos todo y te dejamos la casa lista para entrar a vivir." },
      ],
    },
    services: {
      title: "Qué pintamos",
      list: [
        { icon: "home", title: "Pintura de pisos y casas", body: "Paredes y techos en plástica lavable, mate o satinada. Con la casa vacía o amueblada." },
        { icon: "dots", title: "Quitar gotelé y alisar", body: "Rascado o tendido de pasta, lijado con aspiración y pared lisa lista para pintar." },
        { icon: "drop", title: "Acabados decorativos", body: "Estuco, efecto cemento, paredes de acento y papel pintado. Te asesoramos con el color." },
        { icon: "building", title: "Comunidades y escaleras", body: "Portales, rellanos y patios por fases, sin cortar el paso a los vecinos." },
        { icon: "facade", title: "Fachadas", body: "Limpieza, reparación de fisuras y pintura elastomérica que aguanta el sol y la humedad." },
        { icon: "shop", title: "Locales y oficinas", body: "Trabajamos de noche o en fin de semana para que no cierres ni un día." },
      ],
    },
    work: {
      title: "Trabajos recientes en Valencia",
      note: "Fotos de muestra. Aquí irán las de tus obras.",
      before: { image: "pin-a-plaster", alt: "Operario alisando una pared con gotelé", caption: "Antes: gotelé en el salón" },
      after: { image: "pin-a-scaffold", alt: "La misma pared ya lisa y pintada", caption: "Después: liso y mate · Ruzafa" },
      gallery: [
        { image: "pin-a-bedroom-roller", alt: "Dormitorio pintado con rodillo", caption: "Dormitorio · Benimaclet" },
        { image: "pin-a-color-wall", alt: "Pared de acento en amarillo", caption: "Pared de acento · Campanar" },
        { image: "pin-a-ladder", alt: "Pintor en escalera pintando un techo alto", caption: "Techos altos · Ciutat Vella" },
        { image: "pin-a-kitchen", alt: "Cocina blanca recién pintada", caption: "Cocina antihumedad · Mislata" },
      ],
    },
    guarantees: {
      title: "Lo que te garantizamos, por escrito",
      items: [
        { icon: "calendar", title: "Fecha de entrega fija", body: "El día que acordamos es el día que terminamos. Va en el presupuesto." },
        { icon: "shield", title: "Muebles y suelos protegidos", body: "Plástico, cartón y cinta en todo lo que no se pinta. Movemos los muebles y los volvemos a colocar." },
        { icon: "clean", title: "Limpieza incluida", body: "Barremos, aspiramos y nos llevamos los escombros. No te dejamos ni una gota en el suelo." },
        { icon: "medal", title: "2 años de garantía", body: "Si sale una fisura o la pintura se desconcha por un fallo nuestro, volvemos y lo arreglamos gratis." },
      ],
    },
    zones: {
      title: "Zonas donde trabajamos",
      body: "Valencia ciudad y pueblos de alrededor, sin coste de desplazamiento hasta 25 km.",
      cityLabel: "Valencia ciudad",
      city: ["Ruzafa", "Benimaclet", "Campanar", "Patraix", "El Cabanyal", "Ciutat Vella", "Benicalap", "Quatre Carreres"],
      metroLabel: "Área metropolitana",
      metro: ["Mislata", "Paterna", "Burjassot", "Torrent", "Alboraya", "Manises", "Xirivella", "Catarroja"],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Me podéis dar precio solo con fotos?", a: "Sí, en la mayoría de pisos basta con una foto de cada estancia y los metros aproximados. Si vemos humedades o grietas que no se aprecian bien, pasamos a verlo sin coste." },
        { q: "¿Tengo que vaciar la casa?", a: "No. Agrupamos los muebles en el centro, los cubrimos con plástico y protegemos suelos con cartón. Solo te pedimos que guardes los objetos pequeños y frágiles." },
        { q: "¿Cuánto se tarda en quitar el gotelé de un piso?", a: "Un piso de 70–80 m² suele llevar entre 4 y 6 días con alisado y dos manos de pintura. La fecha exacta va en el presupuesto." },
        { q: "¿Qué pintura usáis?", a: "Plástica lavable de primeras marcas, mate o satinada y con poco olor. En cocinas y baños, pintura antimoho. La marca y la referencia van en el presupuesto." },
        { q: "¿Me ayudáis a elegir los colores?", a: "Sí. Te llevamos la carta de colores y, si dudas, pintamos una muestra en tu pared para que la veas con tu luz antes de decidir." },
      ],
    },
    contact: {
      title: "Pide tu presupuesto",
      body: "Lo más rápido es WhatsApp con fotos. Si prefieres, llámanos o rellena el formulario y te llamamos hoy.",
      whatsapp: `WhatsApp · ${es.phoneDisplay}`,
      call: `Llamar · ${es.phoneDisplay}`,
      hours: "Lunes a viernes de 8:00 a 19:00 · Sábados de 9:00 a 14:00",
      form: {
        intro: `Hola, Línea Limpia: quiero pedir presupuesto.`,
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        types: ["Pintar piso o casa", "Quitar gotelé", "Acabado decorativo", "Comunidad o escalera", "Fachada", "Local u oficina"],
        message: "Cuéntanos qué necesitas",
        placeholder: "Ej.: piso de 80 m², 3 habitaciones, quitar gotelé y pintar en blanco roto.",
        submit: "Quiero mi presupuesto",
        note: "Se abre WhatsApp con tu mensaje. Presupuesto sin compromiso.",
      },
    },
    footer: { tagline: `Pintores en ${es.city} · ${es.phoneDisplay}`, legalLabel: "Legal" },
    mobileBar: { call: "Llamar", whatsapp: "WhatsApp" },
  },
  en: {
    navLabel: "Main",
    ids: { top: "top-of-page", prices: "pricing", services: "services", work: "our-work", reviews: "reviews", areas: "service-area", contact: "contact" },
    nav: [
      { label: "Pricing", href: "#pricing" },
      { label: "Services", href: "#services" },
      { label: "Our work", href: "#our-work" },
      { label: "Service area", href: "#service-area" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      badge: `★ ${rating.en} · ${en.reviews} Google reviews`,
      titleBefore: "Boston painters for condos, triple-deckers and popcorn ceilings, at a ",
      titleHighlight: "fixed price",
      body: "Text us 3 or 4 photos and we’ll send back a price within 24 hours. Start and finish dates in writing, floors and furniture covered, and cleanup included.",
      whatsapp: "Get a free estimate on WhatsApp",
      call: `Call ${en.phoneDisplay}`,
      ticks: [`${en.years} years painting in Boston`, "Licensed & insured", "Cleanup included"],
      imageAlt: "Living room freshly painted with a sage-green accent wall, with clean floors and furniture",
      card: {
        label: "How to get an estimate",
        thumbs: [
          { image: "pin-a-texture-close", alt: "Close-up of a white popcorn-textured surface" },
          { image: "pin-a-bedroom-unpainted", alt: "Photo of a bedroom to paint" },
          { image: "pin-a-hallway-unpainted", alt: "Photo of a hallway to paint" },
        ],
        question: "Living room and two bedrooms, plus the popcorn ceiling in the living room. Ballpark?",
        answer: "Fixed price with a skim coat and 2 coats of paint. Sending it over shortly with a start date.",
      },
    },
    prices: {
      eyebrow: "Typical pricing",
      title: "What painting costs, with no surprises",
      note: "Includes 2 coats of premium washable paint, floor and furniture protection, and cleanup when we’re done. Materials included. We lock in the final price once we see your photos.",
      items: [
        { label: "Bedroom (walls and ceiling)", price: "from $650" },
        { label: "Living room", price: "from $950" },
        { label: "Whole 2-bed condo, interior", price: "from $4,800" },
        { label: "Popcorn ceiling removal", price: "from $3 per sq ft" },
      ],
      cta: "Send photos, get my price",
      aside: "Exteriors, condo associations and storefronts: priced after a free on-site estimate.",
    },
    process: {
      title: "From photo to finished room in 4 steps",
      body: "No estimate visit eating up your morning. If the job needs one, we’ll stop by and measure for free.",
      steps: [
        { title: "You text photos", body: "One photo of each wall and the rough room sizes. Water stains or cracks? Send a close-up." },
        { title: "Fixed price in 24 hours", body: "Line by line: prep, drywall repair, paint and colors. The number on the estimate is the number you pay." },
        { title: "A firm start date", body: "Start and finish dates in writing. We cover furniture and floors and tape off outlets before we begin." },
        { title: "Walkthrough and cleanup", body: "We walk every room with you, pack up and leave your place ready to live in." },
      ],
    },
    services: {
      title: "What we paint",
      list: [
        { icon: "home", title: "Interior painting", body: "Walls, ceilings and trim in washable matte, eggshell or satin. Empty home or fully furnished." },
        { icon: "dots", title: "Popcorn ceiling removal", body: "Older ceilings tested for asbestos and lead first, then scraped or skim-coated smooth and ready for paint." },
        { icon: "drop", title: "Cabinet painting", body: "Kitchen cabinets degreased, sanded, primed and sprayed in a hard-wearing enamel. A new kitchen look without new cabinets." },
        { icon: "building", title: "Condos and triple-deckers", body: "Common hallways and stairwells for condo associations and landlords, done in phases." },
        { icon: "facade", title: "Exterior painting", body: "Clapboard and trim scraped, primed and painted, with lead-safe prep on pre-1978 homes." },
        { icon: "shop", title: "Storefronts and offices", body: "Nights or weekends, so you don’t lose a day of business." },
      ],
    },
    work: {
      title: "Recent jobs around Boston",
      note: "Sample photos. Your own projects go here.",
      before: { image: "pin-a-plaster", alt: "Painter skim-coating a cracked plaster wall", caption: "Before: cracked plaster, living room" },
      after: { image: "pin-a-scaffold", alt: "The same wall, now smooth and painted", caption: "After: smooth, matte finish · South End" },
      gallery: [
        { image: "pin-a-bedroom-roller", alt: "Bedroom painted with a roller", caption: "Bedroom · Jamaica Plain" },
        { image: "pin-a-color-wall", alt: "Yellow accent wall", caption: "Accent wall · Somerville" },
        { image: "pin-a-ladder", alt: "Painter on a ladder painting a high ceiling", caption: "High ceilings · Back Bay" },
        { image: "pin-a-kitchen", alt: "Freshly painted white kitchen cabinets", caption: "Kitchen cabinets · Dorchester" },
      ],
    },
    guarantees: {
      title: "What we guarantee, in writing",
      items: [
        { icon: "calendar", title: "A firm finish date", body: "The day we agree on is the day we finish. It’s written into the estimate." },
        { icon: "shield", title: "Floors and furniture protected", body: "Drop cloths, floor protection and tape on everything we’re not painting. We move the furniture and put it back." },
        { icon: "clean", title: "Cleanup included", body: "We sweep, vacuum and haul away the trash. Not a drop left on your floors." },
        { icon: "medal", title: "2-year warranty", body: "If paint peels or cracks because of our work, we come back and fix it at no charge." },
      ],
    },
    zones: {
      title: "Where we work",
      body: "Boston and nearby cities, with no travel fee within 15 miles.",
      cityLabel: "Boston neighborhoods",
      city: ["South End", "Jamaica Plain", "Dorchester", "Charlestown", "Back Bay", "Roslindale", "West Roxbury", "East Boston"],
      metroLabel: "Nearby cities",
      metro: ["Cambridge", "Somerville", "Brookline", "Quincy", "Newton", "Medford", "Watertown", "Arlington"],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Can you really price a job from photos?", a: "Yes. For most rooms, one photo of each wall and the rough dimensions is enough. If we spot water damage or cracks we can’t judge from a photo, we’ll come by for a free estimate." },
        { q: "Do I need to empty the room?", a: "No. We move furniture to the middle of the room, cover it with plastic and protect the floors. We just ask you to put away small and breakable items." },
        { q: "My house is old. What about lead paint?", a: "Plenty of Boston homes were built before 1978, so we test before we sand or scrape and follow EPA lead-safe work practices: containment, HEPA vacuums and a careful cleanup." },
        { q: "What paint do you use?", a: "Premium washable paint from major brands, low-VOC and low-odor, in matte, eggshell or satin. Mildew-resistant paint in kitchens and baths. The brand and color codes go on the estimate." },
        { q: "Can you help me pick colors?", a: "Yes. We bring color fans, and if you’re torn, we’ll paint sample swatches on your wall so you can see them in your own light before you decide." },
      ],
    },
    contact: {
      title: "Get your free estimate",
      body: "The fastest way is WhatsApp with photos. Or give us a call, or fill out the form and we’ll call you back today.",
      whatsapp: `WhatsApp · ${en.phoneDisplay}`,
      call: `Call · ${en.phoneDisplay}`,
      hours: "Monday–Friday 7am–5pm · Saturday 8am–noon",
      form: {
        intro: "Hi Bluetape, I’d like a painting estimate.",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        types: ["Interior painting", "Popcorn ceiling removal", "Cabinet painting", "Condo or triple-decker", "Exterior painting", "Storefront or office"],
        message: "Tell us what you need",
        placeholder: "E.g. 2-bed condo, about 900 sq ft, walls and ceilings in a soft white.",
        submit: "Get my estimate",
        note: "WhatsApp opens with your message. No obligation.",
      },
    },
    footer: { tagline: `House painters in ${en.city}, MA · Licensed & insured · ${en.phoneDisplay}`, legalLabel: "Legal" },
    mobileBar: { call: "Call", whatsapp: "WhatsApp" },
  },
  pt: {
    navLabel: "Principal",
    ids: { top: "inicio", prices: "precos", services: "servicos", work: "trabalhos", reviews: "avaliacoes", areas: "bairros", contact: "contato" },
    nav: [
      { label: "Preços", href: "#precos" },
      { label: "Serviços", href: "#servicos" },
      { label: "Trabalhos", href: "#trabalhos" },
      { label: "Bairros", href: "#bairros" },
      { label: "Contato", href: "#contato" },
    ],
    hero: {
      badge: `★ ${rating.pt} · ${pt.reviews} avaliações no Google`,
      titleBefore: "Pintores no Rio: apartamentos, casas e condomínios com ",
      titleHighlight: "preço fechado",
      body: "Mande 3 ou 4 fotos pelo WhatsApp e a gente responde com o valor em até 24 horas. Data de início e de entrega por escrito, móveis e piso protegidos e limpeza inclusa.",
      whatsapp: "Orçamento por foto no WhatsApp",
      call: `Ligar para ${pt.phoneDisplay}`,
      ticks: [`${pt.years} anos pintando no Rio`, "Prazo fixo por escrito", "Limpeza final inclusa"],
      imageAlt: "Sala recém-pintada com uma parede de destaque verde-sálvia, com piso e móveis limpos",
      card: {
        label: "Como pedir orçamento",
        thumbs: [
          { image: "pin-a-texture-close", alt: "Close de superfície branca com textura de grafiato" },
          { image: "pin-a-bedroom-unpainted", alt: "Foto de quarto para pintar" },
          { image: "pin-a-hallway-unpainted", alt: "Foto de corredor para pintar" },
        ],
        question: "Sala e dois quartos, tirar o grafiato da sala. Quanto fica?",
        answer: "Preço fechado com massa corrida e 2 demãos: te mando já já com a data de início.",
      },
    },
    prices: {
      eyebrow: "Preços de referência",
      title: "Quanto custa pintar, sem surpresa",
      note: "Inclui 2 demãos de tinta acrílica lavável, proteção de piso e móveis e limpeza no final. Material incluso. O valor final a gente fecha depois de ver suas fotos. Pix ou parcelado no cartão.",
      items: [
        { label: "Quarto (10–12 m²)", price: "a partir de R$ 650" },
        { label: "Sala de estar e jantar", price: "a partir de R$ 980" },
        { label: "Apartamento de 70 m²", price: "a partir de R$ 3.900" },
        { label: "Tirar grafiato e emassar", price: "a partir de R$ 38/m²" },
      ],
      cta: "Mandar fotos e receber meu preço",
      aside: "Condomínios, fachadas e lojas: orçamento sob medida depois da visita grátis.",
    },
    process: {
      title: "Da foto à parede pintada, em 4 passos",
      body: "Sem perder a manhã esperando visita. Se o serviço precisar, a gente passa aí para medir sem custo.",
      steps: [
        { title: "Você manda fotos", body: "Uma foto de cada parede e a metragem aproximada. Se tiver mofo ou rachadura, manda de perto." },
        { title: "Preço fechado em 24 h", body: "Item por item: preparo, massa, tinta e cores. O que está escrito é o que você paga." },
        { title: "Data marcada", body: "Dia de início e de entrega por escrito. Cobrimos móveis, piso e tomadas antes de começar." },
        { title: "Entrega e limpeza", body: "Conferimos cada cômodo com você, recolhemos tudo e deixamos a casa pronta para morar." },
      ],
    },
    services: {
      title: "O que a gente pinta",
      list: [
        { icon: "home", title: "Apartamentos e casas", body: "Paredes e tetos em acrílica lavável, fosca ou acetinada. Com a casa vazia ou mobiliada." },
        { icon: "dots", title: "Tirar grafiato e textura", body: "Raspagem ou massa corrida por cima, lixamento com aspirador e parede lisa pronta para pintar." },
        { icon: "drop", title: "Acabamentos decorativos", body: "Cimento queimado, parede de destaque, efeito marmorizado e papel de parede. Ajudamos na cor." },
        { icon: "building", title: "Condomínios e escadas", body: "Halls, corredores e garagens por etapas, sem fechar a passagem dos moradores." },
        { icon: "facade", title: "Fachadas", body: "Lavagem, tratamento de fissuras e tinta elastomérica que aguenta sol forte e maresia." },
        { icon: "shop", title: "Lojas e escritórios", body: "Trabalhamos à noite ou no fim de semana para você não fechar nenhum dia." },
      ],
    },
    work: {
      title: "Trabalhos recentes no Rio",
      note: "Fotos de exemplo. Aqui entram as fotos das suas obras.",
      before: { image: "pin-a-plaster", alt: "Pintor aplicando massa corrida sobre parede com grafiato", caption: "Antes: grafiato na sala" },
      after: { image: "pin-a-scaffold", alt: "A mesma parede já lisa e pintada", caption: "Depois: lisa e fosca · Tijuca" },
      gallery: [
        { image: "pin-a-bedroom-roller", alt: "Quarto pintado com rolo", caption: "Quarto · Botafogo" },
        { image: "pin-a-color-wall", alt: "Parede de destaque em amarelo", caption: "Parede de destaque · Laranjeiras" },
        { image: "pin-a-ladder", alt: "Pintor na escada pintando um pé-direito alto", caption: "Pé-direito alto · Santa Teresa" },
        { image: "pin-a-kitchen", alt: "Cozinha branca recém-pintada", caption: "Cozinha antimofo · Niterói" },
      ],
    },
    guarantees: {
      title: "O que a gente garante, por escrito",
      items: [
        { icon: "calendar", title: "Data de entrega fixa", body: "O dia combinado é o dia que a gente termina. Vai escrito no orçamento." },
        { icon: "shield", title: "Móveis e piso protegidos", body: "Lona, papelão e fita crepe em tudo que não vai ser pintado. A gente afasta os móveis e coloca de volta." },
        { icon: "clean", title: "Limpeza inclusa", body: "Varremos, aspiramos e levamos o entulho embora. Não fica um pingo de tinta no chão." },
        { icon: "medal", title: "Garantia de 2 anos", body: "Se aparecer fissura ou a tinta descascar por causa do nosso serviço, voltamos sem custo." },
      ],
    },
    zones: {
      title: "Onde a gente atende",
      body: "Rio de Janeiro e cidades vizinhas, sem taxa de deslocamento até 25 km.",
      cityLabel: "Rio de Janeiro",
      city: ["Tijuca", "Botafogo", "Copacabana", "Laranjeiras", "Flamengo", "Méier", "Vila Isabel", "Barra da Tijuca"],
      metroLabel: "Região metropolitana",
      metro: ["Niterói", "São Gonçalo", "Duque de Caxias", "Nova Iguaçu", "Maricá", "Itaboraí", "São João de Meriti", "Nilópolis"],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "Vocês passam o preço só com fotos?", a: "Sim, na maioria dos apartamentos basta uma foto de cada cômodo e a metragem aproximada. Se a gente notar infiltração ou rachadura que não dá para ver direito, vai olhar sem custo." },
        { q: "Preciso esvaziar o apartamento?", a: "Não. Juntamos os móveis no meio do cômodo, cobrimos com lona e protegemos o piso com papelão. Só pedimos que você guarde os objetos pequenos e frágeis." },
        { q: "Quanto tempo leva para tirar o grafiato?", a: "Um apartamento de 70–80 m² costuma levar de 5 a 7 dias com massa corrida e duas demãos. A data exata vai no orçamento." },
        { q: "Que tinta vocês usam?", a: "Acrílica lavável de primeira linha, fosca ou acetinada, com pouco cheiro. Em cozinha e banheiro usamos tinta antimofo. A marca e o código da cor vão no orçamento." },
        { q: "Vocês ajudam a escolher as cores?", a: "Sim. Levamos o catálogo de cores e, se você ficar na dúvida, pintamos uma amostra na sua parede para ver com a luz da sua casa antes de decidir." },
      ],
    },
    contact: {
      title: "Peça seu orçamento",
      body: "O mais rápido é o WhatsApp com fotos. Se preferir, ligue ou preencha o formulário que a gente te liga hoje.",
      whatsapp: `WhatsApp · ${pt.phoneDisplay}`,
      call: `Ligar · ${pt.phoneDisplay}`,
      hours: "Segunda a sexta, das 8h às 18h · Sábado, das 8h às 12h",
      form: {
        intro: "Olá, Duas Demãos: quero pedir um orçamento.",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        types: ["Pintar apartamento ou casa", "Tirar grafiato ou textura", "Acabamento decorativo", "Condomínio ou escada", "Fachada", "Loja ou escritório"],
        message: "Conte o que você precisa",
        placeholder: "Ex.: apartamento de 75 m², 2 quartos, tirar o grafiato da sala e pintar em branco gelo.",
        submit: "Quero meu orçamento",
        note: "O WhatsApp abre com a sua mensagem. Orçamento sem compromisso.",
      },
    },
    footer: { tagline: `Pintores no ${pt.city} · ${pt.phoneDisplay}`, legalLabel: "Informações legais" },
    mobileBar: { call: "Ligar", whatsapp: "WhatsApp" },
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Línea Limpia · Pintores en Valencia con precio cerrado",
    description: "Línea Limpia, pintores en Valencia: pisos, gotelé y comunidades. Presupuesto con fotos por WhatsApp en 24 h, fecha fija por escrito y limpieza incluida.",
    services: [
      {
        slug: "pintar-piso",
        title: "Pintar tu piso completo",
        summary: "Paredes y techos en plástica lavable, con muebles protegidos y fecha de entrega por escrito.",
        intro: "Pintamos pisos y casas en Valencia, vacíos o amueblados. Nos mandas fotos, te damos un precio cerrado por partidas en 24 horas y una fecha de inicio y de entrega que cumplimos.",
        includes: [
          "Protección de suelos con cartón y de muebles con plástico",
          "Reparación de grietas, agujeros y desconchones",
          "Imprimación donde haga falta",
          "2 manos de plástica lavable, mate o satinada",
          "Techos, puertas y rodapiés si los incluyes",
          "Limpieza final y recogida de todo el material",
        ],
        steps: [
          { title: "Fotos por WhatsApp", body: "Una foto de cada estancia y los metros aproximados." },
          { title: "Precio cerrado", body: "Presupuesto por partidas en 24 horas, con marca de pintura y colores." },
          { title: "Pintamos", body: "Un piso de 70 m² suele estar listo en 3 o 4 días." },
          { title: "Repaso y limpieza", body: "Revisamos contigo cada estancia antes de irnos." },
        ],
        priceFrom: "desde 950 €",
        image: "pin-a-roller",
        faq: [
          { q: "¿Puedo seguir viviendo en el piso?", a: "Sí. Pintamos por estancias para que siempre tengas un dormitorio y la cocina disponibles." },
          { q: "¿El precio incluye la pintura?", a: "Sí, el material va incluido. En el presupuesto pone la marca y la referencia de cada color." },
          { q: "¿Y si quiero colores oscuros?", a: "Los colores intensos necesitan una tercera mano. Te lo indicamos en el presupuesto antes de empezar." },
        ],
      },
      {
        slug: "quitar-gotele",
        title: "Quitar gotelé y alisar paredes",
        summary: "Paredes lisas y listas para pintar, con lijado con aspiración y el mínimo polvo.",
        intro: "Quitamos el gotelé rascando o tendiendo pasta encima, según cómo esté la pared. Lijamos con aspiración para que el polvo no llegue al resto de la casa y dejamos la pared lisa y pintada.",
        includes: [
          "Valoración de la pared: rascar o tender pasta",
          "Protección y sellado de puertas y enchufes",
          "Tendido de pasta en 2 capas",
          "Lijado con aspiración",
          "Imprimación selladora",
          "2 manos de pintura y limpieza final",
        ],
        steps: [
          { title: "Fotos de cerca", body: "Con una foto de cerca del gotelé vemos qué técnica conviene." },
          { title: "Precio por m²", body: "Te damos precio cerrado por metro y la fecha de entrega." },
          { title: "Alisado", body: "Pasta, secado y lijado con aspiración, estancia por estancia." },
          { title: "Pintura", body: "Imprimación y dos manos en el color que elijas." },
        ],
        priceFrom: "desde 14 €/m²",
        image: "pin-a-texture-scrape",
        faq: [
          { q: "¿Se ensucia mucho la casa?", a: "Lijamos con aspiración y sellamos puertas con plástico, así que el polvo se queda en la estancia en la que trabajamos." },
          { q: "¿Cuánto se tarda?", a: "Un piso de 70–80 m² lleva entre 4 y 6 días con alisado y pintura." },
          { q: "¿Se puede quitar el gotelé del techo?", a: "Sí, con la misma técnica. Te lo presupuestamos aparte para que decidas." },
        ],
      },
    ],
  },
  en: {
    title: "Bluetape Painting Co. · Boston house painters with fixed-price estimates",
    description: "Bluetape Painting Co., Boston painters for interiors, popcorn ceilings and cabinets. Free estimate from photos within 24 hours, firm dates in writing, cleanup included. Licensed & insured.",
    services: [
      {
        slug: "interior-painting",
        title: "Interior painting, top to bottom",
        summary: "Walls, ceilings and trim in washable paint, furniture protected and the finish date in writing.",
        intro: "We paint condos, apartments and houses across Boston, empty or furnished. Text us photos and we’ll send a line-item, fixed-price estimate within 24 hours, with start and finish dates we stick to.",
        includes: [
          "Floors covered, furniture wrapped in plastic",
          "Drywall repair: nail pops, cracks and dents patched and sanded",
          "Primer on patches and new drywall",
          "2 coats of washable paint, matte or eggshell",
          "Ceilings, doors and trim if you add them",
          "Final cleanup and everything hauled away",
        ],
        steps: [
          { title: "Photos on WhatsApp", body: "One photo of each room and the rough sizes." },
          { title: "Fixed price", body: "A line-item estimate within 24 hours, with the paint brand and colors." },
          { title: "We paint", body: "A 2-bed condo is usually done in 3 to 4 days." },
          { title: "Walkthrough and cleanup", body: "We check every room with you before we leave." },
        ],
        priceFrom: "from $650 per room",
        image: "pin-a-roller",
        faq: [
          { q: "Can I stay home while you work?", a: "Yes. We go room by room so you always have a bedroom and the kitchen." },
          { q: "Is paint included in the price?", a: "Yes, materials are included. The estimate lists the brand and color code for every room." },
          { q: "What if I want dark colors?", a: "Deep colors usually need a third coat. We flag it on the estimate before we start." },
        ],
      },
      {
        slug: "popcorn-ceiling-removal",
        title: "Popcorn ceiling removal",
        summary: "Textured ceilings tested, scraped or skim-coated smooth and painted, with the dust kept in one room.",
        intro: "Popcorn ceilings are all over Boston condos built from the ’50s to the ’80s. We send a sample to the lab for asbestos and lead first, then scrape or skim-coat the ceiling smooth, sealing the room off so the rest of your home stays clean.",
        includes: [
          "Asbestos and lead sample sent to an accredited lab",
          "Room sealed with plastic, floors and furniture covered",
          "Texture misted and scraped, or skim-coated over",
          "2 coats of joint compound, sanded with HEPA dust extraction",
          "Stain-blocking primer and 2 coats of matte ceiling paint",
          "Final cleanup",
        ],
        steps: [
          { title: "Close-up photos", body: "A close-up and the room size tell us how much work it needs." },
          { title: "Test and price", body: "Lab results in a few days, then a fixed price per sq ft." },
          { title: "Smoothing", body: "Scrape or skim, let it dry and sand, one room at a time." },
          { title: "Painting", body: "Primer and two coats of ceiling paint." },
        ],
        priceFrom: "from $3 per sq ft",
        image: "pin-a-texture-scrape",
        faq: [
          { q: "How messy is it?", a: "We seal the doorway, cover everything and sand with HEPA vacuums, so the dust stays in the room we’re working on." },
          { q: "How long does it take?", a: "A typical living room ceiling takes 2 to 3 days, including drying time and paint." },
          { q: "What if the test finds asbestos?", a: "We stop and bring in a licensed abatement company, or skim-coat over it where that’s allowed. You get the cost before anything happens." },
        ],
      },
    ],
  },
  pt: {
    title: "Duas Demãos Pinturas · Pintores no Rio de Janeiro com preço fechado",
    description: "Duas Demãos Pinturas, Rio de Janeiro: apartamentos, casas, grafiato e condomínios. Orçamento por foto no WhatsApp em 24 h, prazo por escrito e limpeza inclusa.",
    services: [
      {
        slug: "pintar-apartamento",
        title: "Pintar seu apartamento inteiro",
        summary: "Paredes e tetos em acrílica lavável, com móveis protegidos e data de entrega por escrito.",
        intro: "Pintamos apartamentos e casas no Rio, vazios ou mobiliados. Você manda fotos, a gente passa um preço fechado item por item em 24 horas e uma data de início e de entrega que a gente cumpre.",
        includes: [
          "Piso protegido com papelão e móveis cobertos com lona",
          "Correção de rachaduras, furos e partes descascadas",
          "Selador ou fundo preparador onde precisar",
          "2 demãos de acrílica lavável, fosca ou acetinada",
          "Tetos, portas e rodapés se você quiser incluir",
          "Limpeza final e retirada de todo o material",
        ],
        steps: [
          { title: "Fotos pelo WhatsApp", body: "Uma foto de cada cômodo e a metragem aproximada." },
          { title: "Preço fechado", body: "Orçamento item por item em 24 horas, com marca da tinta e cores." },
          { title: "A gente pinta", body: "Um apartamento de 70 m² costuma ficar pronto em 4 ou 5 dias." },
          { title: "Revisão e limpeza", body: "Conferimos cada cômodo com você antes de ir embora." },
        ],
        priceFrom: "a partir de R$ 3.900",
        image: "pin-a-roller",
        faq: [
          { q: "Posso continuar morando no apartamento?", a: "Pode. A gente pinta por cômodos para você ter sempre um quarto e a cozinha liberados." },
          { q: "O preço inclui a tinta?", a: "Sim, o material está incluso. No orçamento vem a marca e o código de cada cor." },
          { q: "E se eu quiser cores escuras?", a: "Cores fortes pedem uma terceira demão. A gente avisa no orçamento antes de começar." },
        ],
      },
      {
        slug: "tirar-grafiato",
        title: "Tirar grafiato e deixar a parede lisa",
        summary: "Parede lisa e pronta para pintar, com lixamento com aspirador e o mínimo de pó.",
        intro: "Tiramos o grafiato ou a textura raspando ou aplicando massa corrida por cima, conforme o estado da parede. Lixamos com aspirador para o pó não se espalhar pela casa e entregamos a parede lisa e pintada.",
        includes: [
          "Avaliação da parede: raspar ou emassar por cima",
          "Proteção e vedação de portas e tomadas",
          "Massa corrida em 2 camadas",
          "Lixamento com aspirador",
          "Fundo selador",
          "2 demãos de tinta e limpeza final",
        ],
        steps: [
          { title: "Fotos de perto", body: "Com uma foto de perto da textura, a gente vê a melhor técnica." },
          { title: "Preço por m²", body: "Preço fechado por metro e a data de entrega." },
          { title: "Emassamento", body: "Massa, secagem e lixamento com aspirador, cômodo por cômodo." },
          { title: "Pintura", body: "Fundo e duas demãos na cor que você escolher." },
        ],
        priceFrom: "a partir de R$ 38/m²",
        image: "pin-a-texture-scrape",
        faq: [
          { q: "Faz muita sujeira?", a: "Lixamos com aspirador e vedamos as portas com plástico, então o pó fica só no cômodo onde estamos trabalhando." },
          { q: "Quanto tempo leva?", a: "Um apartamento de 70–80 m² leva de 5 a 7 dias com massa corrida e pintura." },
          { q: "Dá para tirar textura do teto?", a: "Dá, com a mesma técnica. A gente orça à parte para você decidir." },
        ],
      },
    ],
  },
};
