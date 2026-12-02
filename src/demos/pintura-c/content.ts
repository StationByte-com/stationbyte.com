import type { DemoBusiness, DemoCopy, DemoLang } from "../types";

/**
 * Three fictional businesses for the "Casa protegida" design: a Valencia painter run by Andrés (es), a Minneapolis
 * painter run by Erik (en) and a Belém painter run by Raimundo (pt). Names checked to be unused; phone numbers are fictional and never dialled.
 */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Manta y Brocha",
    tagline: "Pintamos con tu casa protegida",
    city: "Valencia",
    phoneDisplay: "600 000 076",
    rating: 4.7,
    reviews: 89,
    years: 21,
    owner: "Andrés",
    areas: ["Valencia", "Mislata", "Paterna", "Burjassot", "Alboraya", "Torrent"],
    category: "Pintor",
    hours: "Lun–Vie 8:00–19:00 · Sáb 9:00–14:00",
    reviewSamples: [
      { name: "Rosa T.", text: "Andrés cubrió todos los muebles y el suelo antes de empezar. Al terminar no había ni una mota de polvo en casa.", when: "hace 2 semanas" },
      { name: "Luis C.", text: "Pintaron la escalera de nuestra comunidad sin cortar el paso a los vecinos. Cumplieron la fecha y la garantía va por escrito.", when: "hace 2 meses" },
      { name: "Amparo B.", text: "Pintamos el piso con los muebles dentro y lo dejaron todo como estaba. Andrés fue puntual todos los días.", when: "hace 4 meses" },
    ],
    brand: { primary: "#4B1D4F", onPrimary: "#FFFFFF", secondary: "#A8366A", ink: "#2A1530", paper: "#F5EFF4" },
  },
  en: {
    name: "Tidy Ladder Painting",
    tagline: "House painting, covered and on time",
    city: "Minneapolis",
    phoneDisplay: "(612) 555-0186",
    rating: 4.8,
    reviews: 146,
    years: 14,
    owner: "Erik",
    areas: ["Minneapolis", "St. Paul", "Edina", "St. Louis Park", "Richfield", "Golden Valley"],
    category: "Painter",
    hours: "Mon–Fri 7:30am–5pm · Sat 8am–noon",
    reviewSamples: [
      { name: "Jennifer K.", text: "Erik covered every piece of furniture and the hardwood floors before he started. When they left, there wasn’t a speck of dust anywhere.", when: "2 weeks ago" },
      { name: "Tom H.", text: "They repainted the hallways and stairwell in our condo building while everyone was still coming and going. Done on the date in the contract.", when: "2 months ago" },
      { name: "Rachel N.", text: "Three rooms painted with all our furniture still in them. Erik showed up on time every morning and cleaned up every afternoon.", when: "4 months ago" },
    ],
    brand: { primary: "#5E2750", onPrimary: "#FFFFFF", secondary: "#9A5B13", ink: "#2B1828", paper: "#F6F0F2" },
  },
  pt: {
    name: "Casa Coberta Pinturas",
    tagline: "Pintamos com a sua casa protegida",
    city: "Belém",
    phoneDisplay: "(91) 90000-0058",
    rating: 4.9,
    reviews: 131,
    years: 19,
    owner: "Raimundo",
    areas: ["Belém", "Ananindeua", "Marituba", "Benevides", "Icoaraci", "Outeiro"],
    category: "Pintor",
    hours: "Seg–Sex 7h30–17h30 · Sáb 8h–12h",
    reviewSamples: [
      { name: "Adriana S.", text: "O Raimundo cobriu todos os móveis e o piso antes de começar. Quando terminou, não tinha poeira em lugar nenhum.", when: "há 2 semanas" },
      { name: "Marcos V.", text: "Pintaram a escada do nosso condomínio no Umarizal sem atrapalhar os moradores. Entregaram na data e com garantia por escrito.", when: "há 2 meses" },
      { name: "Cláudia R.", text: "Usaram tinta antimofo na cozinha e no banheiro. O Raimundo chegava cedo todo dia e deixava tudo arrumado.", when: "há 4 meses" },
    ],
    brand: { primary: "#3A1F52", onPrimary: "#FFFFFF", secondary: "#2E6B4F", ink: "#24152E", paper: "#F4EFF6" },
  },
};

const es = business.es;
const en = business.en;
const pt = business.pt;
const rating = { es: "4,7", en: "4.8", pt: "4,9" } satisfies Record<DemoLang, string>;

/** A town on the zones diagram: [name, x, y, label x, label y, anchor]. */
export type Town = [string, number, number, number, number, "start" | "end"];

type Item = { title: string; body: string };
type Photo = { image: string; alt: string; caption: string; place?: string };

