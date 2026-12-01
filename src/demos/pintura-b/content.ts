import type { DemoBusiness, DemoCopy, DemoLang } from "../types";

/**
 * Three fictional businesses for the "Acabado de revista" design: a Valencia decorative-painting studio (es), a
 * Savannah painter (en) and a Salvador painting atelier (pt). Names checked to be unused; phone numbers are fictional and never dialled.
 */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Taller Malva",
    tagline: "Pintura interior y decorativa",
    city: "Valencia",
    phoneDisplay: "600 000 062",
    rating: 4.9,
    reviews: 112,
    years: 17,
    areas: ["Valencia", "Alboraya", "Paterna", "Burjassot", "Mislata", "Torrent"],
    category: "Pintor",
    hours: "Lun–Vie 8:00–19:00 · Sáb 9:00–14:00",
    reviewSamples: [
      { name: "Cristina P.", text: "Nos ayudaron a elegir los colores con muestras en la pared y el estuco del recibidor ha quedado como de revista.", when: "hace 3 semanas" },
      { name: "Héctor L.", text: "Alisaron todas las paredes del piso antes de pintar. Se nota el oficio en las esquinas y los techos.", when: "hace 2 meses" },
      { name: "Teresa G.", text: "Pared de acento en el dormitorio con efecto cemento. Precio cerrado por metro y entregaron el día acordado.", when: "hace 5 meses" },
    ],
    brand: { primary: "#8A4A66", onPrimary: "#FFFFFF", secondary: "#E8C8CF", ink: "#2A2125", paper: "#F2ECE9" },
  },
  en: {
    name: "Rosewash Painting",
    tagline: "Interior & decorative painting",
    city: "Savannah",
    phoneDisplay: "(912) 555-0163",
    rating: 5.0,
    reviews: 23,
    years: 6,
    areas: ["Savannah", "Pooler", "Richmond Hill", "Tybee Island", "Wilmington Island", "Isle of Hope"],
    category: "Painter",
    hours: "Mon–Fri 8am–5pm · Sat 9am–noon",
    reviewSamples: [
      { name: "Caroline W.", text: "They painted big sample boards so we could see the colors in morning and evening light. The limewash in our foyer is the first thing guests mention.", when: "3 weeks ago" },
      { name: "Marcus T.", text: "Our 1890s house in the Victorian District had cracked plaster everywhere. They patched and skim-coated before painting, and the crown molding has never looked so crisp.", when: "2 months ago" },
      { name: "Ashley B.", text: "Haint blue porch ceiling and a plaster accent wall in the bedroom. Priced per square foot up front and finished on the day they promised.", when: "5 months ago" },
    ],
    brand: { primary: "#9C4D5C", onPrimary: "#FFFFFF", secondary: "#DCC9D9", ink: "#28211F", paper: "#F3EDEB" },
  },
  pt: {
    name: "Ateliê Buganvília",
    tagline: "Pintura de interiores e decorativa",
    city: "Salvador",
    phoneDisplay: "(71) 90000-0067",
    rating: 4.8,
    reviews: 58,
    years: 10,
    areas: ["Salvador", "Lauro de Freitas", "Camaçari", "Simões Filho", "Candeias", "Vera Cruz"],
    category: "Pintor",
    hours: "Seg–Sex 8h–18h · Sáb 8h–12h",
    reviewSamples: [
      { name: "Beatriz M.", text: "A consultoria de cor fez toda a diferença. O cimento queimado da sala ficou lindo e sem uma emenda.", when: "há 3 semanas" },
      { name: "Gustavo O.", text: "Fizeram massa corrida no apartamento inteiro antes de pintar. Acabamento impecável nos cantos e no teto.", when: "há 2 meses" },
      { name: "Isabela N.", text: "Parede de destaque com cal no quarto. Preço por m² fechado antes e entregue no dia combinado no Rio Vermelho.", when: "há 5 meses" },
    ],
    brand: { primary: "#9B4F7A", onPrimary: "#FFFFFF", secondary: "#F0C6D8", ink: "#2B1F27", paper: "#F6EEF0" },
  },
};

const es = business.es;
const en = business.en;
const pt = business.pt;
const rating = { es: "4,9", en: "5.0", pt: "4,8" } satisfies Record<DemoLang, string>;

type Item = { title: string; body: string };

/** Every visible string on the "Acabado de revista" home page. */
export type HomeCopy = {
  navLabel: string;
  /** Section ids, in the page's own language. */
  ids: { top: string; work: string; color: string; services: string; process: string; reviews: string; areas: string; contact: string };
  nav: { label: string; href: string }[];
  headerCall: string;
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    body: string;
    call: string;
    whatsapp: string;
    ratingValue: string;
    ratingLine: string;
    imageAlt: string;
    captionLeft: string;
    captionRight: string;
  };
  index: string[];
  beforeAfter: {
    title: string;
    body: string;
    before: { alt: string; label: string; text: string };
    after: { alt: string; label: string; text: string };
    note: string;
  };
  color: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    chips: { name: string; use: string; hex: string }[];
    note: string;
  };
  services: { title: string; list: (Item & { price: string; unit?: string })[]; note: string; pagesTitle: string };
  portfolio: { title: string; note: string; photos: { image: string; alt: string }[]; captions: { place: string; detail: string }[] };
  process: { title: string; steps: Item[] };
  care: { imageAlt: string; title: string; items: Item[] };
  zones: { title: string; body: string; list: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    body: string;
    callLabel: string;
    whatsappLabel: string;
    whatsappAction: string;
    hours: string;
    form: { intro: string; name: string; phone: string; type: string; types: string[]; message: string; placeholder: string; submit: string; note: string };
  };
  footer: { tagline: string; legalLabel: string };
  mobileBar: { call: string; whatsapp: string };
};

