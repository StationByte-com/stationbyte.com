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

/** Every visible string on the "Electricista de barrio" home page. */
export type HomeCopy = {
  /** Section ids (URL anchors) in this language, keyed by section. */
  ids: Record<"inicio" | "servicios" | "recarga" | "nosotros" | "zonas" | "contacto", string>;
  nav: { href: string; label: string }[];
  navLabel: string;
  callAria: string;
  hero: {
    pill: string;
    title: string;
    lead: string;
    callNow: string;
    whatsapp: string;
    rating: string;
    licence: string;
    noObligation: string;
    imgAlt: string;
    sample: string;
    today: string;
    photo: string;
  };
  paths: { title: string; intro: string; items: { title: string; points: string[]; cta: string }[] };
  pages: { title: string; intro: string };
  ev: { kicker: string; title: string; steps: string[]; cta: string; note: string; imgAlt: string };
  led: { title: string; body: string; imgAlt: string };
  solar: { title: string; body: string; cta: string };
  owner: { kicker: string; title: string; p1: string; p2: string; imgAlt: string; points: { title: string; body: string }[] };
  gallery: { title: string; note: string; items: { img: string; alt: string }[] };
  process: { title: string; steps: { title: string; body: string }[] };
  zones: { title: string; body: string; towns: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title: string; body: string; wa: string; info: string; form: FormCopy };
  footer: { line1: string; line2: string; legalLabel: string; legal: string[] };
  mbarCall: string;
};