/** Every visible string on the "Casa protegida" home page. */
export type HomeCopy = {
  navLabel: string;
  /** Section ids, in the page's own language. */
  ids: { top: string; promise: string; prices: string; services: string; reviews: string; work: string; areas: string; contact: string };
  nav: { label: string; href: string }[];
  headerCall: string;
  hero: {
    score: string;
    ratingLine: string;
    title: string;
    body: string;
    call: string;
    whatsapp: string;
    note: string;
    imageAlt: string;
    quote: string;
    owner: string;
  };
  promise: { eyebrow: string; title: string; body: string; items: (Item & { tag: string; strong?: boolean })[] };
  week: { title: string; body: string; days: (Item & { day: string })[] };
  prices: {
    title: string;
    body: string;
    imageAlt: string;
    caption: string;
    colService: string;
    colFrom: string;
    rows: { name: string; detail: string; price: string; plain?: boolean }[];
  };
  servicesNote: string;
  work: { title: string; body: string; before: Photo; after: Photo; gallery: Photo[] };
  zones: { title: string; body: string; list: string[]; mapLabel: string; center: string; radius: string; towns: Town[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    body: string;
    call: string;
    whatsapp: string;
    hours: string;
    form: { intro: string; name: string; phone: string; type: string; types: string[]; message: string; placeholder: string; submit: string; note: string };
  };
  footer: { tagline: string; legalLabel: string };
  mobileBar: { call: string; whatsapp: string };
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    navLabel: "Principal",
    ids: { top: "inicio", promise: "compromiso", prices: "precios", services: "servicios", reviews: "opiniones", work: "trabajos", areas: "zonas", contact: "contacto" },
    nav: [
      { label: "Compromiso", href: "#compromiso" },
      { label: "Precios", href: "#precios" },
      { label: "Trabajos", href: "#trabajos" },
      { label: "Opiniones", href: "#opiniones" },
      { label: "Contacto", href: "#contacto" },
    ],
    headerCall: "Llamar",
    hero: {
      score: rating.es,
      ratingLine: `★ ${rating.es} · ${es.reviews} reseñas en Google`,
      title: "Pintores en Valencia que te dejan la casa limpia y acaban el día que prometen",
      body: "Pisos, gotelé, comunidades y locales. Cubrimos cada mueble, controlamos el polvo y ponemos por escrito el día que empezamos y el día que terminamos.",
      call: `Llamar al ${es.phoneDisplay}`,
      whatsapp: "WhatsApp con fotos",
      note: "Presupuesto gratis y sin compromiso · Respuesta en el día",
      imageAlt: `${es.owner}, de ${es.name}, pintando un techo desde la escalera`,
      quote: "“Pinto cada casa como si fuera a vivir en ella.”",
      owner: `${es.owner}, fundador de ${es.name} · ${es.years} años pintando en Valencia`,
    },
    promise: {
      eyebrow: "Nuestro compromiso",
      title: "Lo que firmamos en cada presupuesto",
      body: "Lo que siempre preocupa al llamar a un pintor, resuelto antes de empezar.",
      items: [
        { title: "Fecha de inicio y de entrega", body: "El día exacto, por escrito. Sin “la semana que viene”.", tag: "Incluido" },
        { title: "Muebles, suelos y enchufes protegidos", body: "Plástico en muebles, cartón en suelos y cinta en marcos, rodapiés y mecanismos.", tag: "Incluido" },
        { title: "Polvo controlado al quitar gotelé", body: "Estancia cerrada con plástico y lijadoras con aspiración.", tag: "Incluido" },
        { title: "Limpieza final", body: "Recogemos, aspiramos y colocamos los muebles en su sitio.", tag: "Incluido" },
        { title: "Asesoría de color y muestra en pared", body: "Traemos la carta y probamos el color con tu luz antes de decidir.", tag: "Incluido" },
        { title: "Garantía de 2 años", body: "Si aparece una fisura o se descascarilla por nuestro trabajo, volvemos gratis.", tag: "Por escrito", strong: true },
      ],
    },
    week: {
      title: "Así queda pintado un piso de 70 m² en 4 días",
      body: "Ejemplo con gotelé y casa amueblada. Antes, te mandamos el presupuesto con estas fechas.",
      days: [
        { day: "LUNES · DÍA 1", title: "Proteger y reparar", body: "Cubrimos muebles y suelos, tapamos grietas y agujeros." },
        { day: "MARTES · DÍA 2", title: "Fuera gotelé", body: "Tendido de pasta y lijado con aspiración, estancia a estancia." },
        { day: "MIÉRCOLES · DÍA 3", title: "Imprimación y 1.ª mano", body: "Techos primero, luego paredes en el color elegido." },
        { day: "JUEVES · DÍA 4", title: "2.ª mano y limpieza", body: "Repasamos contigo, lo recogemos todo y los muebles vuelven a su sitio." },
      ],
    },
    prices: {
      title: "Servicios y precios orientativos",
      body: "Con 2 manos de plástica lavable, protección y limpieza. IVA no incluido. Mándanos fotos y te cerramos el precio.",
      imageAlt: "Pared pintada con rodillo, acabado uniforme",
      caption: "Precios de muestra, para personalizar",
      colService: "Servicio",
      colFrom: "Desde",
      rows: [
        { name: "Dormitorio", detail: "12–15 m², paredes y techo", price: "160 €" },
        { name: "Salón-comedor", detail: "20–25 m²", price: "260 €" },
        { name: "Piso completo", detail: "70 m², amueblado", price: "950 €" },
        { name: "Quitar gotelé y alisar", detail: "Rascado o tendido y lijado", price: "14 €/m²" },
        { name: "Acabados decorativos", detail: "Estuco, efecto cemento, papel pintado", price: "A medida", plain: true },
        { name: "Comunidades y fachadas", detail: "Escaleras, portales, patios", price: "Visita gratis", plain: true },
        { name: "Locales y oficinas", detail: "De noche o en fin de semana", price: "A medida", plain: true },
      ],
    },
    servicesNote: "Lo que más nos piden, explicado paso a paso.",
    work: {
      title: "Trabajos terminados",
      body: "Fotos de muestra. Cada obra con su barrio y lo que hicimos.",
      before: { image: "pin-c-plaster", alt: "Alisado de pared con gotelé en curso", caption: "Antes · gotelé", place: "Patraix" },
      after: { image: "pin-c-hero-living", alt: "Salón terminado con paredes lisas en blanco roto", caption: "Después · liso y blanco roto", place: "Patraix" },
      gallery: [
        { image: "pin-c-scaffold", alt: "Pared lisa con acabado mate uniforme", caption: "Alisado · Benimaclet" },
        { image: "pin-c-color-wall", alt: "Pared pintada en amarillo cálido", caption: "Color de acento · Ruzafa" },
        { image: "pin-c-couple", alt: "Pareja en su casa recién pintada", caption: "Piso familiar · Torrent" },
        { image: "pin-c-kitchen", alt: "Cocina blanca con pintura antihumedad", caption: "Cocina antimoho · Mislata" },
      ],
    },
    zones: {
      title: "Pintamos en Valencia y alrededores",
      body: "Sin coste de desplazamiento hasta 25 km. Si tu pueblo no aparece, pregúntanos.",
      list: ["Valencia ciudad", "Mislata", "Paterna", "Burjassot", "Alboraya", "Torrent", "Manises", "Xirivella", "Catarroja", "Alfafar"],
      mapLabel: "Esquema de zonas: Valencia en el centro y municipios a menos de 25 km",
      center: "Valencia",
      radius: "25 km",
      towns: [
        ["Burjassot", 150, 95, 140, 85, "end"],
        ["Paterna", 120, 120, 110, 124, "end"],
        ["Mislata", 140, 160, 130, 164, "end"],
        ["Torrent", 110, 200, 100, 204, "end"],
        ["Alboraya", 245, 95, 255, 92, "start"],
        ["Catarroja", 220, 220, 230, 230, "start"],
        ["Manises", 95, 150, 58, 146, "end"],
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Y si no terminan en la fecha?", a: "La fecha de entrega va en el presupuesto firmado. Solo la movemos si tú cambias el trabajo o aparece un problema oculto, como humedades, y siempre te lo decimos antes." },
        { q: "¿Tengo que sacar los muebles?", a: "No. Los movemos al centro de la habitación y los cubrimos. Solo te pedimos guardar objetos pequeños, cuadros y cosas frágiles." },
        { q: "¿Cuánto cuesta quitar el gotelé?", a: "Desde 14 € por m² de pared, según el grosor del gotelé y el estado de la pared. Con fotos de cerca te lo afinamos." },
        { q: "¿Puedo pedir presupuesto por WhatsApp?", a: "Sí, es lo más rápido. Manda una foto de cada estancia, los metros aproximados y el color que tienes en mente." },
        { q: "¿La pintura huele mucho?", a: "Usamos plástica al agua de bajo olor. Ventilas unas horas y esa misma noche puedes dormir en la habitación." },
      ],
    },
    contact: {
      title: `Pide presupuesto a ${es.owner}`,
      body: "Te responde él mismo, normalmente el mismo día.",
      call: `Llamar · ${es.phoneDisplay}`,
      whatsapp: "WhatsApp con fotos",
      hours: "Lunes a viernes, 8:00–19:00 · Sábados, 9:00–14:00",
      form: {
        intro: `Hola ${es.owner}, quiero pedir presupuesto.`,
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        types: ["Pintar piso o casa", "Quitar gotelé", "Acabado decorativo", "Comunidad de vecinos", "Fachada", "Local u oficina"],
        message: "Mensaje",
        placeholder: "Qué estancias, metros aproximados y para cuándo lo necesitas.",
        submit: "Enviar por WhatsApp",
        note: "Se abre WhatsApp con tu mensaje. Presupuesto sin compromiso.",
      },
    },
    footer: { tagline: `Pintores en ${es.city} desde hace ${es.years} años · ${es.phoneDisplay}`, legalLabel: "Legal" },
    mobileBar: { call: "Llamar", whatsapp: "WhatsApp" },
  },
  en: {
    navLabel: "Main",
    ids: { top: "top-of-page", promise: "our-promise", prices: "pricing", services: "services", reviews: "reviews", work: "our-work", areas: "service-area", contact: "contact" },
    nav: [
      { label: "Our promise", href: "#our-promise" },
      { label: "Pricing", href: "#pricing" },
      { label: "Our work", href: "#our-work" },
      { label: "Reviews", href: "#reviews" },
      { label: "Contact", href: "#contact" },
    ],
    headerCall: "Call",
    hero: {
      score: rating.en,
      ratingLine: `★ ${rating.en} · ${en.reviews} Google reviews`,
      title: "Minneapolis painters who leave your home spotless and finish on the day they promised",
      body: "Houses, condos, old plaster and wallpaper, rentals and storefronts. We cover every piece of furniture, keep the dust under control and put our start and finish dates in writing.",
      call: `Call ${en.phoneDisplay}`,
      whatsapp: "Send photos on WhatsApp",
      note: "Free estimates, no obligation · Same-day reply",
      imageAlt: `${en.owner} from ${en.name} painting a ceiling from a ladder`,
      quote: "“I paint every house like I’m the one moving in.”",
      owner: `${en.owner}, owner of ${en.name} · ${en.years} years painting in Minneapolis`,
    },
    promise: {
      eyebrow: "Our promise",
      title: "What we put in writing on every estimate",
      body: "The usual worries about hiring a painter, settled before we start.",
      items: [
        { title: "Start and finish dates", body: "The exact day, in writing. No “sometime next week.”", tag: "Included" },
        { title: "Furniture, floors and outlets protected", body: "Plastic over furniture, drop cloths on the floors and tape on trim, baseboards and switch plates.", tag: "Included" },
        { title: "Dust under control", body: "Rooms sealed off with plastic and sanders hooked up to HEPA vacuums.", tag: "Included" },
        { title: "Final cleanup", body: "We pack up, vacuum and put the furniture back where it was.", tag: "Included" },
        { title: "Color help and a sample on your wall", body: "We bring color fans and test the shade in your own light before you decide.", tag: "Included" },
        { title: "2-year warranty", body: "If paint peels or cracks because of our work, we come back and fix it free.", tag: "In writing", strong: true },
      ],
    },
    week: {
      title: "How a living room, entry, stairs and upstairs hall get painted in 4 days",
      body: "Example with old wallpaper in the entry and a furnished house. You get the estimate with these dates up front.",
      days: [
        { day: "MONDAY · DAY 1", title: "Protect and strip", body: "We cover everything, steam off the wallpaper and patch cracks." },
        { day: "TUESDAY · DAY 2", title: "Skim and sand", body: "A skim coat on the bare walls, sanded with HEPA dust extraction." },
        { day: "WEDNESDAY · DAY 3", title: "Primer and first coat", body: "Ceilings first, then walls in the color you picked." },
        { day: "THURSDAY · DAY 4", title: "Trim and cleanup", body: "Semi-gloss on doors and baseboards, a walkthrough with you and furniture back in place." },
      ],
    },
    prices: {
      title: "Services and typical pricing",
      body: "With 2 coats of washable paint, protection and cleanup. Materials included. Send us photos and we’ll lock in your price.",
      imageAlt: "Wall painted with a roller, even finish",
      caption: "Sample prices, to be customized",
      colService: "Service",
      colFrom: "From",
      rows: [
        { name: "Bedroom", detail: "Walls, ceiling and trim", price: "$600" },
        { name: "Living room", detail: "Up to 15 × 18 ft", price: "$850" },
        { name: "Entry, stairs and hallway", detail: "Scaffold planks for the tall stairwell walls", price: "$1,400" },
        { name: "Wallpaper removal and skim coat", detail: "Steamed off, walls skimmed and sanded", price: "$2.25/sq ft" },
        { name: "Cabinets and accent walls", detail: "Cabinet painting, wallpaper, color blocking", price: "Custom quote", plain: true },
        { name: "Exteriors and condo common areas", detail: "Siding, trim, hallways and stairwells", price: "Free estimate", plain: true },
        { name: "Storefronts and offices", detail: "Nights or weekends", price: "Custom quote", plain: true },
      ],
    },
    servicesNote: "Our most requested jobs, explained step by step.",
    work: {
      title: "Finished jobs",
      body: "Sample photos. Each job with its neighborhood and what we did.",
      before: { image: "pin-c-plaster", alt: "Cracked plaster wall being skim-coated smooth", caption: "Before · cracked plaster", place: "Linden Hills" },
      after: { image: "pin-c-hero-living", alt: "Finished living room with smooth off-white walls", caption: "After · smooth, off-white", place: "Linden Hills" },
      gallery: [
        { image: "pin-c-scaffold", alt: "Smooth wall with an even matte finish", caption: "Skim coat and paint · Kingfield" },
        { image: "pin-c-color-wall", alt: "Wall painted a warm yellow", caption: "Accent color · Northeast" },
        { image: "pin-c-couple", alt: "Couple in their freshly painted home", caption: "Family home · Edina" },
        { image: "pin-c-kitchen", alt: "White kitchen painted with mildew-resistant paint", caption: "Kitchen refresh · St. Louis Park" },
      ],
    },
    zones: {
      title: "We paint in Minneapolis and nearby",
      body: "No travel fee within 15 miles. Don’t see your suburb? Just ask.",
      list: ["Minneapolis", "St. Paul", "Edina", "St. Louis Park", "Richfield", "Golden Valley", "Roseville", "Columbia Heights", "Robbinsdale", "Bloomington"],
      mapLabel: "Service area diagram: Minneapolis in the center and cities within 15 miles",
      center: "Minneapolis",
      radius: "15 miles",
      towns: [
        ["Columbia Heights", 212, 72, 222, 66, "start"],
        ["Robbinsdale", 138, 92, 128, 88, "end"],
        ["Roseville", 278, 98, 288, 96, "start"],
        ["Golden Valley", 118, 132, 108, 136, "end"],
        ["St. Paul", 300, 152, 310, 156, "start"],
        ["St. Louis Park", 122, 176, 112, 180, "end"],
        ["Edina", 150, 222, 140, 228, "end"],
        ["Richfield", 222, 226, 232, 232, "start"],
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "What if you don’t finish on time?", a: "The finish date is in the signed estimate. We only move it if you change the job or a hidden problem like water damage turns up, and we always tell you first." },
        { q: "Do I have to move the furniture out?", a: "No. We move it to the middle of the room and cover it. We just ask you to put away small items, pictures and anything fragile." },
        { q: "What about lead paint in older homes?", a: "Lots of Minneapolis houses were built before 1978. We test before sanding or scraping and follow EPA lead-safe work practices, with plastic containment and HEPA cleanup." },
        { q: "Can I get an estimate on WhatsApp?", a: "Yes, it’s the fastest way. Send a photo of each room, the rough dimensions and the color you have in mind." },
        { q: "Does the paint smell?", a: "We use low-VOC, low-odor water-based paint, even on trim. Open a window for a few hours and you can sleep in the room that night, even in January." },
      ],
    },
    contact: {
      title: `Get an estimate from ${en.owner}`,
      body: "He answers himself, usually the same day.",
      call: `Call · ${en.phoneDisplay}`,
      whatsapp: "Send photos on WhatsApp",
      hours: "Monday–Friday 7:30am–5pm · Saturday 8am–noon",
      form: {
        intro: `Hi ${en.owner}, I’d like a painting estimate.`,
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        types: ["Interior painting", "Wallpaper removal or plaster repair", "Cabinets or accent wall", "Rental or condo common area", "Exterior painting", "Storefront or office"],
        message: "Message",
        placeholder: "Which rooms, rough square footage and when you need it done.",
        submit: "Send on WhatsApp",
        note: "WhatsApp opens with your message. Free estimate, no obligation.",
      },
    },
    footer: { tagline: `Licensed & insured painters in ${en.city} for ${en.years} years · ${en.phoneDisplay}`, legalLabel: "Legal" },
    mobileBar: { call: "Call", whatsapp: "WhatsApp" },
  },
  pt: {
    navLabel: "Principal",
    ids: { top: "inicio", promise: "compromisso", prices: "precos", services: "servicos", reviews: "avaliacoes", work: "trabalhos", areas: "bairros", contact: "contato" },
    nav: [
      { label: "Compromisso", href: "#compromisso" },
      { label: "Preços", href: "#precos" },
      { label: "Trabalhos", href: "#trabalhos" },
      { label: "Avaliações", href: "#avaliacoes" },
      { label: "Contato", href: "#contato" },
    ],
    headerCall: "Ligar",
    hero: {
      score: rating.pt,
      ratingLine: `★ ${rating.pt} · ${pt.reviews} avaliações no Google`,
      title: "Pintores em Belém que deixam sua casa limpa e entregam no dia combinado",
      body: "Apartamentos, casas, condomínios e lojas. Cobrimos cada móvel, controlamos o pó e colocamos por escrito o dia em que começamos e o dia em que terminamos.",
      call: `Ligar para ${pt.phoneDisplay}`,
      whatsapp: "WhatsApp com fotos",
      note: "Orçamento grátis e sem compromisso · Resposta no mesmo dia",
      imageAlt: `${pt.owner}, da ${pt.name}, pintando um teto em cima da escada`,
      quote: "“Pinto cada casa como se eu fosse morar nela.”",
      owner: `${pt.owner}, fundador da ${pt.name} · ${pt.years} anos pintando em Belém`,
    },
    promise: {
      eyebrow: "Nosso compromisso",
      title: "O que a gente assina em cada orçamento",
      body: "Aquelas dúvidas de sempre na hora de chamar um pintor, resolvidas antes de começar.",
      items: [
        { title: "Data de início e de entrega", body: "O dia exato, por escrito. Nada de “semana que vem”.", tag: "Incluso" },
        { title: "Móveis, piso e tomadas protegidos", body: "Lona nos móveis, papelão no piso e fita crepe em batentes, rodapés e interruptores.", tag: "Incluso" },
        { title: "Pó controlado no lixamento", body: "Cômodo fechado com plástico e lixadeiras com aspirador.", tag: "Incluso" },
        { title: "Limpeza final", body: "Recolhemos tudo, aspiramos e colocamos os móveis no lugar.", tag: "Incluso" },
        { title: "Consultoria de cor e amostra na parede", body: "Levamos o catálogo e testamos a cor com a luz da sua casa antes de decidir.", tag: "Incluso" },
        { title: "Garantia de 2 anos", body: "Se aparecer fissura ou a tinta descascar por causa do nosso serviço, voltamos sem custo.", tag: "Por escrito", strong: true },
      ],
    },
    week: {
      title: "Assim fica pintado um apartamento de 70 m² em 4 dias",
      body: "Exemplo com mofo no banheiro e casa mobiliada. Antes, você recebe o orçamento com estas datas.",
      days: [
        { day: "SEGUNDA · DIA 1", title: "Proteger e corrigir", body: "Cobrimos móveis e piso, tratamos o mofo e fechamos fissuras e furos." },
        { day: "TERÇA · DIA 2", title: "Massa e lixa", body: "Massa corrida onde precisa e lixamento com aspirador, cômodo por cômodo." },
        { day: "QUARTA · DIA 3", title: "Fundo e 1ª demão", body: "Primeiro os tetos, depois as paredes na cor escolhida." },
        { day: "QUINTA · DIA 4", title: "2ª demão e limpeza", body: "Revisão com você, tudo recolhido e os móveis de volta no lugar." },
      ],
    },
    prices: {
      title: "Serviços e preços de referência",
      body: "Com 2 demãos de acrílica lavável, proteção e limpeza. Material incluso, no Pix ou parcelado no cartão. Mande fotos e a gente fecha o preço.",
      imageAlt: "Parede pintada com rolo, acabamento uniforme",
      caption: "Preços de exemplo, para personalizar",
      colService: "Serviço",
      colFrom: "A partir de",
      rows: [
        { name: "Quarto", detail: "10–12 m², paredes e teto", price: "R$ 580" },
        { name: "Sala", detail: "Estar e jantar, até 25 m²", price: "R$ 890" },
        { name: "Apartamento inteiro", detail: "70 m², mobiliado", price: "R$ 3.600" },
        { name: "Tratamento de mofo", detail: "Limpeza, fundo e tinta antimofo", price: "R$ 32/m²" },
        { name: "Acabamentos decorativos", detail: "Cimento queimado, textura, papel de parede", price: "Sob medida", plain: true },
        { name: "Condomínios e fachadas", detail: "Halls, escadas, muros", price: "Visita grátis", plain: true },
        { name: "Lojas e escritórios", detail: "À noite ou no fim de semana", price: "Sob medida", plain: true },
      ],
    },
    servicesNote: "O que mais pedem para a gente, explicado passo a passo.",
    work: {
      title: "Trabalhos entregues",
      body: "Fotos de exemplo. Cada obra com o bairro e o que fizemos.",
      before: { image: "pin-c-plaster", alt: "Parede recebendo massa corrida", caption: "Antes · parede manchada", place: "Umarizal" },
      after: { image: "pin-c-hero-living", alt: "Sala pronta com paredes lisas em branco gelo", caption: "Depois · lisa e branco gelo", place: "Umarizal" },
      gallery: [
        { image: "pin-c-scaffold", alt: "Parede lisa com acabamento fosco uniforme", caption: "Massa corrida · Nazaré" },
        { image: "pin-c-color-wall", alt: "Parede pintada em amarelo quente", caption: "Cor de destaque · Batista Campos" },
        { image: "pin-c-couple", alt: "Casal na casa recém-pintada", caption: "Casa de família · Marco" },
        { image: "pin-c-kitchen", alt: "Cozinha branca com tinta antimofo", caption: "Cozinha antimofo · Ananindeua" },
      ],
    },
    zones: {
      title: "Pintamos em Belém e região",
      body: "Sem taxa de deslocamento até 25 km. Se o seu bairro não aparece, pergunte.",
      list: ["Nazaré", "Umarizal", "Batista Campos", "Marco", "Pedreira", "Cidade Velha", "Ananindeua", "Marituba", "Benevides", "Icoaraci", "Outeiro"],
      mapLabel: "Esquema de atendimento: Belém no centro e cidades a menos de 25 km",
      center: "Belém",
      radius: "25 km",
      towns: [
        ["Icoaraci", 190, 62, 180, 56, "end"],
        ["Outeiro", 130, 84, 120, 80, "end"],
        ["Cidade Velha", 148, 168, 138, 172, "end"],
        ["Ananindeua", 270, 128, 280, 126, "start"],
        ["Marituba", 300, 178, 310, 182, "start"],
        ["Benevides", 268, 236, 278, 244, "start"],
      ],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "E se vocês não terminarem no prazo?", a: "A data de entrega vai no orçamento assinado. Só muda se você alterar o serviço ou aparecer um problema escondido, como infiltração, e sempre avisamos antes." },
        { q: "Preciso tirar os móveis?", a: "Não. A gente junta tudo no meio do cômodo e cobre com lona. Só pedimos que você guarde objetos pequenos, quadros e coisas frágeis." },
        { q: "Vocês resolvem o mofo da parede?", a: "Sim. Com a umidade de Belém, é o pedido mais comum: limpamos, aplicamos fundo e tinta antimofo e indicamos se a causa é infiltração." },
        { q: "Posso pedir orçamento pelo WhatsApp?", a: "Pode, é o jeito mais rápido. Mande uma foto de cada cômodo, a metragem aproximada e a cor que você tem em mente." },
        { q: "A tinta tem muito cheiro?", a: "Usamos acrílica à base d’água com pouco cheiro. Deixando ventilar algumas horas, dá para dormir no quarto na mesma noite." },
      ],
    },
    contact: {
      title: `Peça orçamento ao ${pt.owner}`,
      body: "Quem responde é ele mesmo, normalmente no mesmo dia.",
      call: `Ligar · ${pt.phoneDisplay}`,
      whatsapp: "WhatsApp com fotos",
      hours: "Segunda a sexta, das 7h30 às 17h30 · Sábado, das 8h às 12h",
      form: {
        intro: `Olá ${pt.owner}, quero pedir um orçamento.`,
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        types: ["Pintar apartamento ou casa", "Tratamento de mofo", "Acabamento decorativo", "Condomínio", "Fachada ou muro", "Loja ou escritório"],
        message: "Mensagem",
        placeholder: "Quais cômodos, metragem aproximada e para quando você precisa.",
        submit: "Enviar pelo WhatsApp",
        note: "O WhatsApp abre com a sua mensagem. Orçamento sem compromisso.",
      },
    },
    footer: { tagline: `Pintores em ${pt.city} há ${pt.years} anos · ${pt.phoneDisplay}`, legalLabel: "Informações legais" },
    mobileBar: { call: "Ligar", whatsapp: "WhatsApp" },
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Manta y Brocha · Pintores en Valencia con fecha y limpieza por escrito",
    description: "Manta y Brocha, pintores en Valencia que protegen tu casa: muebles cubiertos, polvo controlado, fecha de entrega por escrito y 2 años de garantía. 4,7 en Google.",
    services: [
      {
        slug: "pintar-piso",
        title: "Pintar tu piso",
        summary: "Tu piso pintado con los muebles cubiertos, el polvo controlado y la fecha de entrega firmada.",
        intro: "Pintamos pisos amueblados o vacíos en Valencia sin que tengas que irte de casa. Cubrimos todo lo que no se pinta, trabajamos por estancias y te firmamos el día que empezamos y el día que terminamos.",
        includes: [
          "Muebles agrupados y cubiertos con plástico, suelos con cartón",
          "Cinta en marcos, rodapiés, enchufes e interruptores",
          "Reparación de grietas y agujeros",
          "Imprimación y 2 manos de plástica lavable de bajo olor",
          "Asesoría de color con muestra en tu pared",
          "Limpieza final y muebles otra vez en su sitio",
        ],
        steps: [
          { title: "Fotos o visita", body: "Por WhatsApp con fotos, o pasamos a medir sin coste." },
          { title: "Presupuesto firmado", body: "Precio por partidas y fecha de inicio y de entrega por escrito." },
          { title: "Pintamos por estancias", body: "Un piso de 70 m² amueblado, en unos 4 días." },
          { title: "Repaso y limpieza", body: "Revisamos contigo cada pared antes de irnos." },
        ],
        priceFrom: "desde 950 €",
        image: "pin-c-bedroom-roll",
        faq: [
          { q: "¿Puedo seguir viviendo en casa?", a: "Sí. Pintamos por estancias para que siempre tengas dormitorio, baño y cocina disponibles." },
          { q: "¿Qué pasa si se mancha algo?", a: "Lo cubrimos todo, pero si algo se mancha por nuestro trabajo, lo limpiamos o lo reponemos." },
          { q: "¿Incluye techos y puertas?", a: "Los techos sí. Puertas, radiadores y carpintería van como partida aparte para que decidas." },
        ],
      },
      {
        slug: "comunidades-escaleras",
        title: "Comunidades y escaleras",
        summary: "Portales, escaleras y rellanos pintados por fases, sin cortar el paso a los vecinos.",
        intro: "Pintamos zonas comunes de comunidades de vecinos en Valencia y alrededores. Organizamos el trabajo por plantas para que siempre se pueda pasar, avisamos con carteles y entregamos un presupuesto claro para la junta.",
        includes: [
          "Visita gratuita y presupuesto por partidas para la junta",
          "Calendario por plantas y carteles de aviso a los vecinos",
          "Protección de suelos, barandillas, buzones y ascensor",
          "Reparación de desconchones y grietas",
          "Pintura plástica de alta resistencia al roce",
          "Limpieza diaria de las zonas de paso",
        ],
        steps: [
          { title: "Visita gratis", body: "Medimos y vemos el estado de paredes y techos con el administrador o el presidente." },
          { title: "Presupuesto para la junta", body: "Por partidas, con colores y calendario, listo para votar." },
          { title: "Trabajo por fases", body: "Planta a planta, con el paso siempre libre." },
          { title: "Entrega", body: "Repaso final con el presidente y garantía de 2 años por escrito." },
        ],
        image: "pin-c-stairwell",
        faq: [
          { q: "¿Los vecinos pueden usar la escalera?", a: "Sí. Trabajamos por tramos y dejamos siempre un paso seguro y señalizado." },
          { q: "¿Facturáis a la comunidad?", a: "Sí, facturamos a nombre de la comunidad con su CIF y lo que haga falta para el administrador." },
          { q: "¿Cuánto se tarda en pintar una escalera?", a: "Un edificio de 5 plantas suele llevar entre 1 y 2 semanas. La fecha va en el presupuesto." },
        ],
      },
    ],
  },
  en: {
    title: "Tidy Ladder Painting · Minneapolis painters with dates and cleanup in writing",
    description: "Tidy Ladder Painting, Minneapolis: furniture covered, dust under control, finish date in writing and a 2-year warranty. Licensed & insured, rated 4.8 on Google.",
    services: [
      {
        slug: "interior-painting",
        title: "Painting your home",
        summary: "Your rooms painted with the furniture covered, the dust kept down and the finish date signed.",
        intro: "We paint furnished or empty homes across Minneapolis without you having to move out. We cover everything we’re not painting, work room by room and sign off on the day we start and the day we finish.",
        includes: [
          "Furniture grouped and covered in plastic, floors under drop cloths",
          "Tape on trim, baseboards, outlets and switch plates",
          "Drywall and plaster repair: cracks and holes patched and sanded",
          "Primer and 2 coats of low-odor washable paint",
          "Color help with a sample on your wall",
          "Final cleanup and furniture put back in place",
        ],
        steps: [
          { title: "Photos or a visit", body: "Send photos on WhatsApp, or we’ll come out and measure for free." },
          { title: "Signed estimate", body: "Line-item price plus start and finish dates in writing." },
          { title: "Room by room", body: "A furnished living room, entry, stairs and hallway take about 4 days." },
          { title: "Walkthrough and cleanup", body: "We check every wall with you before we leave." },
        ],
        priceFrom: "from $600 per room",
        image: "pin-c-bedroom-roll",
        faq: [
          { q: "Can I stay home while you work?", a: "Yes. We paint room by room so you always have a bedroom, bathroom and kitchen to use." },
          { q: "What if something gets paint on it?", a: "We cover everything, but if anything gets damaged because of our work, we clean it or replace it." },
          { q: "Are ceilings and trim included?", a: "Ceilings are. Doors, baseboards, radiators and banisters are priced as separate line items so you can choose." },
        ],
      },
      {
        slug: "rentals-condo-common-areas",
        title: "Rentals and condo common areas",
        summary: "Rentals turned over between tenants and condo hallways painted in phases, with residents still getting through.",
        intro: "We paint rental units between leases and the hallways and stairwells of condo and apartment buildings around Minneapolis. We work floor by floor so the stairs are never blocked, post notices for residents and send a clear estimate to the owner, landlord or HOA board.",
        includes: [
          "Free estimate and a line-item quote for the landlord or HOA board",
          "Floor-by-floor schedule and notices for residents",
          "Protection for floors, railings, mailboxes and the elevator",
          "Dings, chips and cracks repaired",
          "Scuff-resistant, scrubbable paint",
          "Walkways cleaned every day",
        ],
        steps: [
          { title: "Free estimate", body: "We measure and check walls and ceilings with you or the property manager." },
          { title: "Clear quote", body: "Line by line, with colors and a schedule, ready for board approval." },
          { title: "Work in phases", body: "Floor by floor, or between tenants, with the way through always clear." },
          { title: "Handoff", body: "A final walkthrough, photos for your records and a 2-year written warranty." },
        ],
        image: "pin-c-stairwell",
        faq: [
          { q: "Can residents still use the stairs?", a: "Yes. We work in sections and always leave a safe, clearly marked way through." },
          { q: "How fast can you turn over a rental?", a: "A 2-bedroom apartment between tenants usually takes 3 to 4 days, so it’s ready for move-in." },
          { q: "Who do you invoice?", a: "Whoever you prefer: the owner, the property manager or the HOA, with photos of the finished job." },
        ],
      },
    ],
  },
  pt: {
    title: "Casa Coberta Pinturas · Pintores em Belém com prazo e limpeza por escrito",
    description: "Casa Coberta Pinturas, pintores em Belém que protegem sua casa: móveis cobertos, pó controlado, data de entrega por escrito e 2 anos de garantia. Nota 4,9 no Google.",
    services: [
      {
        slug: "pintar-apartamento",
        title: "Pintar seu apartamento",
        summary: "Seu apartamento pintado com os móveis cobertos, o pó controlado e a data de entrega assinada.",
        intro: "Pintamos apartamentos e casas em Belém, mobiliados ou vazios, sem você precisar sair de casa. Cobrimos tudo o que não vai ser pintado, trabalhamos por cômodos e assinamos o dia em que começamos e o dia em que terminamos.",
        includes: [
          "Móveis agrupados e cobertos com lona, piso com papelão",
          "Fita crepe em batentes, rodapés, tomadas e interruptores",
          "Correção de fissuras, furos e tratamento de mofo",
          "Fundo e 2 demãos de acrílica lavável com pouco cheiro",
          "Consultoria de cor com amostra na sua parede",
          "Limpeza final e móveis de volta no lugar",
        ],
        steps: [
          { title: "Fotos ou visita", body: "Pelo WhatsApp com fotos, ou vamos medir sem custo." },
          { title: "Orçamento assinado", body: "Preço item por item e data de início e de entrega por escrito." },
          { title: "Pintura por cômodos", body: "Um apartamento de 70 m² mobiliado, em uns 4 dias." },
          { title: "Revisão e limpeza", body: "Conferimos cada parede com você antes de ir embora." },
        ],
        priceFrom: "a partir de R$ 3.600",
        image: "pin-c-bedroom-roll",
        faq: [
          { q: "Posso continuar morando em casa?", a: "Pode. Pintamos por cômodos para você ter sempre quarto, banheiro e cozinha liberados." },
          { q: "E se alguma coisa sujar?", a: "A gente cobre tudo, mas se algo sujar por causa do nosso serviço, limpamos ou repomos." },
          { q: "Inclui tetos e portas?", a: "Os tetos sim. Portas, grades e esquadrias entram como item à parte para você decidir." },
        ],
      },
      {
        slug: "condominios-escadas",
        title: "Condomínios e escadas",
        summary: "Halls, escadas e corredores pintados por etapas, sem fechar a passagem dos moradores.",
        intro: "Pintamos áreas comuns de condomínios em Belém e região. Organizamos o serviço por andares para a passagem ficar sempre livre, avisamos os moradores com cartazes e entregamos um orçamento claro para a assembleia.",
        includes: [
          "Visita grátis e orçamento item por item para a assembleia",
          "Cronograma por andares e cartazes de aviso aos moradores",
          "Proteção de piso, corrimãos, caixas de correio e elevador",
          "Correção de partes descascadas e fissuras",
          "Tinta acrílica de alta resistência ao atrito",
          "Limpeza diária das áreas de passagem",
        ],
        steps: [
          { title: "Visita grátis", body: "Medimos e avaliamos paredes e tetos com o síndico ou a administradora." },
          { title: "Orçamento para a assembleia", body: "Item por item, com cores e cronograma, pronto para votar." },
          { title: "Serviço por etapas", body: "Andar por andar, com a passagem sempre livre." },
          { title: "Entrega", body: "Revisão final com o síndico e garantia de 2 anos por escrito." },
        ],
        image: "pin-c-stairwell",
        faq: [
          { q: "Os moradores podem usar a escada?", a: "Podem. Trabalhamos por trechos e deixamos sempre uma passagem segura e sinalizada." },
          { q: "Vocês emitem nota para o condomínio?", a: "Sim, emitimos nota fiscal em nome do condomínio e passamos o que a administradora precisar." },
          { q: "Quanto tempo leva para pintar uma escada?", a: "Um prédio de 5 andares costuma levar de 1 a 2 semanas. A data vai no orçamento." },
        ],
      },
    ],
  },
};