const chipHex = ["#EDE6DA", "#D8C3A5", "#A3AE91", "#A9B8C2", "#C2919B", "#8C877E"];

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    navLabel: "Principal",
    ids: { top: "inicio", work: "trabajos", color: "color", services: "servicios", process: "proceso", reviews: "opiniones", areas: "zonas", contact: "contacto" },
    nav: [
      { label: "Trabajos", href: "#trabajos" },
      { label: "Asesoría de color", href: "#color" },
      { label: "Servicios", href: "#servicios" },
      { label: "Cómo trabajamos", href: "#proceso" },
      { label: "Contacto", href: "#contacto" },
    ],
    headerCall: "Llamar",
    hero: {
      eyebrow: "Pintura interior y decorativa",
      titleBefore: "Pintores en Valencia con acabado ",
      titleEm: "de revista",
      titleAfter: ".",
      body: `Paredes lisas sin gotelé, cortes rectos en techos y rodapiés, y colores elegidos contigo. ${es.years} años pintando pisos, comunidades y locales en Valencia.`,
      call: `Llamar al ${es.phoneDisplay}`,
      whatsapp: "Fotos por WhatsApp",
      ratingValue: rating.es,
      ratingLine: `★ ${rating.es} · ${es.reviews} reseñas en Google`,
      imageAlt: "Salón recién pintado en tono lino mate con luz natural",
      captionLeft: "Salón en blanco lino, mate",
      captionRight: "El Pla del Real",
    },
    index: ["Pisos y casas", "Quitar gotelé", "Acabados decorativos", "Comunidades", "Fachadas", "Locales"],
    beforeAfter: {
      title: "Del gotelé a una pared lisa que no marca sombras ni con la luz de la tarde.",
      body: "El acabado se juega en la preparación: rascar, tender pasta, lijar con aspiración y dar imprimación antes de las dos manos de color. Por eso la pared queda plana incluso con luz rasante.",
      before: { alt: "Pared con gotelé mientras se tiende la pasta de alisado", label: "Antes", text: "gotelé grueso de los 80" },
      after: { alt: "Pared alisada y pintada en tono claro", label: "Después", text: "alisado y mate lavable" },
      note: "Piso de 85 m² en Benimaclet · 5 días · Fotos de muestra",
    },
    color: {
      eyebrow: "Asesoría de color incluida",
      title: "Elegir el color es la mitad del trabajo.",
      body: "Venimos con la carta de colores, miramos cómo entra la luz en cada habitación y te pintamos una muestra de 50 × 50 cm en la pared. Así eliges con el color de verdad, no con una foto en el móvil.",
      cta: "Pedir visita con muestras",
      chips: [
        { name: "Blanco lino", use: "Salones con poca luz", hex: chipHex[0] },
        { name: "Arena", use: "Pasillos y recibidores", hex: chipHex[1] },
        { name: "Verde salvia", use: "Dormitorios tranquilos", hex: chipHex[2] },
        { name: "Azul niebla", use: "Baños y despachos", hex: chipHex[3] },
        { name: "Rosa malva", use: "Una pared de acento", hex: chipHex[4] },
        { name: "Gris piedra", use: "Locales y oficinas", hex: chipHex[5] },
      ],
      note: "Carta de colores de muestra. Trabajamos con cualquier referencia de fabricante.",
    },
    services: {
      title: "Qué hacemos, y desde cuánto.",
      list: [
        { title: "Pintura de pisos y casas", body: "Paredes y techos en plástica lavable. Con la casa vacía o amueblada.", price: "desde 160 €", unit: "por habitación" },
        { title: "Quitar gotelé y alisar", body: "Rascado o tendido, lijado con aspiración e imprimación.", price: "desde 14 €", unit: "por m²" },
        { title: "Acabados decorativos", body: "Estuco, efecto cemento, paredes de acento y papel pintado.", price: "desde 35 €", unit: "por m²" },
        { title: "Comunidades y escaleras", body: "Portales y rellanos por fases, sin cortar el paso a los vecinos.", price: "visita gratis" },
        { title: "Fachadas", body: "Reparación de fisuras y pintura elastomérica para el sol de Valencia.", price: "visita gratis" },
        { title: "Locales y oficinas", body: "De noche o en fin de semana, para que no cierres ni un día.", price: "a medida" },
      ],
      note: "Precios orientativos con 2 manos, protección y limpieza. IVA no incluido.",
      pagesTitle: "Nuestros servicios en detalle",
    },
    portfolio: {
      title: "Obras recientes",
      note: "Fotos de muestra",
      photos: [
        { image: "pin-b-kitchen", alt: "Cocina pintada en blanco con pintura antihumedad" },
        { image: "pin-b-color-wall", alt: "Pared de acento pintada en amarillo ocre" },
        { image: "pin-b-roller", alt: "Pared pintada con rodillo en dormitorio" },
        { image: "pin-b-ladder", alt: "Pintor en escalera con techos altos de finca antigua" },
      ],
      captions: [
        { place: "Cocina, Mislata", detail: "antihumedad satinado" },
        { place: "Dormitorio, Campanar", detail: "pared de acento ocre" },
        { place: "Finca, Ciutat Vella", detail: "techos de 3,6 m" },
      ],
    },
    process: {
      title: "Cómo trabajamos",
      steps: [
        { title: "Fotos o visita", body: "Por WhatsApp, o vamos a medir sin coste." },
        { title: "Presupuesto cerrado", body: "Por estancias, con pintura y colores detallados." },
        { title: "Color en tu pared", body: "Muestras reales antes de empezar." },
        { title: "Obra en fecha", body: "Inicio y entrega por escrito, y todo bien tapado." },
        { title: "Repaso y limpieza", body: "Revisamos contigo con luz y dejamos la casa limpia." },
      ],
    },
    care: {
      imageAlt: "Pareja eligiendo y probando color en su salón",
      title: "Cuidamos tu casa mientras la pintamos.",
      items: [
        { title: "Todo cubierto", body: "Muebles con plástico, suelos con cartón y cinta en enchufes y marcos." },
        { title: "Fecha de entrega en el presupuesto", body: "Te decimos qué día empezamos y qué día terminamos." },
        { title: "Limpieza al terminar", body: "Quitamos plásticos, nos llevamos los escombros y aspiramos el polvo del lijado." },
        { title: "2 años de garantía", body: "Si algo falla por nuestro trabajo, volvemos sin coste." },
      ],
    },
    zones: {
      title: "Dónde pintamos",
      body: "Valencia ciudad y área metropolitana. Desplazamiento incluido hasta 25 km.",
      list: ["Ruzafa", "El Pla del Real", "Benimaclet", "Campanar", "Ciutat Vella", "El Cabanyal", "Patraix", "Alboraya", "Paterna", "Mislata", "Burjassot", "Torrent"],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta pintar un piso en Valencia?", a: "Un piso de 70 m² con dos manos de plástica lavable sale desde 950 € más IVA. Si hay que quitar gotelé, se suma el alisado. Con unas fotos te damos el precio cerrado." },
        { q: "¿Puedo seguir viviendo en casa mientras pintáis?", a: "Sí. Trabajamos por estancias, usamos pintura de bajo olor y al final de cada día dejamos la zona recogida." },
        { q: "¿Quitar el gotelé llena la casa de polvo?", a: "Cerramos la estancia con plástico y lijamos con máquinas con aspiración. El polvo que queda lo limpiamos antes de pintar." },
        { q: "¿Hacéis estuco o efecto cemento?", a: "Sí, también paredes de acento y papel pintado. Te enseñamos muestras del acabado antes de decidir." },
        { q: "¿Trabajáis para comunidades de vecinos?", a: "Sí. Pasamos presupuesto al administrador, pintamos por fases y avisamos a los vecinos con carteles en el portal." },
      ],
    },
    contact: {
      title: "Cuéntanos qué quieres pintar.",
      body: "Respondemos en el día. Con fotos por WhatsApp, el precio llega antes.",
      callLabel: "Llamar",
      whatsappLabel: "WhatsApp",
      whatsappAction: "Enviar fotos",
      hours: "Lunes a viernes, 8:00–19:00 · Sábados, 9:00–14:00",
      form: {
        intro: "Hola, Taller Malva: quiero pedir presupuesto.",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        types: ["Pintar piso o casa", "Quitar gotelé", "Acabado decorativo", "Asesoría de color", "Comunidad o escalera", "Fachada o local"],
        message: "Mensaje",
        placeholder: "Estancias, metros aproximados y si tienes ya colores en mente.",
        submit: "Pedir presupuesto",
        note: "Se abre WhatsApp con tu mensaje. Presupuesto sin compromiso.",
      },
    },
    footer: { tagline: `Pintura interior, decorativa y comunidades · ${es.city} · ${es.phoneDisplay}`, legalLabel: "Legal" },
    mobileBar: { call: "Llamar", whatsapp: "WhatsApp" },
  },
  en: {
    navLabel: "Main",
    ids: { top: "top-of-page", work: "our-work", color: "color-consultation", services: "services", process: "how-we-work", reviews: "reviews", areas: "service-area", contact: "contact" },
    nav: [
      { label: "Our work", href: "#our-work" },
      { label: "Color consultation", href: "#color-consultation" },
      { label: "Services", href: "#services" },
      { label: "How we work", href: "#how-we-work" },
      { label: "Contact", href: "#contact" },
    ],
    headerCall: "Call",
    hero: {
      eyebrow: "Interior & decorative painting",
      titleBefore: "Savannah painters with a ",
      titleEm: "magazine-worthy",
      titleAfter: " finish.",
      body: `Smooth walls with no patch marks, razor-sharp lines at crown molding and baseboards, and colors chosen with you. ${en.years} years painting historic homes and new builds from downtown Savannah to the islands.`,
      call: `Call ${en.phoneDisplay}`,
      whatsapp: "Send photos on WhatsApp",
      ratingValue: rating.en,
      ratingLine: `★ ${rating.en} · ${en.reviews} Google reviews`,
      imageAlt: "Living room freshly painted in a matte linen white, in natural light",
      captionLeft: "Living room in linen white, matte",
      captionRight: "Ardsley Park, Savannah",
    },
    index: ["Interior painting", "Plaster and drywall repair", "Decorative finishes", "Cabinet painting", "Porches and exteriors", "Commercial"],
    beforeAfter: {
      title: "From cracked plaster to a wall that looks smooth in any light.",
      body: "A great finish is won in the prep: cutting out cracks, patching, skim-coating, sanding with dust extraction and priming before two coats of color. That’s why the wall stays smooth even when low afternoon sun rakes across it.",
      before: { alt: "Old plaster wall being patched and skim-coated", label: "Before", text: "cracked 1890s plaster" },
      after: { alt: "Wall repaired and painted in a pale tone", label: "After", text: "skim-coated, washable matte" },
      note: "Victorian District home, 1,800 sq ft · 6 days · Sample photos",
    },
    color: {
      eyebrow: "Color consultation included",
      title: "Choosing the color is half the job.",
      body: "We bring the color fans, see how the light hits each room and paint 2 × 2 ft sample boards you can move around the house. You decide with the real color, not a photo on your phone.",
      cta: "Book a visit with samples",
      chips: [
        { name: "Linen white", use: "Rooms with little light", hex: chipHex[0] },
        { name: "Oat", use: "Halls and stairways", hex: chipHex[1] },
        { name: "Sage", use: "Calm bedrooms", hex: chipHex[2] },
        { name: "Haint blue", use: "Porch ceilings", hex: chipHex[3] },
        { name: "Dusty rose", use: "An accent wall", hex: chipHex[4] },
        { name: "Stone gray", use: "Trim and offices", hex: chipHex[5] },
      ],
      note: "Sample color card. We work with any manufacturer’s colors, historic collections included.",
    },
    services: {
      title: "What we do, and what it costs.",
      list: [
        { title: "Interior painting", body: "Walls, ceilings and trim. Empty home or fully furnished.", price: "from $700", unit: "per room" },
        { title: "Plaster and drywall repair", body: "Cracks cut out and patched, walls skim-coated and sanded with dust extraction.", price: "from $2.50", unit: "per sq ft" },
        { title: "Decorative finishes", body: "Limewash, Venetian plaster, accent walls and wallpaper.", price: "from $12", unit: "per sq ft" },
        { title: "Cabinet painting", body: "Kitchen and bath cabinets degreased, primed and sprayed in a durable enamel.", price: "from $3,900", unit: "per kitchen" },
        { title: "Porches and exteriors", body: "Haint blue ceilings, railings and siding, in mildew-resistant paint made for coastal humidity.", price: "free estimate" },
        { title: "Shops and offices", body: "Nights or weekends, so you don’t lose a day of business.", price: "custom quote" },
      ],
      note: "Typical prices with 2 coats, protection and cleanup. Materials included.",
      pagesTitle: "Our services in detail",
    },
    portfolio: {
      title: "Recent projects",
      note: "Sample photos",
      photos: [
        { image: "pin-b-kitchen", alt: "Kitchen painted white with mildew-resistant paint" },
        { image: "pin-b-color-wall", alt: "Accent wall painted ochre yellow" },
        { image: "pin-b-roller", alt: "Bedroom wall being painted with a roller" },
        { image: "pin-b-ladder", alt: "Painter on a ladder under the high ceilings of a historic home" },
      ],
      captions: [
        { place: "Kitchen, Pooler", detail: "mildew-resistant satin" },
        { place: "Bedroom, Starland", detail: "ochre accent wall" },
        { place: "Townhouse, Historic District", detail: "12 ft ceilings and crown molding" },
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { title: "Photos or a visit", body: "On WhatsApp, or we come out and measure for free." },
        { title: "Fixed estimate", body: "Room by room, with paint and colors itemized." },
        { title: "Color on your wall", body: "Real sample boards before we start." },
        { title: "Done on the date", body: "Start and finish dates in writing. Everything covered." },
        { title: "Walkthrough and cleanup", body: "We check it with you in good light and leave the place clean." },
      ],
    },
    care: {
      imageAlt: "Couple choosing and testing a paint color in their living room",
      title: "We take care of your home while we paint it.",
      items: [
        { title: "Everything covered", body: "Furniture wrapped in plastic, floors under drop cloths, and tape on outlets and trim." },
        { title: "Finish date on the estimate", body: "We tell you the day we start and the day we finish." },
        { title: "Cleanup when we’re done", body: "We pull up the plastic, haul away the trash and vacuum up the sanding dust." },
        { title: "2-year warranty", body: "If anything fails because of our work, we come back at no charge." },
      ],
    },
    zones: {
      title: "Where we paint",
      body: "Savannah and the surrounding islands and towns. No travel fee within 25 miles.",
      list: ["Historic District", "Victorian District", "Ardsley Park", "Starland", "Midtown", "Parkside", "Thunderbolt", "Isle of Hope", "Wilmington Island", "Tybee Island", "Pooler", "Richmond Hill"],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "How much does it cost to paint a room in Savannah?", a: "A typical bedroom, walls, ceiling and trim, starts at $700 with materials included. Plaster that needs repair adds to that. Send us a few photos and we’ll give you a fixed price." },
        { q: "Can I stay home while you paint?", a: "Yes. We work room by room, use low-VOC, low-odor paint and tidy up at the end of every day." },
        { q: "Do you paint historic homes?", a: "Most of our work is in the Historic and Victorian Districts: plaster walls, heart pine trim, crown molding and pre-1978 paint, which we handle with lead-safe practices." },
        { q: "Do you do limewash or Venetian plaster?", a: "Yes, plus accent walls and wallpaper. We show you samples of the finish before you decide." },
        { q: "Are you licensed and insured?", a: "Yes, we’re licensed & insured, and we’re happy to send our certificate of insurance before we start." },
      ],
    },
    contact: {
      title: "Tell us what you’d like painted.",
      body: "We reply the same day. Send photos on WhatsApp and your price arrives even sooner.",
      callLabel: "Call",
      whatsappLabel: "WhatsApp",
      whatsappAction: "Send photos",
      hours: "Monday–Friday 8am–5pm · Saturday 9am–noon",
      form: {
        intro: "Hi Rosewash, I’d like a painting estimate.",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        types: ["Room or whole house", "Plaster and drywall repair", "Decorative finish", "Color consultation", "Cabinet painting", "Porch or exterior"],
        message: "Message",
        placeholder: "Rooms, rough square footage and any colors you already have in mind.",
        submit: "Request an estimate",
        note: "WhatsApp opens with your message. Free estimate, no obligation.",
      },
    },
    footer: { tagline: `Interior & decorative painting · ${en.city}, GA · ${en.phoneDisplay}`, legalLabel: "Legal" },
    mobileBar: { call: "Call", whatsapp: "WhatsApp" },
  },
  pt: {
    navLabel: "Principal",
    ids: { top: "inicio", work: "trabalhos", color: "cor", services: "servicos", process: "como-trabalhamos", reviews: "avaliacoes", areas: "bairros", contact: "contato" },
    nav: [
      { label: "Trabalhos", href: "#trabalhos" },
      { label: "Consultoria de cor", href: "#cor" },
      { label: "Serviços", href: "#servicos" },
      { label: "Como trabalhamos", href: "#como-trabalhamos" },
      { label: "Contato", href: "#contato" },
    ],
    headerCall: "Ligar",
    hero: {
      eyebrow: "Pintura de interiores e decorativa",
      titleBefore: "Pintores em Salvador com acabamento ",
      titleEm: "de revista",
      titleAfter: ".",
      body: `Paredes lisas e sem manchas de mofo, recortes retos no teto e no rodapé, e cores escolhidas com você. ${pt.years} anos pintando apartamentos, casas antigas e lojas em Salvador.`,
      call: `Ligar para ${pt.phoneDisplay}`,
      whatsapp: "Fotos pelo WhatsApp",
      ratingValue: rating.pt,
      ratingLine: `★ ${rating.pt} · ${pt.reviews} avaliações no Google`,
      imageAlt: "Sala recém-pintada em tom linho fosco, com luz natural",
      captionLeft: "Sala em branco linho, fosco",
      captionRight: "Graça, Salvador",
    },
    index: ["Apartamentos e casas", "Massa corrida e textura", "Acabamentos decorativos", "Consultoria de cor", "Fachadas", "Lojas"],
    beforeAfter: {
      title: "Da parede manchada à parede lisinha, sem marca nem com a luz batendo de lado.",
      body: "O acabamento se decide no preparo: tratar o mofo, raspar, aplicar massa corrida, lixar com aspirador e passar fundo antes das duas demãos de cor. Por isso a parede fica plana até com luz rasante.",
      before: { alt: "Parede antiga recebendo massa corrida", label: "Antes", text: "reboco manchado pela umidade" },
      after: { alt: "Parede lisa pintada em tom claro", label: "Depois", text: "massa corrida e fosco lavável" },
      note: "Apartamento de 90 m² no Rio Vermelho · 6 dias · Fotos de exemplo",
    },
    color: {
      eyebrow: "Consultoria de cor inclusa",
      title: "Escolher a cor é metade do trabalho.",
      body: "Levamos o catálogo, vemos como a luz entra em cada cômodo e pintamos uma amostra de 50 × 50 cm na sua parede. Você decide vendo a cor de verdade, não uma foto no celular.",
      cta: "Agendar visita com amostras",
      chips: [
        { name: "Branco linho", use: "Salas com pouca luz", hex: chipHex[0] },
        { name: "Areia", use: "Corredores e halls", hex: chipHex[1] },
        { name: "Verde sálvia", use: "Quartos tranquilos", hex: chipHex[2] },
        { name: "Azul névoa", use: "Banheiros e escritórios", hex: chipHex[3] },
        { name: "Rosa buganvília", use: "Uma parede de destaque", hex: chipHex[4] },
        { name: "Cinza pedra", use: "Lojas e consultórios", hex: chipHex[5] },
      ],
      note: "Catálogo de cores de exemplo. Trabalhamos com o código de qualquer fabricante.",
    },
    services: {
      title: "O que fazemos, e a partir de quanto.",
      list: [
        { title: "Apartamentos e casas", body: "Paredes e tetos em acrílica lavável. Com a casa vazia ou mobiliada.", price: "a partir de R$ 720", unit: "por cômodo" },
        { title: "Massa corrida e textura", body: "Raspagem, massa corrida, lixamento com aspirador e fundo selador.", price: "a partir de R$ 36", unit: "por m²" },
        { title: "Acabamentos decorativos", body: "Cimento queimado, cal, parede de destaque e papel de parede.", price: "a partir de R$ 140", unit: "por m²" },
        { title: "Consultoria de cor", body: "Amostras grandes na parede e paleta pensada para cada cômodo.", price: "inclusa na obra" },
        { title: "Fachadas", body: "Tratamento de fissuras e tinta elastomérica contra sol e maresia.", price: "visita grátis" },
        { title: "Lojas e escritórios", body: "À noite ou no fim de semana, para você não fechar nenhum dia.", price: "sob medida" },
      ],
      note: "Preços de referência com 2 demãos, proteção e limpeza. Material incluso. Pix ou parcelamento no cartão.",
      pagesTitle: "Nossos serviços em detalhe",
    },
    portfolio: {
      title: "Obras recentes",
      note: "Fotos de exemplo",
      photos: [
        { image: "pin-b-kitchen", alt: "Cozinha pintada de branco com tinta antimofo" },
        { image: "pin-b-color-wall", alt: "Parede de destaque pintada em amarelo ocre" },
        { image: "pin-b-roller", alt: "Parede de quarto sendo pintada com rolo" },
        { image: "pin-b-ladder", alt: "Pintor na escada sob o pé-direito alto de um casarão" },
      ],
      captions: [
        { place: "Cozinha, Pituba", detail: "antimofo acetinado" },
        { place: "Quarto, Barra", detail: "parede de destaque ocre" },
        { place: "Casarão, Santo Antônio", detail: "pé-direito de 4 m" },
      ],
    },
    process: {
      title: "Como trabalhamos",
      steps: [
        { title: "Fotos ou visita", body: "Pelo WhatsApp, ou vamos medir sem custo." },
        { title: "Orçamento fechado", body: "Por cômodo, com tinta e cores detalhadas." },
        { title: "Cor na sua parede", body: "Amostras reais antes de começar." },
        { title: "Obra no prazo", body: "Início e entrega por escrito. Tudo coberto." },
        { title: "Revisão e limpeza", body: "Conferimos com você na luz certa e deixamos a casa limpa." },
      ],
    },
    care: {
      imageAlt: "Casal escolhendo e testando uma cor na sala",
      title: "Cuidamos da sua casa enquanto pintamos.",
      items: [
        { title: "Tudo coberto", body: "Móveis com lona, piso com papelão e fita crepe em tomadas e batentes." },
        { title: "Data de entrega no orçamento", body: "Dizemos o dia em que começamos e o dia em que terminamos." },
        { title: "Limpeza no final", body: "Recolhemos as lonas, levamos o entulho e aspiramos o pó da lixa." },
        { title: "Garantia de 2 anos", body: "Se algo falhar por causa do nosso serviço, voltamos sem custo." },
      ],
    },
    zones: {
      title: "Onde pintamos",
      body: "Salvador e região metropolitana. Deslocamento incluso até 25 km.",
      list: ["Barra", "Graça", "Rio Vermelho", "Pituba", "Itaigara", "Ondina", "Santo Antônio", "Caminho das Árvores", "Stella Maris", "Lauro de Freitas", "Camaçari", "Simões Filho"],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "Quanto custa pintar um apartamento em Salvador?", a: "Um apartamento de 70 m² com duas demãos de acrílica lavável sai a partir de R$ 4.300, material incluso. Se precisar de massa corrida, soma o emassamento. Com algumas fotos a gente fecha o preço." },
        { q: "Posso continuar morando em casa durante a pintura?", a: "Pode. Trabalhamos por cômodos, usamos tinta com pouco cheiro e no fim de cada dia deixamos tudo arrumado." },
        { q: "E o mofo por causa da umidade?", a: "Primeiro tratamos a causa e a mancha, depois usamos fundo e tinta antimofo. Em Salvador isso faz toda a diferença na durabilidade." },
        { q: "Vocês fazem cimento queimado ou pintura com cal?", a: "Fazemos, e também parede de destaque e papel de parede. Mostramos amostras do acabamento antes de você decidir." },
        { q: "Atendem condomínios?", a: "Sim. Mandamos o orçamento para o síndico, pintamos por etapas e avisamos os moradores com cartazes no hall." },
      ],
    },
    contact: {
      title: "Conte o que você quer pintar.",
      body: "Respondemos no mesmo dia. Com fotos pelo WhatsApp, o preço chega ainda mais rápido.",
      callLabel: "Ligar",
      whatsappLabel: "WhatsApp",
      whatsappAction: "Mandar fotos",
      hours: "Segunda a sexta, das 8h às 18h · Sábado, das 8h às 12h",
      form: {
        intro: "Olá, Ateliê Buganvília: quero pedir um orçamento.",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        types: ["Cômodo ou casa inteira", "Massa corrida e textura", "Acabamento decorativo", "Consultoria de cor", "Fachada", "Loja ou escritório"],
        message: "Mensagem",
        placeholder: "Cômodos, metragem aproximada e se você já tem cores em mente.",
        submit: "Pedir orçamento",
        note: "O WhatsApp abre com a sua mensagem. Orçamento sem compromisso.",
      },
    },
    footer: { tagline: `Pintura de interiores e decorativa · ${pt.city} · ${pt.phoneDisplay}`, legalLabel: "Informações legais" },
    mobileBar: { call: "Ligar", whatsapp: "WhatsApp" },
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Taller Malva · Pintores en Valencia con acabado de revista",
    description: "Taller Malva, pintura interior y decorativa en Valencia: paredes lisas sin gotelé, estuco y asesoría de color incluida. Presupuesto cerrado y fecha de entrega por escrito.",
    services: [
      {
        slug: "pintura-interiores",
        title: "Pintura de interiores",
        summary: "Paredes y techos lisos, cortes limpios y el color probado en tu pared antes de empezar.",
        intro: "Pintamos pisos y casas en Valencia con el cuidado de un acabado fino: preparación a fondo, cortes rectos en techos y rodapiés y dos manos de plástica lavable. Antes de empezar, pintamos una muestra en tu pared para que elijas el color con tu luz.",
        includes: [
          "Asesoría de color con muestra de 50 × 50 cm en tu pared",
          "Protección de muebles, suelos, enchufes y marcos",
          "Plastecido de grietas y agujeros y lijado",
          "Imprimación donde haga falta",
          "2 manos de plástica lavable, mate o satinada",
          "Repaso con luz y limpieza final",
        ],
        steps: [
          { title: "Fotos o visita", body: "Por WhatsApp o vamos a medir sin coste." },
          { title: "Color y presupuesto", body: "Muestras en tu pared y precio cerrado por estancias." },
          { title: "Obra en fecha", body: "Inicio y entrega por escrito, trabajando por estancias." },
          { title: "Repaso y limpieza", body: "Revisamos contigo cada pared con luz rasante." },
        ],
        priceFrom: "desde 160 € por habitación",
        image: "pin-b-hero-living",
        faq: [
          { q: "¿Cuánto cuesta pintar un piso completo?", a: "Un piso de 70 m² con dos manos sale desde 950 € más IVA, con protección y limpieza incluidas." },
          { q: "¿La asesoría de color tiene coste?", a: "No, va incluida en cualquier trabajo de pintura interior." },
          { q: "¿Qué pintura usáis?", a: "Plástica lavable de primera marca y bajo olor; antimoho en cocinas y baños. La marca y la referencia van en el presupuesto." },
        ],
      },
      {
        slug: "acabados-decorativos",
        title: "Acabados decorativos y estuco",
        summary: "Estuco, efecto cemento, paredes de acento y papel pintado, con muestras del acabado antes de decidir.",
        intro: "Para una pared que se note: estuco veneciano o de cal, efecto cemento, microcemento en paredes, paredes de acento y papel pintado. Te enseñamos muestras reales del acabado y preparamos la pared para que quede perfecta.",
        includes: [
          "Muestras del acabado en tablero o en tu pared",
          "Preparación y alisado de la superficie",
          "Estuco, efecto cemento o pintura de acento",
          "Colocación de papel pintado",
          "Sellado o protección final según el acabado",
        ],
        steps: [
          { title: "Idea y muestras", body: "Vemos fotos de referencia y te traemos muestras del acabado." },
          { title: "Presupuesto a medida", body: "Precio cerrado según metros y técnica." },
          { title: "Aplicación", body: "Preparamos la pared y aplicamos el acabado por capas." },
          { title: "Entrega", body: "Sellado, repaso y limpieza." },
        ],
        priceFrom: "desde 35 €/m²",
        image: "pin-b-color-wall",
        faq: [
          { q: "¿El estuco aguanta en cocinas y baños?", a: "Sí, con el sellado adecuado. Te recomendamos el acabado según la humedad de cada estancia." },
          { q: "¿Se puede aplicar sobre gotelé?", a: "Primero alisamos la pared. Un acabado decorativo necesita una base totalmente lisa." },
          { q: "¿Cuánto tarda una pared de acento?", a: "Una pared de acento suele estar lista en uno o dos días, según la técnica y el secado." },
        ],
      },
    ],
  },
  en: {
    title: "Rosewash Painting · Savannah painters with a magazine-worthy finish",
    description: "Rosewash Painting, Savannah: interior and decorative painting, plaster repair, limewash and a free color consultation. Fixed estimate and finish date in writing. Licensed & insured.",
    services: [
      {
        slug: "interior-painting",
        title: "Interior painting",
        summary: "Smooth walls and ceilings, crisp lines and your color tested on the wall before we start.",
        intro: "We paint homes across Savannah with a fine finish in mind: thorough prep, crisp lines at crown molding and baseboards, and two coats of washable paint. Before we start, we put sample boards on your walls so you can pick the color in your own light.",
        includes: [
          "Color consultation with large sample boards on your walls",
          "Furniture, floors, outlets and trim protected",
          "Drywall and plaster repair: cracks patched and sanded",
          "Primer where needed, mildew-resistant paint in baths",
          "2 coats of washable paint, matte or eggshell",
          "Walkthrough in good light and a final cleanup",
        ],
        steps: [
          { title: "Photos or a visit", body: "On WhatsApp, or we come out and measure for free." },
          { title: "Color and estimate", body: "Samples on your wall and a fixed price room by room." },
          { title: "Done on the date", body: "Start and finish dates in writing, working room by room." },
          { title: "Walkthrough and cleanup", body: "We check every wall with you in raking light." },
        ],
        priceFrom: "from $700 per room",
        image: "pin-b-hero-living",
        faq: [
          { q: "What does a whole house cost?", a: "The interior of a 3-bedroom, 1,800 sq ft home usually starts around $6,500, with protection, materials and cleanup included." },
          { q: "Is there a charge for the color consultation?", a: "No, it’s included with any interior painting job." },
          { q: "What paint do you use?", a: "Premium low-VOC washable paint; mildew-resistant in kitchens and baths; breathable mineral paint or limewash on old plaster where it suits. The brand and colors go on the estimate." },
        ],
      },
      {
        slug: "decorative-finishes",
        title: "Limewash and decorative finishes",
        summary: "Limewash, Venetian plaster, accent walls and wallpaper, with samples of the finish before you decide.",
        intro: "For a wall people notice: limewash, Venetian plaster, accent walls and wallpaper hung with the pattern matched. We show you real samples of the finish and prep the wall so the result is flawless.",
        includes: [
          "Finish samples on a board or on your wall",
          "Surface prep and a skim coat where needed",
          "Limewash, Venetian plaster or accent-wall paint",
          "Wallpaper installation, pattern matched",
          "Final sealer or wax to suit the finish",
        ],
        steps: [
          { title: "Ideas and samples", body: "We look at your inspiration photos and bring samples of the finish." },
          { title: "Custom estimate", body: "A fixed price based on square footage and technique." },
          { title: "Application", body: "We prep the wall and build the finish up in layers." },
          { title: "Handoff", body: "Sealing, walkthrough and cleanup." },
        ],
        priceFrom: "from $12 per sq ft",
        image: "pin-b-color-wall",
        faq: [
          { q: "Does Venetian plaster hold up in kitchens and baths?", a: "Yes, with the right sealer or wax. We’ll recommend a finish based on how humid each room gets." },
          { q: "Can it go over old, uneven walls?", a: "We repair and skim-coat the wall first. A decorative finish needs a sound, level base." },
          { q: "How long does an accent wall take?", a: "An accent wall is usually done in one or two days, depending on the technique and drying time." },
        ],
      },
    ],
  },
  pt: {
    title: "Ateliê Buganvília · Pintores em Salvador com acabamento de revista",
    description: "Ateliê Buganvília, Salvador: pintura de interiores e decorativa, massa corrida, cimento queimado e consultoria de cor inclusa. Orçamento fechado e data de entrega por escrito.",
    services: [
      {
        slug: "pintura-de-interiores",
        title: "Pintura de interiores",
        summary: "Paredes e tetos lisos, recortes retos e a sua cor testada na parede antes de começar.",
        intro: "Pintamos apartamentos e casas em Salvador pensando no acabamento: preparo caprichado, recortes retos no teto e no rodapé e duas demãos de acrílica lavável. Antes de começar, pintamos amostras na sua parede para você escolher a cor com a luz da sua casa.",
        includes: [
          "Consultoria de cor com amostras grandes na parede",
          "Móveis, piso, tomadas e batentes protegidos",
          "Tratamento de mofo e correção de fissuras",
          "Massa corrida onde precisar e fundo selador",
          "2 demãos de acrílica lavável, fosca ou acetinada",
          "Revisão com boa luz e limpeza final",
        ],
        steps: [
          { title: "Fotos ou visita", body: "Pelo WhatsApp, ou vamos medir sem custo." },
          { title: "Cor e orçamento", body: "Amostras na sua parede e preço fechado por cômodo." },
          { title: "Obra no prazo", body: "Início e entrega por escrito, trabalhando cômodo por cômodo." },
          { title: "Revisão e limpeza", body: "Conferimos cada parede com você na luz rasante." },
        ],
        priceFrom: "a partir de R$ 720 por cômodo",
        image: "pin-b-hero-living",
        faq: [
          { q: "Quanto custa um apartamento inteiro?", a: "Um apartamento de 70 m² costuma sair a partir de R$ 4.300, com proteção, material e limpeza inclusos." },
          { q: "A consultoria de cor é cobrada à parte?", a: "Não, ela já está inclusa em qualquer serviço de pintura de interiores." },
          { q: "Que tinta vocês usam?", a: "Acrílica lavável de primeira linha com pouco cheiro; antimofo em cozinha e banheiro. A marca e as cores vão no orçamento." },
        ],
      },
      {
        slug: "acabamentos-decorativos",
        title: "Acabamentos decorativos e cimento queimado",
        summary: "Cimento queimado, pintura com cal, parede de destaque e papel de parede, com amostra do acabamento antes.",
        intro: "Para uma parede que chama atenção: cimento queimado, pintura com cal, marmorato, parede de destaque e papel de parede com a estampa alinhada. Mostramos amostras reais do acabamento e preparamos a parede para o resultado ficar perfeito.",
        includes: [
          "Amostras do acabamento em placa ou na sua parede",
          "Preparo da base e massa corrida onde precisar",
          "Cimento queimado, cal ou tinta de efeito",
          "Aplicação de papel de parede com a estampa alinhada",
          "Selador ou cera final conforme o acabamento",
        ],
        steps: [
          { title: "Ideias e amostras", body: "Vemos suas fotos de referência e levamos amostras do acabamento." },
          { title: "Orçamento sob medida", body: "Preço fechado conforme a área e a técnica." },
          { title: "Aplicação", body: "Preparamos a parede e construímos o acabamento em camadas." },
          { title: "Entrega", body: "Selagem, revisão e limpeza." },
        ],
        priceFrom: "a partir de R$ 140/m²",
        image: "pin-b-color-wall",
        faq: [
          { q: "Cimento queimado serve para cozinha e banheiro?", a: "Serve, com o selador certo. Indicamos o acabamento conforme a umidade de cada ambiente." },
          { q: "Dá para aplicar em parede antiga e torta?", a: "Antes a gente corrige e emassa a parede. Um acabamento decorativo precisa de uma base firme e plana." },
          { q: "Quanto tempo leva uma parede de destaque?", a: "Uma parede de destaque costuma ficar pronta em um ou dois dias, conforme a técnica e a secagem." },
        ],
      },
    ],
  },
};