/** The fictional businesses behind this demo: one in Spain, one in the US and one in Brazil. Numbers are never dialed. */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Luz de Barrio",
    tagline: "Tu electricista de confianza en Málaga",
    city: "Málaga",
    phoneDisplay: "600 000 029",
    rating: 4.8,
    reviews: 113,
    years: 11,
    owner: "Nacho",
    areas: ["Málaga", "Torremolinos", "Benalmádena", "Rincón de la Victoria", "Alhaurín de la Torre", "Cártama"],
    category: "Electricista",
    hours: "Lun–Sáb 8:00–20:00 · Urgencias hasta 23:00",
    reviewSamples: [
      { name: "Carmen L.", text: "Nacho nos instaló el punto de recarga en el garaje de la comunidad y se encargó de hablar con el administrador. Muy majo y muy limpio.", when: "hace 2 semanas" },
      { name: "Javier P.", text: "Cambiamos todos los halógenos del salón y la cocina por LED. Nos aconsejó la luz cálida y se nota en la factura.", when: "hace 1 mes" },
      { name: "Elena S.", text: "Vino un sábado por la tarde porque saltaba el diferencial al poner la lavadora. Lo dejó resuelto en una hora.", when: "hace 2 meses" },
    ],
    brand: { primary: "#FF6B4A", onPrimary: "#1A2230", secondary: "#26364A", ink: "#1A2230", paper: "#F7F2EC" },
  },
  en: {
    name: "Tidelight Electric",
    tagline: "Your neighborhood electrician in San Diego",
    city: "San Diego",
    phoneDisplay: "(619) 555-0128",
    rating: 4.7,
    reviews: 26,
    years: 7,
    owner: "Danny",
    areas: ["San Diego", "Chula Vista", "La Mesa", "El Cajon", "Coronado", "National City"],
    category: "Electrician",
    hours: "Mon–Sat 8am–6pm · Emergencies until 11pm",
    reviewSamples: [
      { name: "Megan K.", text: "Danny installed our Level 2 charger in the garage in Chula Vista in half a day and helped us set up off-peak charging in the app. Super friendly and tidy.", when: "2 weeks ago" },
      { name: "Chris B.", text: "Swapped all the old can lights in our kitchen and living room for LED recessed lights. Great advice on warm vs. cool light.", when: "1 month ago" },
      { name: "Lauren T.", text: "Our bathroom GFCI tripped every time I used the hair dryer. He found a bad outlet on the same circuit and charged exactly what he quoted.", when: "2 months ago" },
    ],
    brand: { primary: "#C7361C", onPrimary: "#FFFFFF", secondary: "#2E3A4F", ink: "#1C2230", paper: "#F5F1EA" },
  },
  pt: {
    name: "Candeia Eletricistas",
    tagline: "Seu eletricista de confiança no Recife",
    city: "Recife",
    phoneDisplay: "(81) 90000-0025",
    rating: 4.7,
    reviews: 72,
    years: 9,
    owner: "Thiago",
    areas: ["Recife", "Olinda", "Jaboatão dos Guararapes", "Paulista", "Camaragibe", "São Lourenço da Mata"],
    category: "Eletricista",
    hours: "Seg–Sáb 8h–18h · Emergências 7h–23h",
    reviewSamples: [
      { name: "Aline M.", text: "Thiago instalou o carregador do carro na garagem do prédio em Boa Viagem e explicou tudo para o síndico. Super atencioso.", when: "há 2 semanas" },
      { name: "Bruno C.", text: "Trocamos toda a iluminação da sala por LED. Ele sugeriu luz quente e a conta de luz já caiu.", when: "há 1 mês" },
      { name: "Larissa N.", text: "O DR desarmava toda vez que ligava a máquina de lavar. Veio no mesmo dia e resolveu em uma hora.", when: "há 2 meses" },
    ],
    brand: { primary: "#FF7A85", onPrimary: "#17222A", secondary: "#1F3A44", ink: "#17222A", paper: "#F6F1EE" },
  },
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    ids: { inicio: "inicio", servicios: "servicios", recarga: "recarga", nosotros: "nosotros", zonas: "zonas", contacto: "contacto" },
    nav: [
      { href: "#servicios", label: "Servicios" },
      { href: "#recarga", label: "Recarga y LED" },
      { href: "#nosotros", label: "Quiénes somos" },
      { href: "#zonas", label: "Zonas" },
      { href: "#contacto", label: "Contacto" },
    ],
    navLabel: "Principal",
    callAria: "Llamar al",
    hero: {
      pill: "11 años como electricistas en Málaga",
      title: "Electricista en Málaga para tu casa: de la avería al cargador del coche",
      lead: "Somos Luz de Barrio, un equipo pequeño de Málaga. Arreglamos averías, cambiamos cuadros viejos, te hacemos el boletín y te ayudamos a pasarte al LED o a cargar el coche en casa.",
      callNow: "Llamar ahora",
      whatsapp: "Escríbenos por WhatsApp",
      rating: "4,8 · 113 reseñas en Google",
      licence: "Empresa instaladora autorizada",
      noObligation: "Presupuesto sin compromiso",
      imgAlt: "Electricista de Luz de Barrio con casco en una instalación",
      sample: "Fotos de muestra",
      today: "Averías: te atendemos hoy mismo",
      photo: "Mándanos una foto y te orientamos el precio",
    },
    paths: {
      title: "¿Qué necesitas?",
      intro: "Elige lo que más se parezca a tu caso. Sea lo que sea, el presupuesto es sin compromiso.",
      items: [
        { title: "Algo no funciona", points: ["Cortes de luz y cortocircuitos", "El diferencial salta sin parar", "Enchufes o interruptores quemados"], cta: "Llamar por una avería →" },
        { title: "Reformo o necesito papeles", points: ["Boletín eléctrico (CIE) y aumento de potencia", "Cambio de cuadro eléctrico", "Instalación nueva de piso, casa o local"], cta: "Pedir presupuesto →" },
        { title: "Quiero gastar menos", points: ["Iluminación LED en casa o comunidad", "Punto de recarga para el coche", "Autoconsumo solar (consúltanos)"], cta: "Ver cómo lo hacemos →" },
      ],
    },
    pages: { title: "Lo que más nos piden", intro: "Cada servicio tiene su página con lo que incluye, cómo trabajamos y precios orientativos." },
    ev: {
      kicker: "Punto de recarga",
      title: "Carga el coche en tu garaje, también en comunidad",
      steps: [
        "Vemos tu plaza, el contador y la distancia entre ellos.",
        "Te preparamos el aviso a la comunidad: no necesitas su votación.",
        "Instalamos el cargador según la ITC-BT-52 y te damos el certificado.",
      ],
      cta: "Presupuesto de cargador",
      note: "Desde 690 € · Te informamos de ayudas y deducciones vigentes",
      imgAlt: "Electricista conectando una línea nueva en un cuadro",
    },
    led: { title: "Iluminación LED", body: "Cambiamos tu iluminación a LED y diseñamos la luz de cocinas, salones y locales. Desde 25 € por punto de luz.", imgAlt: "Cocina con isla iluminada con LED" },
    solar: { title: "Autoconsumo solar", body: "En Málaga el sol sobra. Si tienes casa con tejado propio, te decimos si te compensan las placas y nos encargamos de la parte eléctrica y su legalización.", cta: "Consultar mi caso →" },
    owner: {
      kicker: "Quiénes somos",
      title: "Hola, soy Nacho. Llevo 11 años cuidando la luz de casas malagueñas.",
      p1: "Empecé solo con una furgoneta en El Palo. Hoy somos cinco personas y seguimos trabajando igual: llegamos a la hora, explicamos lo que vemos y no cobramos nada que no hayas aprobado antes.",
      p2: "Cuando terminamos, la instalación queda segura, probada y con sus papeles en regla.",
      imgAlt: "Técnico de Luz de Barrio trabajando subido a una escalera",
      points: [
        { title: "Instaladores autorizados", body: "Firmamos tu boletín" },
        { title: "Conforme al REBT", body: "Reglamento de Baja Tensión" },
        { title: "Garantía de 12 meses", body: "Por escrito, con factura" },
        { title: "Casa limpia al irnos", body: "Protegemos y recogemos" },
      ],
    },
    gallery: {
      title: "Algunos trabajos",
      note: "Fotos de muestra, se cambian por trabajos reales",
      items: [
        { img: "ele-eu-c-breakers", alt: "Cuadro eléctrico renovado con automáticos nuevos" },
        { img: "ele-c-kitchen-white", alt: "Cocina blanca con iluminación LED" },
        { img: "ele-eu-c-panel-test", alt: "Comprobación de un cuadro con multímetro" },
        { img: "ele-eu-c-switchbox", alt: "Caja de mecanismos con cableado nuevo" },
        { img: "ele-c-kitchen-dark", alt: "Cocina negra con luces empotradas" },
        { img: "ele-eu-c-wires", alt: "Cables preparados para una instalación nueva" },
      ],
    },
    process: {
      title: "Así trabajamos contigo",
      steps: [
        { title: "Nos cuentas qué pasa", body: "Por teléfono o WhatsApp, con una foto si puedes." },
        { title: "Pasamos a verlo", body: "Te damos el precio cerrado antes de empezar." },
        { title: "Hacemos el trabajo", body: "Con material de calidad y sin dejarte la casa patas arriba." },
        { title: "Todo en regla", body: "Factura con IVA, garantía y certificado cuando hace falta." },
      ],
    },
    zones: {
      title: "Trabajamos en Málaga y alrededores",
      body: "Málaga capital: Centro, El Palo, Pedregalejo, Teatinos, Carretera de Cádiz, Ciudad Jardín y Puerto de la Torre.",
      towns: ["Torremolinos", "Benalmádena", "Rincón de la Victoria", "Alhaurín de la Torre", "Cártama", "Churriana", "Totalán", "Almogía"],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta instalar un punto de recarga en casa?", a: "Depende sobre todo de la distancia entre tu contador y la plaza, y del cargador que elijas. Desde 690 € en una instalación sencilla. Te informamos de las ayudas o deducciones vigentes en ese momento." },
        { q: "¿Qué es el boletín eléctrico y cuándo me lo piden?", a: "Es el Certificado de Instalación Eléctrica (CIE), firmado por un instalador autorizado. Lo piden para dar de alta la luz, subir potencia o tras una reforma, y a veces al cambiar de titular si el tuyo tiene más de 20 años." },
        { q: "Me salta el diferencial, ¿qué hago?", a: "Baja todos los automáticos, sube el diferencial y ve subiéndolos uno a uno. El que lo hace saltar es el circuito con el problema. Desenchufa lo de esa zona y llámanos." },
        { q: "¿Merece la pena cambiar a LED?", a: "Las bombillas LED gastan mucho menos que las halógenas y duran bastante más. En zonas comunes de comunidades, con detectores de presencia, el cambio se nota en la factura." },
        { q: "¿Atendéis urgencias?", a: "Sí, todos los días de 8:00 a 23:00. Llama al {phone} y te decimos cuándo podemos ir y el precio de la salida." },
      ],
    },
    contact: {
      title: "Hablamos hoy mismo",
      body: "Llámanos o escríbenos por WhatsApp. Si es una avería, el teléfono es lo más rápido.",
      wa: "Escribir por WhatsApp",
      info: "Lunes a sábado, 8:00–20:00 · Málaga y alrededores",
      form: {
        title: "O pide presupuesto aquí",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        options: ["Avería", "Punto de recarga", "Iluminación LED", "Boletín o aumento de potencia", "Cuadro eléctrico", "Instalación nueva o reforma", "Autoconsumo solar", "Otro"],
        message: "Mensaje",
        submit: "Enviar mi solicitud",
        privacy: "Solo usamos tus datos para contestarte. Al enviar se abre WhatsApp con tu mensaje.",
        intro: "Hola, quiero pedir presupuesto.",
      },
    },
    footer: {
      line1: "Luz de Barrio · Tu electricista en Málaga",
      line2: "Empresa instaladora autorizada · Málaga y alrededores",
      legalLabel: "Legal",
      legal: ["Aviso legal", "Política de privacidad", "Cookies"],
    },
    mbarCall: "Llamar",
  },
  en: {
    ids: { inicio: "top", servicios: "services", recarga: "ev-and-led", nosotros: "about", zonas: "service-area", contacto: "contact" },
    nav: [
      { href: "#services", label: "Services" },
      { href: "#ev-and-led", label: "EV & LED" },
      { href: "#about", label: "About us" },
      { href: "#service-area", label: "Service area" },
      { href: "#contact", label: "Contact" },
    ],
    navLabel: "Main",
    callAria: "Call",
    hero: {
      pill: "7 years as San Diego electricians",
      title: "Your neighborhood electrician in San Diego, from a tripped breaker to an EV charger",
      lead: "We’re Tidelight, a small San Diego crew. We fix what’s broken, upgrade old panels, pull the permits and help you switch to LED or charge your car at home.",
      callNow: "Call now",
      whatsapp: "Message us on WhatsApp",
      rating: "4.7 · 26 Google reviews",
      licence: "Licensed & insured",
      noObligation: "Free estimates",
      imgAlt: "Tidelight electrician in a hard hat working on an installation",
      sample: "Sample photos",
      today: "Repairs: we can usually come today",
      photo: "Send us a photo for a ballpark price",
    },
    paths: {
      title: "What do you need?",
      intro: "Pick whichever sounds most like you. Every estimate is free, no strings attached.",
      items: [
        { title: "Something’s not working", points: ["Outages and short circuits", "A breaker or GFCI that keeps tripping", "Scorched outlets or switches"], cta: "Call about a repair →" },
        { title: "Remodeling or need a permit", points: ["Panel upgrades and new circuits", "Kitchen and bath remodel wiring", "Permits and inspections handled"], cta: "Get a free estimate →" },
        { title: "I want lower bills", points: ["LED lighting throughout the house", "A Level 2 EV charger", "Solar and battery wiring (just ask)"], cta: "See how we do it →" },
      ],
    },
    pages: { title: "What we’re asked for most", intro: "Each service has its own page with what’s included, how we work and ballpark prices." },
    ev: {
      kicker: "EV chargers",
      title: "Charge your car in the garage overnight, at the cheapest rate",
      steps: [
        "We check your panel capacity, your garage and where the charger will go.",
        "We run a dedicated 240V circuit and mount a Level 2 charger to NEC code.",
        "We pull the permit, pass the inspection and set up off-peak charging.",
      ],
      cta: "Get a charger estimate",
      note: "From $950 · We’ll tell you about any rebates available right now",
      imgAlt: "Electrician connecting a new circuit in a breaker panel",
    },
    led: { title: "LED lighting", body: "We swap old bulbs and can lights for LED and plan the lighting for kitchens, living rooms and patios. From $145 per recessed light.", imgAlt: "Kitchen island lit with LED recessed lights" },
    solar: { title: "Solar and battery wiring", body: "San Diego has sun to spare. If you own your roof, we’ll tell you honestly whether solar or a battery makes sense, then handle the panel upgrade and wiring.", cta: "Ask about my home →" },
    owner: {
      kicker: "About us",
      title: "Hi, I’m Danny. I’ve spent 7 years keeping San Diego’s lights on.",
      p1: "I started out on my own with one truck in North Park. There are four of us now and we still work the same way: we show up on time, explain what we find and never charge for anything you haven’t approved first.",
      p2: "When we leave, your wiring is safe, tested and up to code.",
      imgAlt: "Tidelight electrician working on a ladder",
      points: [
        { title: "Licensed & insured", body: "State-licensed contractor" },
        { title: "Built to NEC code", body: "Permits pulled when needed" },
        { title: "1-year warranty", body: "In writing, with an invoice" },
        { title: "Clean when we leave", body: "Drop cloths down, mess gone" },
      ],
    },
    gallery: {
      title: "A few of our jobs",
      note: "Sample photos, swapped for real jobs",
      items: [
        { img: "ele-us-c-breakers", alt: "Updated breaker panel with new breakers" },
        { img: "ele-c-kitchen-white", alt: "White kitchen with LED lighting" },
        { img: "ele-us-c-panel-test", alt: "Testing a breaker panel with a multimeter" },
        { img: "ele-us-c-switchbox", alt: "Outlet box with new wiring" },
        { img: "ele-c-kitchen-dark", alt: "Black kitchen with recessed lights" },
        { img: "ele-us-c-wires", alt: "Wire ready for a new installation" },
      ],
    },
    process: {
      title: "How we work with you",
      steps: [
        { title: "Tell us what’s up", body: "By phone or WhatsApp, with a photo if you can." },
        { title: "We come take a look", body: "You get a firm price before we start." },
        { title: "We do the work", body: "Quality parts, and your house left the way we found it." },
        { title: "Signed off and done", body: "Invoice, warranty and permit sign-off when needed." },
      ],
    },
    zones: {
      title: "We work across San Diego and nearby",
      body: "In San Diego: North Park, South Park, Hillcrest, Normal Heights, Kensington, Clairemont, Point Loma and Pacific Beach.",
      towns: ["Chula Vista", "La Mesa", "El Cajon", "Coronado", "National City", "Lemon Grove", "Spring Valley", "Santee"],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "How much does a home EV charger cost?", a: "It mostly depends on the distance from your panel to where you park and the charger you pick. From $950 for a straightforward install. We’ll tell you about any rebates available at the time." },
        { q: "Do I need a panel upgrade for an EV charger?", a: "Not always. Many homes can add a 40- or 50-amp circuit as is. We run a load calculation first, and if your panel is maxed out, we walk you through the options, including load management." },
        { q: "My GFCI or breaker keeps tripping. What should I do?", a: "Unplug everything on that circuit and reset it. If it trips again with nothing plugged in, leave it off and give us a call. Never tape a breaker on or swap in a bigger one." },
        { q: "Is switching to LED worth it?", a: "LEDs use around 80% less energy than incandescent and halogen bulbs and last far longer. In a kitchen full of recessed lights, you’ll see it on the bill." },
        { q: "Do you take emergency calls?", a: "Yes, every day from 8am to 11pm. Call {phone} and we’ll tell you when we can come and what the service call costs." },
      ],
    },
    contact: {
      title: "Let’s talk today",
      body: "Call us or message us on WhatsApp. If something’s not working, the phone is fastest.",
      wa: "Message us on WhatsApp",
      info: "Monday–Saturday, 8am–6pm · San Diego and nearby",
      form: {
        title: "Or request a free estimate here",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        options: ["Repair", "EV charger", "LED lighting", "Panel upgrade", "GFCI outlets", "Remodel or new circuits", "Solar and battery", "Other"],
        message: "Message",
        submit: "Send my request",
        privacy: "We only use your info to get back to you. Sending opens WhatsApp with your message.",
        intro: "Hi, I’d like a free estimate.",
      },
    },
    footer: {
      line1: "Tidelight Electric · Your neighborhood electrician in San Diego",
      line2: "Licensed & insured · San Diego and nearby",
      legalLabel: "Legal",
      legal: ["Terms of use", "Privacy policy", "Cookies"],
    },
    mbarCall: "Call",
  },
  pt: {
    ids: { inicio: "inicio", servicios: "servicos", recarga: "carregador", nosotros: "quem-somos", zonas: "bairros", contacto: "contato" },
    nav: [
      { href: "#servicos", label: "Serviços" },
      { href: "#carregador", label: "Carregador e LED" },
      { href: "#quem-somos", label: "Quem somos" },
      { href: "#bairros", label: "Bairros" },
      { href: "#contato", label: "Contato" },
    ],
    navLabel: "Principal",
    callAria: "Ligar para",
    hero: {
      pill: "9 anos como eletricistas no Recife",
      title: "Eletricista no Recife para a sua casa: do chuveiro queimado ao carregador do carro",
      lead: "Somos a Candeia, uma equipe pequena do Recife. Resolvemos panes, trocamos quadros, cuidamos do padrão de entrada e ajudamos você a passar para o LED ou a carregar o carro em casa.",
      callNow: "Ligar agora",
      whatsapp: "Chame no WhatsApp",
      rating: "4,7 · 72 avaliações no Google",
      licence: "Instalações conforme a NBR 5410",
      noObligation: "Orçamento sem compromisso",
      imgAlt: "Eletricista da Candeia de capacete numa instalação",
      sample: "Fotos de exemplo",
      today: "Panes: atendemos hoje mesmo",
      photo: "Mande uma foto e a gente passa uma ideia do preço",
    },
    paths: {
      title: "Do que você precisa?",
      intro: "Escolha o que mais parece com o seu caso. Em todos, o orçamento é sem compromisso.",
      items: [
        { title: "Algo parou de funcionar", points: ["Falta de energia e curto-circuito", "Chuveiro queimado ou disjuntor caindo", "Tomadas ou interruptores derretidos"], cta: "Ligar por uma pane →" },
        { title: "Vou reformar ou preciso regularizar", points: ["Padrão de entrada e aumento de carga", "Troca do quadro de distribuição", "Instalação nova de apartamento, casa ou loja"], cta: "Pedir orçamento →" },
        { title: "Quero gastar menos", points: ["Iluminação LED em casa ou no condomínio", "Carregador para carro elétrico", "Energia solar (consulte)"], cta: "Ver como fazemos →" },
      ],
    },
    pages: { title: "O que mais nos pedem", intro: "Cada serviço tem sua página com o que inclui, como trabalhamos e preços de referência." },
    ev: {
      kicker: "Carregador veicular",
      title: "Carregue o carro na garagem, também em prédio",
      steps: [
        "Vemos a sua vaga, o medidor e a distância entre eles.",
        "Preparamos o pedido para o síndico com o projeto da instalação.",
        "Instalamos o wallbox num circuito exclusivo e entregamos tudo testado.",
      ],
      cta: "Orçamento de carregador",
      note: "A partir de R$ 2.700 · Ajudamos a escolher o carregador certo para o seu carro",
      imgAlt: "Eletricista ligando um circuito novo num quadro",
    },
    led: { title: "Iluminação LED", body: "Trocamos sua iluminação para LED e planejamos a luz de cozinhas, salas e lojas. A partir de R$ 55 por ponto de luz.", imgAlt: "Cozinha com ilha iluminada com LED" },
    solar: { title: "Energia solar", body: "No Recife sol é o que não falta. Se você tem casa com telhado próprio, dizemos se as placas compensam e cuidamos da parte elétrica e da homologação na Neoenergia.", cta: "Avaliar meu caso →" },
    owner: {
      kicker: "Quem somos",
      title: "Oi, eu sou o Thiago. Há 9 anos cuido da energia das casas do Recife.",
      p1: "Comecei sozinho, com uma moto e uma caixa de ferramentas, atendendo os vizinhos na Várzea. Hoje somos quatro e continuamos do mesmo jeito: chegamos no horário, explicamos o que vemos e não cobramos nada que você não tenha aprovado antes.",
      p2: "Quando terminamos, a instalação fica segura, testada e com a documentação em dia.",
      imgAlt: "Técnico da Candeia trabalhando em cima de uma escada",
      points: [
        { title: "Equipe com NR-10", body: "Treinada em segurança elétrica" },
        { title: "Conforme a NBR 5410", body: "Norma de baixa tensão" },
        { title: "Garantia de 12 meses", body: "Por escrito, com nota fiscal" },
        { title: "Casa limpa na saída", body: "Protegemos os móveis e limpamos tudo" },
      ],
    },
    gallery: {
      title: "Alguns serviços",
      note: "Fotos de exemplo, trocadas por serviços reais",
      items: [
        { img: "ele-eu-c-breakers", alt: "Quadro de distribuição renovado com disjuntores novos" },
        { img: "ele-c-kitchen-white", alt: "Cozinha branca com iluminação LED" },
        { img: "ele-eu-c-panel-test", alt: "Teste de um quadro com multímetro" },
        { img: "ele-eu-c-switchbox", alt: "Caixa de tomadas com fiação nova" },
        { img: "ele-c-kitchen-dark", alt: "Cozinha preta com spots embutidos" },
        { img: "ele-eu-c-wires", alt: "Cabos preparados para uma instalação nova" },
      ],
    },
    process: {
      title: "Como trabalhamos com você",
      steps: [
        { title: "Você conta o que aconteceu", body: "Por telefone ou WhatsApp, com uma foto se der." },
        { title: "A gente vai até aí", body: "Avaliamos e passamos o preço fechado antes de começar." },
        { title: "Fazemos o serviço", body: "Com material certificado pelo Inmetro e sem bagunçar a sua casa." },
        { title: "Tudo certinho no final", body: "Nota fiscal, garantia e laudo quando precisa." },
      ],
    },
    zones: {
      title: "Atendemos o Recife e arredores",
      body: "No Recife: Boa Viagem, Pina, Casa Forte, Graças, Espinheiro, Madalena, Torre, Várzea e Casa Amarela.",
      towns: ["Olinda", "Jaboatão dos Guararapes", "Paulista", "Camaragibe", "São Lourenço da Mata", "Piedade", "Prazeres", "Abreu e Lima"],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "Quanto custa instalar um carregador em casa?", a: "Depende principalmente da distância entre o medidor e a vaga e do carregador que você escolher. A partir de R$ 2.700 numa instalação simples, no Pix ou parcelado no cartão. Em prédio, também ajudamos com o pedido ao condomínio." },
        { q: "Meu chuveiro vive queimando. O que pode ser?", a: "Muitas vezes o disjuntor ou o fio do chuveiro não aguentam a potência dele, e a conexão esquenta. Trocar só a resistência não resolve. Conferimos o circuito inteiro e dizemos o que precisa." },
        { q: "O disjuntor DR fica caindo. O que eu faço?", a: "Desligue todos os disjuntores, religue o DR e vá ligando um por um. O que faz o DR cair é o circuito com problema. Tire da tomada o que estiver ligado nele e chame a gente." },
        { q: "Vale a pena trocar para LED?", a: "As lâmpadas LED gastam bem menos que as fluorescentes e halógenas e duram muito mais. Em áreas comuns de condomínio, com sensor de presença, a diferença aparece na conta." },
        { q: "Vocês atendem emergência?", a: "Sim, todos os dias das 7h às 23h. Ligue para {phone} e dizemos quando conseguimos ir e quanto custa a visita." },
      ],
    },
    contact: {
      title: "Vamos conversar hoje mesmo",
      body: "Ligue ou chame no WhatsApp. Se for uma pane, o telefone é mais rápido.",
      wa: "Chamar no WhatsApp",
      info: "Segunda a sábado, 8h–18h · Recife e arredores",
      form: {
        title: "Ou peça seu orçamento aqui",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        options: ["Pane", "Chuveiro", "Carregador veicular", "Iluminação LED", "Padrão de entrada ou aumento de carga", "Quadro de distribuição", "Instalação nova ou reforma", "Energia solar", "Outro"],
        message: "Mensagem",
        submit: "Enviar meu pedido",
        privacy: "Usamos seus dados só para responder. Ao enviar, o WhatsApp abre com a sua mensagem.",
        intro: "Olá, quero pedir um orçamento.",
      },
    },
    footer: {
      line1: "Candeia Eletricistas · Seu eletricista no Recife",
      line2: "Instalações conforme a NBR 5410 · Recife e arredores",
      legalLabel: "Informações legais",
      legal: ["Termos de uso", "Política de privacidade", "Cookies"],
    },
    mbarCall: "Ligar",
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Electricista en Málaga · Puntos de recarga y LED · Luz de Barrio",
    description: "Luz de Barrio, tu electricista de barrio en Málaga: averías, cuadros, boletín, puntos de recarga para el coche e iluminación LED. Presupuesto sin compromiso.",
    services: [
      {
        slug: "punto-de-recarga",
        title: "Punto de recarga para coche eléctrico",
        summary: "Cargador en tu garaje, también en comunidad: aviso a los vecinos, instalación según la ITC-BT-52 y certificado.",
        intro: "Cargar en casa es lo más cómodo y lo más barato. Vemos tu plaza y tu contador, te preparamos el aviso a la comunidad y dejamos el cargador funcionando con su línea, sus protecciones y su certificado.",
        includes: [
          "Visita para ver la plaza, el contador y el recorrido",
          "Escrito de comunicación a la comunidad de propietarios",
          "Línea nueva desde tu contador con sus protecciones",
          "Montaje y configuración del cargador de pared",
          "Certificado de instalación según la ITC-BT-52",
          "Información sobre ayudas y deducciones vigentes",
        ],
        steps: [
          { title: "Vemos tu plaza", body: "Medimos la distancia al contador y te recomendamos el cargador." },
          { title: "Avisamos a la comunidad", body: "Te damos el escrito listo; no hace falta votación." },
          { title: "Instalamos y certificamos", body: "Dejamos el cargador funcionando y te entregamos el certificado." },
        ],
        priceFrom: "desde 690 €",
        image: "ele-eu-c-panel-screw",
        faq: [
          { q: "¿Necesito permiso de la comunidad?", a: "No. Para un cargador en tu plaza basta con comunicarlo antes a la comunidad. Te preparamos ese escrito." },
          { q: "¿Qué cargador me conviene?", a: "Para la mayoría de coches, uno de 7,4 kW es suficiente para cargar de noche. Te asesoramos según tu coche y tu potencia contratada." },
          { q: "¿Hay ayudas?", a: "Cambian a menudo. Cuando te damos presupuesto, te informamos de las ayudas o deducciones que estén vigentes." },
        ],
      },
      {
        slug: "iluminacion-led",
        title: "Iluminación LED",
        summary: "Cambio a LED y diseño de luz para cocinas, salones, locales y zonas comunes. Menos consumo y mejor luz.",
        intro: "Pasarse al LED se nota en la factura y en cómo se ve tu casa. Te proponemos dónde poner cada punto de luz, qué temperatura de color elegir y, en comunidades, cómo ahorrar con detectores de presencia.",
        includes: [
          "Visita y propuesta de iluminación por estancias",
          "Sustitución de halógenos y fluorescentes por LED",
          "Focos empotrados, tiras LED y luz bajo mueble de cocina",
          "Detectores de presencia en zonas comunes",
          "Retirada del material antiguo",
        ],
        steps: [
          { title: "Propuesta", body: "Vemos tus estancias y te proponemos la luz de cada una." },
          { title: "Instalación", body: "Cambiamos puntos de luz y mecanismos, sin obras innecesarias." },
          { title: "Ajuste final", body: "Comprobamos cada punto y recogemos todo." },
        ],
        priceFrom: "desde 25 € por punto de luz",
        image: "ele-c-kitchen-island",
        faq: [
          { q: "¿Cuánto se ahorra con LED?", a: "Una LED gasta en torno a un 80 % menos que una halógena equivalente y dura muchas más horas." },
          { q: "¿Hay que hacer obra?", a: "Casi nunca. En la mayoría de casos aprovechamos los puntos de luz existentes." },
          { q: "¿Trabajáis con comunidades?", a: "Sí. Cambiamos la iluminación de portales, escaleras y garajes, con detectores para que solo se encienda cuando hace falta." },
        ],
      },
    ],
  },
  en: {
    title: "Tidelight Electric · Electrician in San Diego, CA · EV Chargers and LED Lighting",
    description: "Tidelight Electric, your neighborhood electrician in San Diego: repairs, panel upgrades, GFCI outlets, Level 2 EV chargers and LED lighting. Free estimates, licensed & insured.",
    services: [
      {
        slug: "ev-charger-installation",
        title: "Level 2 EV charger installation",
        summary: "A Level 2 charger in your garage or driveway: load calc, a dedicated 240V circuit, permit and inspection.",
        intro: "Charging at home overnight is the cheapest and easiest way to run an electric car. We check your panel capacity, install the charger on its own 240V circuit and handle the permit and inspection for you.",
        includes: [
          "Walkthrough of your panel, garage and cable route",
          "Load calculation to confirm your panel can handle it",
          "Dedicated 240V circuit with the right breaker",
          "Level 2 charger mounted and connected (yours or one we supply)",
          "Permit pulled and inspection passed",
          "App set up with an off-peak charging schedule",
        ],
        steps: [
          { title: "Walkthrough", body: "We check your panel and agree on where the charger goes." },
          { title: "Installation", body: "Usually half a day, with minimal mess." },
          { title: "Inspection and handoff", body: "We pass the inspection, set up the app and show you how it works." },
        ],
        priceFrom: "from $950",
        image: "ele-us-c-panel-screw",
        faq: [
          { q: "Do I need a permit?", a: "Yes. A new 240V circuit needs a permit and an inspection. We take care of both." },
          { q: "Which charger should I get?", a: "A 40- or 48-amp Level 2 charger works for almost every car and home. We’ll recommend one that fits your panel and your rate plan." },
          { q: "Are there rebates?", a: "They change often. We’ll tell you what’s available when we give you your estimate." },
        ],
      },
      {
        slug: "led-lighting",
        title: "LED lighting",
        summary: "Old bulbs and can lights swapped for LED, with lighting planned for kitchens, living rooms and patios. Lower bills, better light.",
        intro: "Switching to LED shows up on your bill and in how your home looks. We suggest where each light should go, which color temperature to pick and how to add dimmers or outdoor lighting.",
        includes: [
          "A walkthrough and a room-by-room lighting plan",
          "Incandescent, halogen and fluorescent fixtures swapped for LED",
          "Recessed lights, LED strips and under-cabinet lighting",
          "Dimmers and smart switches if you want them",
          "Old fixtures hauled away",
        ],
        steps: [
          { title: "Plan", body: "We look at each room and suggest the right lighting." },
          { title: "Install", body: "We swap fixtures and switches, with no unnecessary drywall work." },
          { title: "Final check", body: "We test every light and clean up." },
        ],
        priceFrom: "from $145 per recessed light",
        image: "ele-c-kitchen-island",
        faq: [
          { q: "How much will LED save me?", a: "An LED uses around 80% less energy than a comparable incandescent or halogen bulb and lasts many times longer." },
          { q: "Will you need to cut into the ceiling?", a: "Rarely. In most homes we reuse the existing light locations, and a new recessed light only needs one small hole." },
          { q: "Can you do outdoor lighting?", a: "Yes: patio lights, path lights and landscape circuits, all with weather-rated fixtures and GFCI protection." },
        ],
      },
    ],
  },
  pt: {
    title: "Eletricista no Recife · Carregador veicular e LED · Candeia Eletricistas",
    description: "Candeia Eletricistas, seu eletricista de bairro no Recife: panes, chuveiro, quadros, padrão de entrada, carregador para carro elétrico e iluminação LED. Orçamento sem compromisso.",
    services: [
      {
        slug: "carregador-para-carro-eletrico",
        title: "Carregador para carro elétrico",
        summary: "Wallbox na sua garagem, também em prédio: pedido ao condomínio, circuito exclusivo e instalação testada.",
        intro: "Carregar em casa é o mais prático e o mais barato. Vemos a sua vaga e o medidor, preparamos o pedido para o síndico e deixamos o carregador funcionando com circuito próprio, proteções e documentação.",
        includes: [
          "Visita para ver a vaga, o medidor e o caminho dos cabos",
          "Projeto e pedido para aprovação do condomínio",
          "Circuito exclusivo a partir do seu medidor, com DR e DPS",
          "Montagem e configuração do carregador de parede",
          "Instalação conforme a NBR 17019",
          "Orientação sobre a carga disponível no seu padrão",
        ],
        steps: [
          { title: "Vemos a sua vaga", body: "Medimos a distância até o medidor e indicamos o carregador." },
          { title: "Falamos com o condomínio", body: "Entregamos o pedido pronto com o projeto para o síndico." },
          { title: "Instalamos e testamos", body: "Deixamos o carregador funcionando e explicamos como usar." },
        ],
        priceFrom: "a partir de R$ 2.700",
        image: "ele-eu-c-panel-screw",
        faq: [
          { q: "Preciso de autorização do condomínio?", a: "Sim, o condomínio precisa aprovar a instalação. Preparamos o pedido com o projeto para facilitar a aprovação." },
          { q: "Qual carregador é melhor para mim?", a: "Para a maioria dos carros, um de 7 kW basta para carregar durante a noite. Indicamos o modelo conforme o seu carro e a carga do seu padrão." },
          { q: "Meu padrão aguenta o carregador?", a: "Avaliamos na visita. Se precisar, cuidamos do aumento de carga junto à Neoenergia antes de instalar." },
        ],
      },
      {
        slug: "iluminacao-led",
        title: "Iluminação LED",
        summary: "Troca para LED e projeto de iluminação para cozinhas, salas, lojas e áreas comuns. Conta menor e luz melhor.",
        intro: "Passar para o LED aparece na conta de luz e no visual da sua casa. Sugerimos onde colocar cada ponto de luz, qual temperatura de cor escolher e, em condomínios, como economizar com sensor de presença.",
        includes: [
          "Visita e proposta de iluminação por ambiente",
          "Troca de lâmpadas fluorescentes e halógenas por LED",
          "Spots embutidos, fitas LED e luz sob armário de cozinha",
          "Sensores de presença em áreas comuns",
          "Retirada do material antigo",
        ],
        steps: [
          { title: "Proposta", body: "Vemos seus ambientes e sugerimos a luz de cada um." },
          { title: "Instalação", body: "Trocamos pontos de luz e interruptores, sem quebradeira desnecessária." },
          { title: "Ajuste final", body: "Conferimos cada ponto e deixamos tudo limpo." },
        ],
        priceFrom: "a partir de R$ 55 por ponto de luz",
        image: "ele-c-kitchen-island",
        faq: [
          { q: "Quanto se economiza com LED?", a: "Uma lâmpada LED gasta cerca de 80 % menos que uma halógena equivalente e dura muito mais horas." },
          { q: "Precisa quebrar parede ou forro?", a: "Quase nunca. Na maioria dos casos aproveitamos os pontos de luz que já existem." },
          { q: "Vocês atendem condomínios?", a: "Sim. Trocamos a iluminação de halls, escadas e garagens, com sensores para acender só quando precisa." },
        ],
      },
    ],
  },
};
