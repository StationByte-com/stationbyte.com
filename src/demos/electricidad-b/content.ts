import type { DemoBusiness, DemoCopy, DemoLang } from "../types";

/** Labels for the quote form (client component). */
export type FormCopy = {
  title: string;
  name: string;
  phone: string;
  type: string;
  options: string[];
  message: string;
  submit: string;
  privacy: string;
  /** First line of the WhatsApp message the form opens. */
  intro: string;
};

type Row = { label: string; value: string };

/** Every visible string on the "Ficha técnica" home page. */
export type HomeCopy = {
  /** Section ids (URL anchors) in this language, keyed by section. */
  ids: Record<"inicio" | "certificados" | "instalaciones" | "proceso" | "zonas" | "contacto", string>;
  credentials: string[];
  nav: { href: string; label: string }[];
  navLabel: string;
  callAria: string;
  hero: { kicker: string; title: string; lead: string; callTo: string; whatsapp: string; written: string };
  ledger: { label: string; city: string; rows: Row[]; note: string };
  band: { alt: string; caption: string };
  certs: {
    kicker: string;
    title: string;
    intro: string;
    tableLabel: string;
    head: [string, string, string, string];
    rows: { name: string; when: string; get: string; price: string }[];
    note: string;
  };
  installs: {
    kicker: string;
    title: string;
    photo: { img: string; alt: string; title: string; body: string; ref: string }[];
    ev: { title: string; body: string; ref: string };
    solar: { title: string; body: string; ref: string };
    faults: { title: string; body: string; cta: string };
  };
  pages: { kicker: string; title: string };
  process: { kicker: string; title: string; steps: { title: string; body: string; get: string }[] };
  gallery: { title: string; note: string; items: { img: string; alt: string; title: string; place: string }[] };
  urgent: { title: string; body: string };
  zones: { kicker: string; title: string; groups: Row[]; other: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  contact: { kicker: string; title: string; body: string; rows: { phone: string; whatsapp: string; waAction: string; hours: string; hoursValue: string; address: string; addressValue: string }; form: FormCopy };
  footer: { line1: string; line2: string; legalLabel: string; legal: string[] };
  mbarCall: string;
};

/** The fictional businesses behind this demo: one in Spain, one in the US and one in Brazil. Numbers are never dialed. */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Calibra Electricidad",
    tagline: "Instalaciones y boletines eléctricos en Córdoba",
    city: "Córdoba",
    phoneDisplay: "600 000 058",
    rating: 5,
    reviews: 41,
    years: 18,
    areas: ["Córdoba", "Almodóvar del Río", "Posadas", "Villafranca de Córdoba", "Fernán Núñez", "La Carlota"],
    category: "Electricista",
    hours: "Lun–Vie 8:00–20:00 · Urgencias 24 h",
    reviewSamples: [
      { name: "Pilar N.", text: "Necesitaba el boletín para dar de alta la luz en un piso heredado. Revisión, pequeños arreglos y certificado registrado en una semana.", when: "hace 3 semanas" },
      { name: "Francisco J.", text: "Me hicieron el aumento de potencia para poner la placa de inducción. Explicaron cada paso y el precio fue el del presupuesto.", when: "hace 2 meses" },
      { name: "Rocío V.", text: "Legalizaron la instalación de mi local en Córdoba antes de la inspección. Serios y con todo por escrito.", when: "hace 4 meses" },
    ],
    brand: { primary: "#3B3FD8", onPrimary: "#FFFFFF", secondary: "#A9AFFF", ink: "#141A33", paper: "#F3F3F7" },
  },
  en: {
    name: "Codeworthy Electric",
    tagline: "Permitted, code-compliant electrical work in Denver",
    city: "Denver",
    phoneDisplay: "(303) 555-0162",
    rating: 4.9,
    reviews: 58,
    years: 22,
    areas: ["Denver", "Lakewood", "Aurora", "Englewood", "Wheat Ridge", "Littleton"],
    category: "Electrician",
    hours: "Mon–Fri 7am–5pm · Emergencies 24/7",
    reviewSamples: [
      { name: "Rachel M.", text: "Our buyer’s inspection flagged a double-tapped breaker and missing GFCIs a week before closing. Codeworthy fixed everything in a day and sent the paperwork straight to our agent.", when: "3 weeks ago" },
      { name: "Kevin O.", text: "Upgraded our 100-amp panel to 200 amps in our Wash Park house so we could add a heat pump. Permit, inspection, done, and the final bill matched the estimate.", when: "2 months ago" },
      { name: "Amanda S.", text: "They installed a Level 2 charger in our Lakewood garage and walked the city inspector through it. Clear, organized, no surprises.", when: "4 months ago" },
    ],
    brand: { primary: "#1F3FB5", onPrimary: "#FFFFFF", secondary: "#8FD3FF", ink: "#0F1B2E", paper: "#F2F4F6" },
  },
  pt: {
    name: "Tensão Exata Instalações Elétricas",
    tagline: "Laudos, adequações e instalações elétricas em Campinas",
    city: "Campinas",
    phoneDisplay: "(19) 90000-0063",
    rating: 4.8,
    reviews: 47,
    years: 20,
    areas: ["Campinas", "Valinhos", "Vinhedo", "Paulínia", "Sumaré", "Hortolândia"],
    category: "Eletricista",
    hours: "Seg–Sex 8h–18h · Emergências 24 h",
    reviewSamples: [
      { name: "Camila R.", text: "Fizeram o laudo elétrico com ART para a venda do meu apartamento em Campinas. Rápidos e muito organizados.", when: "há 3 semanas" },
      { name: "Marcelo T.", text: "O disjuntor geral caía quando ligava ar e chuveiro juntos. Fizeram o aumento de carga e cuidaram do pedido na distribuidora.", when: "há 2 meses" },
      { name: "Patrícia S.", text: "Adequaram a instalação da loja à NBR 5410 antes da vistoria do seguro. Orçamento fechado e cumprido.", when: "há 4 meses" },
    ],
    brand: { primary: "#4B2EC2", onPrimary: "#FFFFFF", secondary: "#C4B8FF", ink: "#17142E", paper: "#F4F3F8" },
  },
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    ids: { inicio: "inicio", certificados: "certificados", instalaciones: "instalaciones", proceso: "proceso", zonas: "zonas", contacto: "contacto" },
    credentials: ["Empresa instaladora autorizada", "Trabajos conforme al REBT · RD 842/2002", "★ 5,0 · 41 reseñas en Google"],
    nav: [
      { href: "#certificados", label: "Boletín y certificados" },
      { href: "#instalaciones", label: "Instalaciones" },
      { href: "#proceso", label: "Proceso" },
      { href: "#zonas", label: "Zonas" },
      { href: "#contacto", label: "Contacto" },
    ],
    navLabel: "Principal",
    callAria: "Llamar al",
    hero: {
      kicker: "Electricista autorizado · Córdoba",
      title: "Electricista en Córdoba con boletín en regla y garantía por escrito",
      lead: "Instalaciones, cuadros, puntos de recarga y certificados hechos por un instalador autorizado, conforme al Reglamento de Baja Tensión. Te explicamos qué necesitas y te damos el precio cerrado antes de empezar.",
      callTo: "Llamar al",
      whatsapp: "WhatsApp",
      written: "Prefiero pedir presupuesto por escrito →",
    },
    ledger: {
      label: "Ficha de la empresa",
      city: "Córdoba",
      rows: [
        { label: "Titular", value: "Calibra Electricidad" },
        { label: "Habilitación", value: "Empresa instaladora autorizada" },
        { label: "Normativa", value: "REBT · RD 842/2002 y sus ITC" },
        { label: "Seguro RC", value: "Cobertura de 600.000 €" },
        { label: "Garantía", value: "12 meses por escrito" },
        { label: "Experiencia", value: "18 años en Córdoba" },
        { label: "Google", value: "5,0 · 41 reseñas en Google" },
      ],
      note: "Datos de ejemplo para esta demostración.",
    },
    band: { alt: "Electricista midiendo con multímetro en un cuadro eléctrico", caption: "Medimos aislamiento y protecciones antes de firmar cualquier certificado." },
    certs: {
      kicker: "Boletín y certificados",
      title: "Papeles en regla, sin que tengas que pelearte con ellos",
      intro: "Revisamos tu instalación, la ponemos al día si hace falta y te tramitamos el certificado en la Junta de Andalucía.",
      tableLabel: "Trámites eléctricos",
      head: ["Trámite", "Cuándo lo necesitas", "Qué te entregamos", "Precio"],
      rows: [
        { name: "Boletín eléctrico (CIE)", when: "Alta de luz, piso sin boletín o con uno de más de 20 años, tras una reforma", get: "Certificado firmado y registrado", price: "desde 120 €" },
        { name: "Aumento de potencia", when: "Te saltan los plomos al usar a la vez horno, aire o placa de inducción", get: "Estudio de la instalación y nuevo CIE si hace falta", price: "desde 150 €" },
        { name: "Legalización de instalación", when: "Locales, viviendas antiguas o instalaciones que nunca se registraron", get: "Adecuación al REBT y certificado", price: "desde 450 €" },
        { name: "Preparación para inspección", when: "Comunidades, garajes y locales con inspección periódica obligatoria", get: "Corrección de defectos antes de la visita de la OCA", price: "a consultar" },
      ],
      note: "Precios de ejemplo. Las tasas de la Junta, si las hay, se indican aparte en el presupuesto.",
    },
    installs: {
      kicker: "Instalaciones",
      title: "Lo que hacemos en casas, locales y comunidades",
      photo: [
        { img: "ele-eu-b-breakers", alt: "Automáticos de un cuadro eléctrico", title: "Cuadros eléctricos", body: "Cambio de cuadros antiguos, diferenciales por circuito y protección contra sobretensiones.", ref: "ITC-BT-17 · ITC-BT-25" },
        { img: "ele-eu-b-wires", alt: "Cableado de una instalación eléctrica nueva", title: "Instalación nueva y reformas", body: "Instalación completa de vivienda o local, y reformas de cocina y baño con su certificado.", ref: "ITC-BT-25 · ITC-BT-27" },
        { img: "ele-b-kitchen-white", alt: "Cocina blanca con iluminación LED empotrada", title: "Iluminación LED", body: "Proyecto de luz para casas y locales, y cambio a LED en zonas comunes de comunidades.", ref: "Menor consumo · mejor luz" },
      ],
      ev: { title: "Puntos de recarga", body: "Cargador en tu chalet o en tu plaza del garaje comunitario. Te preparamos el aviso a la comunidad y el certificado.", ref: "ITC-BT-52" },
      solar: { title: "Autoconsumo solar", body: "Placas en casas con tejado propio, legalizadas. Pregúntanos si en tu caso sale a cuenta.", ref: "ITC-BT-40" },
      faults: { title: "Averías", body: "Cortes de luz, diferenciales que saltan y cortocircuitos. Atención de urgencias las 24 horas.", cta: "Llamar por una avería →" },
    },
    pages: { kicker: "Servicios en detalle", title: "Los trámites que más nos piden" },
    process: {
      kicker: "Proceso",
      title: "Del primer aviso al certificado, todo por escrito",
      steps: [
        { title: "Visita y medición", body: "Revisamos el cuadro, las tomas de tierra y el estado del cableado.", get: "Recibes: informe del estado" },
        { title: "Presupuesto cerrado", body: "Partida por partida, con plazos y lo que incluye cada una.", get: "Recibes: presupuesto por escrito" },
        { title: "Ejecución según REBT", body: "Material homologado, obra limpia y pruebas de todo al terminar.", get: "Recibes: fotos del trabajo" },
        { title: "Certificado y garantía", body: "Tramitamos el certificado y te dejamos factura y garantía de 12 meses.", get: "Recibes: CIE, factura y garantía" },
      ],
    },
    gallery: {
      title: "Trabajos realizados",
      note: "Fotos de muestra · se sustituyen por obras reales",
      items: [
        { img: "ele-eu-b-panel-screw", alt: "Electricista atornillando bornes en un cuadro", title: "Cambio de cuadro", place: "Piso en Ciudad Jardín" },
        { img: "ele-eu-b-switchbox", alt: "Caja de mecanismos con cableado nuevo", title: "Recableado y boletín", place: "Casa en Almodóvar del Río" },
        { img: "ele-b-kitchen-dark", alt: "Cocina negra con iluminación nueva", title: "Instalación de cocina", place: "Reforma en el Centro" },
      ],
    },
    urgent: { title: "¿Tienes una avería ahora mismo?", body: "Atendemos urgencias las 24 horas. Te decimos el precio de la salida antes de ir." },
    zones: {
      kicker: "Zonas de servicio",
      title: "Córdoba capital y provincia",
      groups: [
        { label: "Córdoba capital", value: "Centro, Ciudad Jardín, Santa Rosa, Levante, Fuensanta, Poniente, Brillante, Valdeolleros" },
        { label: "Vega del Guadalquivir", value: "Almodóvar del Río, Posadas, Palma del Río, Villafranca de Córdoba, Montoro" },
        { label: "Campiña", value: "Fernán Núñez, La Carlota, Montemayor" },
      ],
      other: "¿Otra localidad? Pregúntanos sin compromiso.",
    },
    faq: {
      kicker: "Preguntas frecuentes",
      title: "Lo que nos preguntan antes de llamar",
      items: [
        { q: "¿Qué es el boletín eléctrico y quién puede hacerlo?", a: "Es el Certificado de Instalación Eléctrica (CIE). Acredita que tu instalación cumple el REBT y solo puede firmarlo un instalador autorizado de una empresa habilitada, después de revisar la vivienda en persona." },
        { q: "Mi boletín tiene más de 20 años, ¿necesito uno nuevo?", a: "Si vas a cambiar de titular o de contrato, es probable que la distribuidora te lo pida. Revisamos la instalación y te decimos si basta con el certificado o hay que adecuar algo antes." },
        { q: "¿Cuánto se tarda en tener el certificado?", a: "Si la instalación está bien, normalmente de 3 a 5 días hábiles desde la visita. Si hay que adecuarla, te damos el plazo exacto en el presupuesto." },
        { q: "¿Necesito permiso de la comunidad para un punto de recarga?", a: "Para un cargador en tu plaza basta con comunicarlo previamente a la comunidad. Te ayudamos con ese aviso y hacemos la instalación según la ITC-BT-52." },
        { q: "¿Dais garantía y factura?", a: "Sí. Todos los trabajos van con factura con IVA y garantía de 12 meses por escrito, tanto si eres particular como autónomo o comunidad." },
      ],
    },
    contact: {
      kicker: "Contacto",
      title: "Pide presupuesto sin compromiso",
      body: "Cuéntanos qué necesitas y te contestamos ese mismo día (de lunes a viernes). Si es urgente, llama.",
      rows: { phone: "Teléfono", whatsapp: "WhatsApp", waAction: "Escribir ahora", hours: "Horario", hoursValue: "Lunes a viernes 8:00–20:00 · Urgencias 24 h", address: "Zona", addressValue: "Córdoba capital y provincia" },
      form: {
        title: "",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        options: ["Boletín eléctrico (CIE)", "Aumento de potencia", "Cuadro eléctrico", "Instalación nueva o reforma", "Punto de recarga", "Iluminación LED", "Avería", "Otro"],
        message: "Mensaje",
        submit: "Enviar solicitud de presupuesto",
        privacy: "Tus datos solo se usan para responderte. Al enviar se abre WhatsApp con tu mensaje.",
        intro: "Hola, quiero pedir presupuesto.",
      },
    },
    footer: {
      line1: "Calibra Electricidad · Electricista autorizado en Córdoba",
      line2: "Empresa instaladora autorizada · Córdoba capital y provincia",
      legalLabel: "Legal",
      legal: ["Aviso legal", "Política de privacidad", "Cookies"],
    },
    mbarCall: "Llamar",
  },
  en: {
    ids: { inicio: "top", certificados: "permits", instalaciones: "installations", proceso: "process", zonas: "service-area", contacto: "contact" },
    credentials: ["Licensed & insured electrical contractor", "All work to the current National Electrical Code", "★ 4.9 · 58 Google reviews"],
    nav: [
      { href: "#permits", label: "Permits & inspections" },
      { href: "#installations", label: "Installations" },
      { href: "#process", label: "Process" },
      { href: "#service-area", label: "Service area" },
      { href: "#contact", label: "Contact" },
    ],
    navLabel: "Main",
    callAria: "Call",
    hero: {
      kicker: "Licensed electrician · Denver",
      title: "Denver electrician: permitted, inspected and warrantied in writing",
      lead: "Panel upgrades, EV chargers, remodel wiring and inspection repairs by a licensed electrical contractor, built to the National Electrical Code. We explain what you need and give you a firm price before we start.",
      callTo: "Call",
      whatsapp: "WhatsApp",
      written: "I’d rather get a written estimate →",
    },
    ledger: {
      label: "Company profile",
      city: "Denver",
      rows: [
        { label: "Business", value: "Codeworthy Electric" },
        { label: "License", value: "Licensed electrical contractor" },
        { label: "Code", value: "NEC (National Electrical Code)" },
        { label: "Insurance", value: "$2M general liability" },
        { label: "Warranty", value: "1 year, in writing" },
        { label: "Experience", value: "22 years in Denver" },
        { label: "Google", value: "4.9 · 58 Google reviews" },
      ],
      note: "Sample details for this demo.",
    },
    band: { alt: "Electrician testing a breaker panel with a multimeter", caption: "We test every circuit, breaker and GFCI before we sign off on a job." },
    certs: {
      kicker: "Permits & inspections",
      title: "Permits and paperwork, handled for you",
      intro: "We pull the permit, do the work to code and meet the city or county inspector, so the job is on record and ready for your insurer or your buyer.",
      tableLabel: "Permits, inspections and code work",
      head: ["Service", "When you need it", "What you get", "Price"],
      rows: [
        { name: "Electrical safety inspection", when: "Buying or selling, an older home, or a home inspection that flagged the wiring", get: "Written report with photos and a firm quote for repairs", price: "from $199" },
        { name: "Panel upgrade (100A to 200A)", when: "Breakers trip when the AC, oven and dryer run together, or you’re adding an EV charger or heat pump", get: "Load calc, new panel, permit and a passed inspection", price: "from $2,600" },
        { name: "Home inspection repairs", when: "The buyer’s inspector flagged double taps, missing GFCIs or open junction boxes", get: "Repairs plus documentation for your agent", price: "from $250" },
        { name: "Code corrections", when: "Remodels, basements and older homes with unpermitted work", get: "Wiring brought up to code and a final inspection", price: "on request" },
      ],
      note: "Sample prices. Permit fees, where they apply, are listed separately on your estimate.",
    },
    installs: {
      kicker: "Installations",
      title: "What we do in homes, rentals and small businesses",
      photo: [
        { img: "ele-us-b-breakers", alt: "Breakers in a new electrical panel", title: "Panel upgrades", body: "Fuse boxes and undersized panels replaced with a 200-amp panel, AFCI/GFCI breakers and whole-home surge protection.", ref: "NEC 210.12 · 230.67" },
        { img: "ele-us-b-wires", alt: "New wiring for a remodel", title: "Remodels and new circuits", body: "Kitchen and bath remodels, basement finishes, additions and dedicated circuits, all permitted and inspected.", ref: "NEC 210 · 406" },
        { img: "ele-b-kitchen-white", alt: "White kitchen with recessed LED lighting", title: "LED lighting", body: "Recessed lights, under-cabinet strips and outdoor lighting for homes and storefronts.", ref: "Lower bills · better light" },
      ],
      ev: { title: "EV chargers", body: "A Level 2 charger in your garage or driveway. We check your panel capacity, run a dedicated 240V circuit, pull the permit and schedule the inspection.", ref: "NEC Article 625" },
      solar: { title: "Solar and battery wiring", body: "The electrical side of rooftop solar and home batteries, including the main panel work. Ask us whether your home is a good fit.", ref: "NEC Articles 690 · 706" },
      faults: { title: "Repairs", body: "Outages, tripping breakers and short circuits. Emergency service 24/7.", cta: "Call about a problem →" },
    },
    pages: { kicker: "Services in detail", title: "What we’re asked for most" },
    process: {
      kicker: "Process",
      title: "From first call to final inspection, all in writing",
      steps: [
        { title: "Walkthrough and testing", body: "We check the panel, the grounding and the condition of the wiring.", get: "You get: a condition summary" },
        { title: "Firm estimate", body: "Line by line, with timing and what each item includes.", get: "You get: a written estimate" },
        { title: "Work built to NEC code", body: "Listed materials, a clean job site and full testing when we finish.", get: "You get: photos of the work" },
        { title: "Inspection and warranty", body: "We meet the inspector, then leave you an invoice and a 1-year warranty.", get: "You get: permit sign-off, invoice and warranty" },
      ],
    },
    gallery: {
      title: "Recent work",
      note: "Sample photos · swapped for real jobs",
      items: [
        { img: "ele-us-b-panel-screw", alt: "Electrician tightening terminals in a breaker panel", title: "Panel upgrade", place: "Bungalow in Wash Park" },
        { img: "ele-us-b-switchbox", alt: "Outlet box with new wiring", title: "Rewire and permit", place: "Ranch in Lakewood" },
        { img: "ele-b-kitchen-dark", alt: "Black kitchen with new lighting", title: "Kitchen circuits", place: "Remodel in the Highlands" },
      ],
    },
    urgent: { title: "Have a problem right now?", body: "We answer emergencies 24/7 and tell you the service call price before we head out." },
    zones: {
      kicker: "Service area",
      title: "Denver and the metro area",
      groups: [
        { label: "Denver", value: "Capitol Hill, Highlands, Washington Park, Park Hill, Baker, Platt Park, Sloan Lake, Central Park" },
        { label: "West", value: "Lakewood, Wheat Ridge, Arvada, Golden, Edgewater" },
        { label: "South and east", value: "Englewood, Littleton, Centennial, Aurora" },
      ],
      other: "Don’t see your town? Just ask.",
    },
    faq: {
      kicker: "FAQ",
      title: "What people ask before they call",
      items: [
        { q: "Do I need a permit for electrical work in Denver?", a: "Most work beyond swapping a fixture or a device does: new circuits, panel changes, EV chargers and remodel wiring. We pull the permit and schedule the inspection, so the work is on record." },
        { q: "My home inspection flagged electrical issues. Can you fix them before closing?", a: "Yes. Send us the inspection report and we’ll quote each item. We usually finish within a few days and give you documentation for your agent and the buyer." },
        { q: "How long does a panel upgrade take?", a: "The install itself usually takes one day. Permit and inspection timing depends on the city or county, so we put the exact schedule in your estimate." },
        { q: "Does my HOA need to approve an EV charger?", a: "Inside your own garage, usually not, but some HOAs have rules for driveways and shared parking. We pull the city permit and install to NEC Article 625." },
        { q: "Do you give a warranty and an invoice?", a: "Yes. Every job comes with an itemized invoice and a 1-year written warranty." },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Get a free estimate",
      body: "Tell us what you need and we’ll get back to you the same business day. If it’s urgent, call.",
      rows: { phone: "Phone", whatsapp: "WhatsApp", waAction: "Message now", hours: "Hours", hoursValue: "Monday–Friday 7am–5pm · Emergencies 24/7", address: "Area", addressValue: "Denver and the metro area" },
      form: {
        title: "",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        options: ["Safety inspection", "Panel upgrade", "Home inspection repairs", "Remodel or new circuits", "EV charger", "LED lighting", "Repair", "Other"],
        message: "Message",
        submit: "Request a free estimate",
        privacy: "We only use your info to get back to you. Sending opens WhatsApp with your message.",
        intro: "Hi, I’d like a free estimate.",
      },
    },
    footer: {
      line1: "Codeworthy Electric · Licensed electrician in Denver",
      line2: "Licensed & insured · Built to NEC code · Denver and the metro area",
      legalLabel: "Legal",
      legal: ["Terms of use", "Privacy policy", "Cookies"],
    },
    mbarCall: "Call",
  },
  pt: {
    ids: { inicio: "inicio", certificados: "laudos", instalaciones: "instalacoes", proceso: "processo", zonas: "regioes", contacto: "contato" },
    credentials: ["Responsável técnico com ART em cada laudo", "Instalações conforme a NBR 5410 · NR-10", "★ 4,8 · 47 avaliações no Google"],
    nav: [
      { href: "#laudos", label: "Laudos e ART" },
      { href: "#instalacoes", label: "Instalações" },
      { href: "#processo", label: "Processo" },
      { href: "#regioes", label: "Regiões" },
      { href: "#contato", label: "Contato" },
    ],
    navLabel: "Principal",
    callAria: "Ligar para",
    hero: {
      kicker: "Eletricista com responsável técnico · Campinas",
      title: "Eletricista em Campinas com laudo, ART e garantia por escrito",
      lead: "Instalações, quadros, padrão de entrada, carregadores veiculares e laudos feitos com responsável técnico, conforme a NBR 5410. Explicamos o que você precisa e passamos o preço fechado antes de começar.",
      callTo: "Ligar para",
      whatsapp: "WhatsApp",
      written: "Prefiro receber o orçamento por escrito →",
    },
    ledger: {
      label: "Ficha da empresa",
      city: "Campinas",
      rows: [
        { label: "Empresa", value: "Tensão Exata Instalações Elétricas" },
        { label: "Responsável", value: "Engenheiro eletricista, ART em cada laudo" },
        { label: "Normas", value: "NBR 5410 · NR-10 · padrões da CPFL" },
        { label: "Seguro", value: "Responsabilidade civil" },
        { label: "Garantia", value: "12 meses por escrito" },
        { label: "Experiência", value: "20 anos em Campinas" },
        { label: "Google", value: "4,8 · 47 avaliações no Google" },
      ],
      note: "Dados de exemplo para esta demonstração.",
    },
    band: { alt: "Eletricista medindo com multímetro num quadro de distribuição", caption: "Medimos isolamento, aterramento e proteções antes de assinar qualquer laudo." },
    certs: {
      kicker: "Laudos e ART",
      title: "Documentação em dia, sem dor de cabeça",
      intro: "A gente avalia a sua instalação, adequa o que for preciso e entrega o laudo com ART, pronto para a CPFL, o condomínio ou a seguradora.",
      tableLabel: "Laudos e adequações elétricas",
      head: ["Serviço", "Quando você precisa", "O que entregamos", "Preço"],
      rows: [
        { name: "Laudo elétrico com ART", when: "Compra ou venda de imóvel, seguro, condomínio ou instalação antiga sem documentação", get: "Laudo técnico assinado com ART", price: "a partir de R$ 480" },
        { name: "Aumento de carga", when: "O disjuntor geral cai quando liga chuveiro, forno e ar-condicionado ao mesmo tempo", get: "Cálculo de carga, adequação e pedido à CPFL", price: "a partir de R$ 650" },
        { name: "Adequação à NBR 5410", when: "Casas antigas, lojas e instalações que nunca passaram por revisão", get: "Correções, DR, DPS e aterramento em dia", price: "a partir de R$ 1.400" },
        { name: "Preparação para vistoria", when: "Condomínios, garagens e comércios com vistoria do AVCB ou do seguro", get: "Correção das pendências antes da vistoria", price: "sob consulta" },
      ],
      note: "Preços de exemplo. Taxas da concessionária ou da ART, quando houver, aparecem separadas no orçamento.",
    },
    installs: {
      kicker: "Instalações",
      title: "O que fazemos em casas, lojas e condomínios",
      photo: [
        { img: "ele-eu-b-breakers", alt: "Disjuntores de um quadro de distribuição", title: "Quadros de distribuição", body: "Troca de quadros antigos, DR por circuito e DPS contra surtos e raios.", ref: "NBR 5410 · DR e DPS" },
        { img: "ele-eu-b-wires", alt: "Fiação de uma instalação elétrica nova", title: "Instalação nova e reformas", body: "Instalação completa de casa, apartamento ou loja, e a parte elétrica da reforma de cozinha e banheiro.", ref: "NBR 5410 · NR-10" },
        { img: "ele-b-kitchen-white", alt: "Cozinha branca com iluminação LED embutida", title: "Iluminação LED", body: "Projeto de iluminação para casas e lojas, e troca para LED nas áreas comuns de condomínios.", ref: "Menor consumo · luz melhor" },
      ],
      ev: { title: "Carregador veicular", body: "Wallbox em casa ou na vaga do seu prédio. Ajudamos com o pedido ao condomínio e entregamos a instalação documentada.", ref: "NBR 17019" },
      solar: { title: "Energia solar", body: "Placas em casas com telhado próprio, com projeto e homologação na CPFL. Consulte se o seu caso compensa.", ref: "Lei 14.300 · geração distribuída" },
      faults: { title: "Emergências", body: "Falta de energia, DR desarmando e curto-circuito. Atendimento de emergência 24 horas.", cta: "Ligar agora →" },
    },
    pages: { kicker: "Serviços em detalhe", title: "Os serviços mais pedidos" },
    process: {
      kicker: "Processo",
      title: "Do primeiro contato ao laudo, tudo por escrito",
      steps: [
        { title: "Visita e medição", body: "Avaliamos o quadro, o aterramento e o estado da fiação.", get: "Você recebe: relatório da situação" },
        { title: "Orçamento fechado", body: "Item por item, com prazos e o que cada um inclui.", get: "Você recebe: orçamento por escrito" },
        { title: "Execução conforme a NBR 5410", body: "Material com selo do Inmetro, obra limpa e tudo testado no final.", get: "Você recebe: fotos do serviço" },
        { title: "Laudo e garantia", body: "Emitimos o laudo com ART e deixamos nota fiscal e garantia de 12 meses.", get: "Você recebe: laudo, ART, nota e garantia" },
      ],
    },
    gallery: {
      title: "Serviços realizados",
      note: "Fotos de exemplo · são trocadas por obras reais",
      items: [
        { img: "ele-eu-b-panel-screw", alt: "Eletricista apertando bornes num quadro", title: "Troca de quadro", place: "Apartamento no Cambuí" },
        { img: "ele-eu-b-switchbox", alt: "Caixa de tomadas com fiação nova", title: "Troca de fiação e laudo", place: "Casa em Barão Geraldo" },
        { img: "ele-b-kitchen-dark", alt: "Cozinha preta com iluminação nova", title: "Instalação de cozinha", place: "Reforma em Valinhos" },
      ],
    },
    urgent: { title: "Ficou sem energia agora?", body: "Atendemos emergências 24 horas e passamos o valor da visita antes de sair." },
    zones: {
      kicker: "Regiões atendidas",
      title: "Campinas e Região Metropolitana",
      groups: [
        { label: "Campinas", value: "Cambuí, Taquaral, Nova Campinas, Castelo, Guanabara, Jardim Proença, Botafogo, Centro" },
        { label: "Distritos", value: "Barão Geraldo, Sousas, Joaquim Egídio, Nova Aparecida" },
        { label: "Região Metropolitana", value: "Valinhos, Vinhedo, Paulínia, Sumaré, Hortolândia, Indaiatuba" },
      ],
      other: "Outra cidade? Pergunte sem compromisso.",
    },
    faq: {
      kicker: "Perguntas frequentes",
      title: "O que nos perguntam antes de ligar",
      items: [
        { q: "O que é o laudo elétrico com ART?", a: "É um relatório técnico sobre o estado da sua instalação, assinado por um profissional habilitado. A ART (Anotação de Responsabilidade Técnica) registra quem responde pelo serviço. Condomínios, seguradoras e compradores de imóvel costumam pedir." },
        { q: "Minha casa é antiga. Preciso refazer tudo?", a: "Nem sempre. Medimos isolamento e aterramento e dizemos o que realmente precisa ser trocado. Muitas vezes basta um quadro novo com DR e alguns circuitos refeitos." },
        { q: "Quanto tempo demora o laudo?", a: "Se a instalação está em ordem, de 3 a 5 dias úteis depois da visita. Se precisar de adequação, passamos o prazo exato no orçamento." },
        { q: "Preciso de autorização do condomínio para o carregador?", a: "Sim, o condomínio precisa aprovar a instalação na sua vaga. Ajudamos com o pedido ao síndico e entregamos o projeto e a documentação conforme a NBR 17019." },
        { q: "Vocês emitem nota fiscal e dão garantia?", a: "Sim. Todo serviço sai com nota fiscal e garantia de 12 meses por escrito. Dá para pagar no Pix ou parcelar no cartão." },
      ],
    },
    contact: {
      kicker: "Contato",
      title: "Peça um orçamento sem compromisso",
      body: "Conta pra gente o que você precisa e respondemos no mesmo dia útil. Se for urgente, liga.",
      rows: { phone: "Telefone", whatsapp: "WhatsApp", waAction: "Mandar mensagem", hours: "Horário", hoursValue: "Segunda a sexta 8h–18h · Emergências 24 h", address: "Região", addressValue: "Campinas e Região Metropolitana" },
      form: {
        title: "",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        options: ["Laudo elétrico com ART", "Aumento de carga", "Quadro de distribuição", "Padrão de entrada", "Instalação nova ou reforma", "Carregador veicular", "Iluminação LED", "Pane", "Outro"],
        message: "Mensagem",
        submit: "Enviar pedido de orçamento",
        privacy: "Seus dados são usados só para responder. Ao enviar, o WhatsApp abre com a sua mensagem.",
        intro: "Olá, quero pedir um orçamento.",
      },
    },
    footer: {
      line1: "Tensão Exata Instalações Elétricas · Eletricista em Campinas",
      line2: "Laudos com ART · Campinas e Região Metropolitana",
      legalLabel: "Informações legais",
      legal: ["Termos de uso", "Política de privacidade", "Cookies"],
    },
    mbarCall: "Ligar",
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Electricista autorizado en Córdoba · Boletín eléctrico · Calibra Electricidad",
    description: "Calibra Electricidad, instalador autorizado en Córdoba: boletín eléctrico (CIE), aumento de potencia, legalizaciones, cuadros y puntos de recarga. Precio cerrado y garantía por escrito.",
    services: [
      {
        slug: "boletin-electrico",
        title: "Boletín eléctrico (CIE)",
        summary: "Certificado de Instalación Eléctrica firmado por instalador autorizado y registrado ante la Junta de Andalucía.",
        intro: "Lo necesitas para dar de alta la luz, cambiar de titular con una instalación de más de 20 años o cerrar una reforma. Revisamos tu vivienda en persona, te decimos si hay que adecuar algo y tramitamos el certificado por ti.",
        includes: [
          "Visita y revisión completa de la instalación",
          "Medición de aislamiento, tierra y protecciones",
          "Informe de lo que hay que adecuar, si hace falta",
          "Certificado firmado por instalador autorizado",
          "Registro en la plataforma de la Junta de Andalucía",
          "Copia para la distribuidora y la comercializadora",
        ],
        steps: [
          { title: "Visita y medición", body: "Revisamos cuadro, cableado y toma de tierra." },
          { title: "Presupuesto cerrado", body: "Si hay que adecuar algo, te lo detallamos partida por partida." },
          { title: "Certificado registrado", body: "Firmamos el CIE, lo registramos y te enviamos la documentación." },
        ],
        priceFrom: "desde 120 €",
        image: "ele-eu-b-safety-inspection",
        faq: [
          { q: "¿Cuánto tarda el boletín?", a: "Si la instalación está bien, de 3 a 5 días hábiles desde la visita." },
          { q: "¿Las tasas están incluidas?", a: "Las tasas de la Junta, si las hay, se indican aparte en el presupuesto para que sepas qué pagas a quién." },
          { q: "¿Qué pasa si mi instalación no cumple?", a: "Te damos un presupuesto cerrado para adecuarla. Cuando está lista, emitimos el certificado." },
        ],
      },
      {
        slug: "aumento-de-potencia",
        title: "Aumento de potencia",
        summary: "Si saltan los plomos al encender horno, aire e inducción a la vez, estudiamos tu instalación y la preparamos para más potencia.",
        intro: "Subir la potencia no es solo cambiar el contrato: la instalación tiene que soportarla. Comprobamos la sección de los cables y el cuadro, hacemos los cambios necesarios y te entregamos el certificado que pide la distribuidora.",
        includes: [
          "Estudio de la potencia que realmente necesitas",
          "Comprobación de la derivación individual y el cuadro",
          "Cambio de protecciones o cableado si hace falta",
          "Nuevo certificado (CIE) cuando lo exige la distribuidora",
          "Gestión de la solicitud con tu comercializadora",
        ],
        steps: [
          { title: "Estudio", body: "Calculamos la potencia según tus aparatos y hábitos." },
          { title: "Adecuación", body: "Cambiamos lo que haga falta para que la instalación la soporte." },
          { title: "Certificado y alta", body: "Emitimos el CIE y te ayudamos con el trámite ante la compañía." },
        ],
        priceFrom: "desde 150 €",
        image: "ele-eu-b-panel-upgrade",
        faq: [
          { q: "¿Cuánta potencia necesito?", a: "Depende de lo que uses a la vez. Con inducción, horno y aire, muchas casas necesitan entre 5,75 y 6,9 kW. Lo calculamos contigo." },
          { q: "¿Siempre hace falta boletín nuevo?", a: "No siempre. Si la potencia supera la que admite tu certificado actual, la distribuidora lo pedirá." },
          { q: "¿Sube mucho la factura?", a: "Sube el término fijo de potencia. Te ayudamos a no contratar más de la que necesitas." },
        ],
      },
    ],
  },
  en: {
    title: "Codeworthy Electric · Licensed Electrician in Denver, CO · Panel Upgrades and Permits",
    description: "Codeworthy Electric, licensed electrician in Denver: panel upgrades, electrical safety inspections, home inspection repairs and EV chargers. Permits pulled, firm price and a written warranty.",
    services: [
      {
        slug: "electrical-safety-inspection",
        title: "Electrical safety inspection",
        summary: "A full inspection of your wiring and panel, for buyers, sellers and anyone in an older home.",
        intro: "It’s the first thing to order when you buy an older house, and the fastest way to answer a home inspector’s red flags. We test every circuit, explain what we find in plain English and quote a firm price for anything that needs fixing.",
        includes: [
          "Visual inspection of the panel, wiring, outlets and fixtures",
          "Testing of breakers, GFCIs, AFCIs and grounding",
          "Each item rated as a safety hazard, a code issue or a recommendation",
          "Written report with photos within two business days",
          "A firm quote for any repairs",
          "A copy ready for your agent, buyer or insurer",
        ],
        steps: [
          { title: "Inspection and testing", body: "Usually two to three hours in a typical house." },
          { title: "Report", body: "A clear report with photos of everything we flag." },
          { title: "Repairs if needed", body: "We fix it, retest and update the report." },
        ],
        priceFrom: "from $199",
        image: "ele-us-b-safety-inspection",
        faq: [
          { q: "Will the power be off all day?", a: "No. Each circuit is off only while we test it, usually a few minutes at a time." },
          { q: "What if you find problems?", a: "We quote a firm price for each item. You choose what to fix, and we pull a permit if the repair needs one." },
          { q: "Do you inspect rentals and small businesses?", a: "Yes, plus small shops and offices. Price depends on the size and the number of circuits, so we quote first." },
        ],
      },
      {
        slug: "panel-upgrade",
        title: "Electrical panel upgrade",
        summary: "A fuse box or 100-amp panel replaced with a 200-amp panel, AFCI/GFCI breakers and surge protection, permitted and inspected.",
        intro: "If your breakers trip when the AC and the oven run together, or you’re adding an EV charger or a heat pump, your panel may be too small. We run a load calculation, coordinate with the utility, install the new panel and see it through to a passed inspection.",
        includes: [
          "Load calculation for your home and your plans",
          "Check of the service entrance, meter base and grounding",
          "New 200-amp panel with AFCI and GFCI breakers where required",
          "Whole-home surge protector",
          "Permit pulled and inspection scheduled",
          "Utility disconnect and reconnect coordinated",
        ],
        steps: [
          { title: "Load calc", body: "We add up your appliances and plans to size the panel." },
          { title: "Installation", body: "Usually one day, with the power back on by evening." },
          { title: "Inspection", body: "We meet the inspector and send you the sign-off." },
        ],
        priceFrom: "from $2,600",
        image: "ele-us-b-panel-upgrade",
        faq: [
          { q: "Will I need a new meter or service line?", a: "Not always. If your service entrance can already handle 200 amps, we only replace the panel and update the circuits." },
          { q: "Do I really need 200 amps?", a: "Most homes adding an EV charger, a heat pump or an induction range do. We run the load calculation with you." },
          { q: "Will my electric bill go up?", a: "No. You pay for the energy you use, not for the size of your panel." },
        ],
      },
    ],
  },
  pt: {
    title: "Eletricista em Campinas · Laudo elétrico com ART · Tensão Exata",
    description: "Tensão Exata Instalações Elétricas, eletricista com responsável técnico em Campinas: laudo elétrico com ART, aumento de carga, adequação à NBR 5410, quadros e carregadores veiculares. Preço fechado e garantia por escrito.",
    services: [
      {
        slug: "laudo-eletrico-com-art",
        title: "Laudo elétrico com ART",
        summary: "Laudo técnico da sua instalação, assinado por profissional habilitado e com ART registrada.",
        intro: "Condomínios, seguradoras e compradores de imóvel pedem cada vez mais o laudo elétrico. Avaliamos sua instalação pessoalmente, dizemos se precisa adequar algo e entregamos o laudo com ART.",
        includes: [
          "Visita e inspeção completa da instalação",
          "Medição de isolamento, aterramento e proteções",
          "Relatório do que precisa ser adequado, se for o caso",
          "Laudo assinado por profissional habilitado",
          "ART registrada para o serviço",
          "Cópia digital para o condomínio ou a seguradora",
        ],
        steps: [
          { title: "Visita e medição", body: "Avaliamos quadro, fiação e aterramento." },
          { title: "Orçamento fechado", body: "Se precisar adequar algo, detalhamos item por item." },
          { title: "Laudo com ART", body: "Assinamos o laudo, registramos a ART e enviamos a documentação." },
        ],
        priceFrom: "a partir de R$ 480",
        image: "ele-eu-b-safety-inspection",
        faq: [
          { q: "Quanto tempo demora o laudo?", a: "Se a instalação está em ordem, de 3 a 5 dias úteis depois da visita." },
          { q: "A taxa da ART está inclusa?", a: "A taxa da ART aparece separada no orçamento, para você saber o que paga e para quem." },
          { q: "E se a minha instalação não estiver de acordo?", a: "Passamos um orçamento fechado para a adequação. Quando estiver pronta, emitimos o laudo." },
        ],
      },
      {
        slug: "aumento-de-carga",
        title: "Aumento de carga",
        summary: "Se o disjuntor geral cai quando você liga chuveiro, forno e ar-condicionado juntos, preparamos sua instalação para mais carga.",
        intro: "Aumentar a carga não é só pedir para a CPFL: a instalação precisa aguentar. Conferimos a bitola dos fios, o quadro e o padrão de entrada, fazemos as mudanças necessárias e cuidamos do pedido junto à concessionária.",
        includes: [
          "Cálculo da carga que você realmente precisa",
          "Avaliação do padrão de entrada e do quadro",
          "Troca de disjuntores, cabos ou padrão, se necessário",
          "Projeto e documentação exigidos pela CPFL",
          "Acompanhamento do pedido até a ligação nova",
        ],
        steps: [
          { title: "Cálculo", body: "Somamos a potência dos seus aparelhos e hábitos de uso." },
          { title: "Adequação", body: "Trocamos o necessário para a instalação aguentar a nova carga." },
          { title: "Pedido e ligação", body: "Enviamos a documentação à CPFL e acompanhamos até a vistoria." },
        ],
        priceFrom: "a partir de R$ 650",
        image: "ele-eu-b-panel-upgrade",
        faq: [
          { q: "Preciso passar de monofásico para bifásico ou trifásico?", a: "Depende do que você liga ao mesmo tempo. Com chuveiro, forno elétrico e ar-condicionado, muitas casas precisam de bifásico ou trifásico. Calculamos com você." },
          { q: "Sempre precisa trocar o padrão de entrada?", a: "Nem sempre. Se o padrão atual já comporta a nova categoria de ligação, só adequamos o quadro e os circuitos." },
          { q: "A conta de luz sobe muito?", a: "O que você paga continua sendo o consumo. Muda a taxa mínima conforme o tipo de ligação; explicamos antes de pedir." },
        ],
      },
    ],
  },
};
