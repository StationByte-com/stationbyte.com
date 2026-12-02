import type { DemoCopy, DemoLang } from "../types";

/** Every visible string on the "Precio Cerrado" home page, per language. */
export type HomeCopy = {
  /** Section ids (URL fragments), written in the page's language. */
  anchors: { top: string; quote: string; promises: string; prices: string; services: string; work: string; process: string; areas: string; faq: string };
  nav: { id: string; label: string }[];
  callShort: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    callPrefix: string;
    whatsapp: string;
    years: string;
    guarantee: string;
  };
  form: {
    title: string;
    free: string;
    name: string;
    namePh: string;
    phone: string;
    phonePh: string;
    type: string;
    types: string[];
    message: string;
    messagePh: string;
    submit: string;
    note: string;
    waIntro: string;
  };
  commitments: { title: string; lead: string; items: { title: string; body: string }[] };
  prices: {
    eyebrow: string;
    title: string;
    note: string;
    cards: { image: string; alt: string; title: string; price: string; meta: string; bullets: string[] }[];
  };
  payments: {
    title: string;
    lead: string;
    steps: { pct: string; label: string }[];
    financeTitle: string;
    financeBody: string;
    financeNote: string;
  };
  services: { eyebrow: string; lead: string };
  work: {
    eyebrow: string;
    title: string;
    moreLink: string;
    before: { alt: string; caption: string };
    after: { alt: string; caption: string };
    pairNote: string;
    items: { image: string; alt: string; title: string; place: string }[];
  };
  process: { eyebrow: string; title: string; steps: { when: string; title: string; body: string }[] };
  zones: {
    eyebrow: string;
    title: string;
    lead: string;
    cityTitle: string;
    city: string[];
    townsTitle: string;
    towns: string[];
    mapLabel: string;
    /** The map: the town in the middle and the places around it (SVG coordinates, 400 × 320). */
    center: string;
    points: { cx: number; cy: number; x: number; y: number; n: string }[];
    sea: string;
    mapNote: string;
  };
  faq: { eyebrow: string; title: string; askPrefix: string; items: { q: string; a: string }[] };
  cta: { title: string; lead: string; callPrefix: string };
  footer: { about: string; contact: string; hours: string; servicesTitle: string; /** Listed under the two service pages, without a page of its own. */ other: string };
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    anchors: { top: "inicio", quote: "presupuesto", promises: "compromisos", prices: "precios", services: "servicios", work: "obras", process: "proceso", areas: "zonas", faq: "preguntas" },
    nav: [
      { id: "compromisos", label: "Compromisos" },
      { id: "precios", label: "Precios" },
      { id: "obras", label: "Obras" },
      { id: "proceso", label: "Proceso" },
      { id: "preguntas", label: "Preguntas" },
    ],
    callShort: "Llamar",
    hero: {
      eyebrow: "Reformas integrales · Cocinas · Baños",
      title: "Reformas en Valencia con precio cerrado por escrito.",
      lead: "Te damos un presupuesto partida a partida, una fecha de entrega con penalización si nos retrasamos y un solo jefe de obra que te contesta al WhatsApp. Lo que firmas es lo que pagas.",
      callPrefix: "Llamar al",
      whatsapp: "Escribir por WhatsApp",
      years: "12 años reformando en Valencia",
      guarantee: "Garantía por escrito",
    },
    form: {
      title: "Pide tu presupuesto cerrado",
      free: "Gratis y sin compromiso",
      name: "Nombre",
      namePh: "Tu nombre",
      phone: "Teléfono",
      phonePh: "600 000 000",
      type: "Tipo de obra",
      types: ["Reforma de baño", "Reforma de cocina", "Reforma integral de piso", "Reforma de local u oficina", "Otra obra"],
      message: "Cuéntanos la obra",
      messagePh: "Metros aproximados, barrio, cuándo te gustaría empezar…",
      submit: "Quiero mi presupuesto",
      note: "Te llamamos en menos de 24 h laborables para quedar en una visita. No compartimos tus datos con nadie.",
      waIntro: "Hola, quiero pedir un presupuesto cerrado.",
    },
    commitments: {
      title: "Cuatro compromisos que firmamos en el contrato.",
      lead: "Vas a pedir tres presupuestos, como debe ser. Fíjate también en qué te garantiza cada uno por escrito. Esto es lo que pone en el nuestro.",
      items: [
        { title: "Precio cerrado", body: "Presupuesto por partidas, con marcas y modelos. Si no lo has pedido tú, no aparece en la factura." },
        { title: "Plazo con penalización", body: "Fecha de inicio y de entrega en el contrato. Si nos retrasamos por causa nuestra, te descontamos una cantidad por cada día." },
        { title: "Un solo jefe de obra", body: "Una persona coordina albañil, fontanero, electricista y carpintero. Tú solo tienes un número al que llamar." },
        { title: "Obra limpia y protegida", body: "Protegemos suelos, puertas y zonas comunes de la finca, y sacamos el escombro cada día. Garantía de 2 años en mano de obra." },
      ],
    },
    prices: {
      eyebrow: "Precios orientativos",
      title: "Cuánto cuesta reformar en Valencia",
      note: "Precios orientativos, IVA incluido. El precio final, cerrado y por escrito, te lo damos después de la visita.",
      cards: [
        {
          image: "ref-a-bath-shower",
          alt: "Baño reformado con plato de ducha y mampara",
          title: "Reforma de baño",
          price: "desde 4.900 €",
          meta: "Baño de 4–5 m² · de 7 a 10 días laborables",
          bullets: ["Bañera por plato de ducha y mampara", "Alicatado, suelo y fontanería nueva", "Mueble, sanitarios y grifería"],
        },
        {
          image: "ref-a-kitchen-island",
          alt: "Cocina reformada con isla central",
          title: "Reforma de cocina",
          price: "desde 8.500 €",
          meta: "Cocina de 8–10 m² · de 2 a 3 semanas",
          bullets: ["Muebles a medida y encimera", "Fontanería y electricidad nuevas", "Alicatado, suelo e iluminación"],
        },
        {
          image: "ref-a-hero-kitchen",
          alt: "Cocina abierta al salón tras una reforma integral",
          title: "Reforma integral de piso",
          price: "desde 480 €/m²",
          meta: "Piso de 70–100 m² · de 8 a 12 semanas",
          bullets: ["Redistribución, cocina y baños", "Electricidad, fontanería y aire acondicionado", "Nos encargamos de la licencia de obra"],
        },
      ],
    },
    payments: {
      title: "Pagas según avanza la obra",
      lead: "Nunca te pedimos la obra por adelantado. El último pago llega cuando das la reforma por buena.",
      steps: [
        { pct: "20%", label: "Al firmar" },
        { pct: "50%", label: "Por hitos de obra" },
        { pct: "30%", label: "Al entregar" },
      ],
      financeTitle: "Financiación en cuotas",
      financeBody: "Si lo prefieres, puedes financiar la reforma hasta en 60 meses con una entidad financiera. Te lo explicamos en la visita, sin letra pequeña.",
      financeNote: "Sujeto a aprobación de la entidad financiera.",
    },
    services: {
      eyebrow: "Servicios",
      lead: "Todo lo que incluye cada reforma, cómo la hacemos y las dudas más habituales, explicado en su propia página.",
    },
    work: {
      eyebrow: "Obras terminadas",
      title: "Así trabajamos, de principio a fin",
      moreLink: "Pide más fotos por WhatsApp →",
      before: { alt: "Cocina durante la obra, con instalaciones nuevas a la vista", caption: "Durante · semana 1" },
      after: { alt: "La misma cocina terminada, en blanco y madera", caption: "Después · semana 3" },
      pairNote: "Cocina en Benimaclet · 9 m² · 3 semanas · sin salirnos del presupuesto. Proyecto de muestra.",
      items: [
        { image: "ref-a-kitchen-dark", alt: "Cocina en negro mate con encimera de piedra", title: "Cocina negra", place: "Campanar" },
        { image: "ref-a-bath-tub", alt: "Baño con bañera exenta", title: "Baño con bañera", place: "Ruzafa" },
        { image: "ref-a-bath-glass", alt: "Ducha con mampara de vidrio fijo", title: "Ducha de obra", place: "Mislata" },
        { image: "ref-a-open-plan-living", alt: "Cocina moderna abierta al salón", title: "Piso completo", place: "El Carmen" },
      ],
    },
    process: {
      eyebrow: "Proceso",
      title: "De la primera llamada a las llaves, en cinco pasos",
      steps: [
        { when: "Día 1", title: "Llamada o WhatsApp", body: "Nos cuentas la idea y fijamos la visita." },
        { when: "En 48 h", title: "Visita y medición", body: "Pasamos por tu casa, tomamos medidas y vemos acabados contigo." },
        { when: "En 5 días", title: "Presupuesto cerrado", body: "Por partidas, con plazos y calendario de pagos." },
        { when: "Obra", title: "Seguimiento semanal", body: "Tu jefe de obra te envía fotos y avances cada semana." },
        { when: "Entrega", title: "Revisión y garantía", body: "Repasamos juntos cada detalle y te damos la garantía firmada." },
      ],
    },
    zones: {
      eyebrow: "Zonas",
      title: "Valencia ciudad y área metropolitana",
      lead: "Solo cogemos obras a menos de 30 minutos del almacén, para que el jefe de obra pueda pasarse por tu casa cada día.",
      cityTitle: "Barrios de Valencia",
      city: ["Ruzafa", "Benimaclet", "El Carmen", "Campanar", "Patraix", "Algirós", "El Cabanyal"],
      townsTitle: "Municipios cercanos",
      towns: ["Burjassot", "Paterna", "Mislata", "Torrent", "Alboraya", "Manises", "Catarroja"],
      mapLabel: "Esquema de la zona de trabajo: Valencia en el centro y municipios a menos de 30 minutos",
      center: "Valencia",
      points: [
        { cx: 170, cy: 62, x: 180, y: 66, n: "Burjassot" },
        { cx: 98, cy: 88, x: 58, y: 76, n: "Paterna" },
        { cx: 262, cy: 70, x: 252, y: 56, n: "Alboraya" },
        { cx: 108, cy: 168, x: 48, y: 190, n: "Mislata" },
        { cx: 78, cy: 132, x: 18, y: 128, n: "Manises" },
        { cx: 120, cy: 250, x: 72, y: 276, n: "Torrent" },
        { cx: 232, cy: 268, x: 242, y: 272, n: "Catarroja" },
      ],
      sea: "MAR MEDITERRÁNEO",
      mapNote: "Esquema orientativo · radio de 30 min",
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Lo que nos preguntan antes de firmar",
      askPrefix: "¿Te queda alguna duda? Llámanos al",
      items: [
        { q: "¿El precio puede subir durante la obra?", a: "No. El presupuesto que firmas es cerrado. Solo cambia si tú decides añadir o cambiar algo, y en ese caso te pasamos el importe por escrito antes de hacerlo." },
        { q: "¿Cuánto tarda una reforma de baño, de cocina o integral?", a: "Un baño, de 7 a 10 días laborables. Una cocina, de 2 a 3 semanas. Un piso completo, de 8 a 12 semanas según los metros. La fecha exacta va en el contrato." },
        { q: "¿Necesito licencia del Ayuntamiento de Valencia?", a: "Para la mayoría de reformas basta con una declaración responsable. Nosotros preparamos y presentamos los papeles, y avisamos al administrador de tu comunidad." },
        { q: "¿Puedo seguir viviendo en casa durante la obra?", a: "En reformas de baño o cocina, sí: organizamos la obra para que tengas siempre agua y luz, y limpiamos cada día. En una reforma integral te recomendamos salir unas semanas." },
        { q: "¿Cómo se paga? ¿Puedo financiarlo?", a: "Un 20% al firmar, un 50% por hitos de obra y un 30% al terminar, siempre por transferencia y con factura con IVA. Si lo prefieres, puedes financiarlo en cuotas con una entidad financiera." },
      ],
    },
    cta: {
      title: "¿Comparando presupuestos? Pon el nuestro al lado.",
      lead: "Visita gratis en Valencia y presupuesto cerrado en 5 días. Sin compromiso.",
      callPrefix: "Llamar al",
    },
    footer: {
      about: "Reformas integrales, cocinas y baños en Valencia desde hace 12 años.",
      contact: "Contacto",
      hours: "De lunes a viernes, de 8:00 a 19:00",
      servicesTitle: "Servicios",
      other: "Reforma integral de piso",
    },
  },
  en: {
    anchors: { top: "top", quote: "estimate", promises: "promises", prices: "pricing", services: "services", work: "our-work", process: "process", areas: "service-area", faq: "faq" },
    nav: [
      { id: "promises", label: "Our promises" },
      { id: "pricing", label: "Pricing" },
      { id: "our-work", label: "Our work" },
      { id: "process", label: "Process" },
      { id: "faq", label: "FAQ" },
    ],
    callShort: "Call",
    hero: {
      eyebrow: "Kitchen remodels · Bathroom remodels · Whole-home renovations",
      title: "Austin remodeling at a fixed price, in writing.",
      lead: "You get a line-item estimate, a finish date we pay you for missing, and one project manager who actually answers your messages. The number you sign is the number you pay.",
      callPrefix: "Call",
      whatsapp: "Message us on WhatsApp",
      years: "9 years remodeling Austin homes",
      guarantee: "Licensed & insured",
    },
    form: {
      title: "Get your fixed-price estimate",
      free: "Free, no obligation",
      name: "Name",
      namePh: "Your name",
      phone: "Phone",
      phonePh: "(512) 555-0100",
      type: "Project type",
      types: ["Bathroom remodel", "Kitchen remodel", "Whole-home remodel", "Room addition", "Something else"],
      message: "Tell us about your project",
      messagePh: "Rough square footage, neighborhood, when you’d like to start…",
      submit: "Get my free estimate",
      note: "We’ll call you within one business day to set up your free in-home estimate. We never share your info.",
      waIntro: "Hi, I’d like a fixed-price estimate.",
    },
    commitments: {
      title: "Four promises we put in the contract.",
      lead: "You’re probably getting three bids. Compare what each one guarantees in writing, too. Here’s what goes in ours.",
      items: [
        { title: "A fixed price", body: "A line-item estimate with brands and model numbers. If you didn’t ask for it, it won’t show up on the invoice." },
        { title: "A deadline with teeth", body: "Start and finish dates in the contract. If we run late for reasons on our end, we credit you for every day." },
        { title: "One project manager", body: "One person runs the framers, plumber, electrician and finish carpenter. You only ever have one number to call." },
        { title: "A clean, protected jobsite", body: "Floor protection, dust barriers and a cleanup at the end of every day. A two-year warranty on all our workmanship." },
      ],
    },
    prices: {
      eyebrow: "Starting prices",
      title: "What a remodel costs in Austin",
      note: "Starting prices for typical projects, materials and labor included. Your final fixed price comes in writing after the free in-home estimate.",
      cards: [
        {
          image: "ref-a-bath-shower",
          alt: "Remodeled bathroom with a walk-in shower and glass door",
          title: "Bathroom remodel",
          price: "from $16,500",
          meta: "5×8 ft hall bath · 2 to 3 weeks",
          bullets: ["Tub-to-shower conversion with a glass door", "New tile, flooring and plumbing", "Vanity, toilet and fixtures"],
        },
        {
          image: "ref-a-kitchen-island",
          alt: "Remodeled kitchen with a center island",
          title: "Kitchen remodel",
          price: "from $42,000",
          meta: "Mid-size kitchen, about 150 sq ft · 5 to 7 weeks",
          bullets: ["Semi-custom cabinets and quartz countertops", "New electrical and plumbing, permitted", "Backsplash, flooring and lighting"],
        },
        {
          image: "ref-a-hero-kitchen",
          alt: "Kitchen opened up to the living room after a whole-home remodel",
          title: "Whole-home remodel",
          price: "from $135 per sq ft",
          meta: "1,200–2,000 sq ft home · 10 to 16 weeks",
          bullets: ["New floor plan, kitchen and bathrooms", "Electrical, plumbing and HVAC", "City of Austin permits pulled by us"],
        },
      ],
    },
    payments: {
      title: "You pay as the work gets done",
      lead: "We never ask for the whole job up front. The last payment comes after the final walkthrough, once you’re happy.",
      steps: [
        { pct: "20%", label: "At signing" },
        { pct: "50%", label: "At set milestones" },
        { pct: "30%", label: "At completion" },
      ],
      financeTitle: "Monthly payments",
      financeBody: "Rather spread it out? Finance your remodel over up to 60 months through a lending partner. We’ll walk you through it at the estimate, no fine print.",
      financeNote: "Subject to credit approval by the lender.",
    },
    services: {
      eyebrow: "Services",
      lead: "What each remodel includes, how we run it and the questions homeowners ask most, each on its own page.",
    },
    work: {
      eyebrow: "Finished projects",
      title: "How we work, start to finish",
      moreLink: "Ask for more photos on WhatsApp →",
      before: { alt: "Kitchen mid-remodel, with the new wiring and plumbing exposed", caption: "During · week 2" },
      after: { alt: "The same kitchen finished in white and wood", caption: "After · week 6" },
      pairNote: "Kitchen in Crestview · 140 sq ft · 6 weeks · came in at the contract price. Sample project.",
      items: [
        { image: "ref-a-kitchen-dark", alt: "Matte black kitchen with a stone countertop", title: "Black kitchen", place: "Mueller" },
        { image: "ref-a-bath-tub", alt: "Bathroom with a freestanding tub", title: "Primary bath", place: "Hyde Park" },
        { image: "ref-a-bath-glass", alt: "Curbless shower with a fixed glass panel", title: "Curbless shower", place: "Allandale" },
        { image: "ref-a-open-plan-living", alt: "Modern kitchen open to the living room", title: "Whole-home remodel", place: "Travis Heights" },
      ],
    },
    process: {
      eyebrow: "Process",
      title: "From the first call to the final walkthrough, in five steps",
      steps: [
        { when: "Day 1", title: "Call or message", body: "Tell us your idea and we’ll set up a visit." },
        { when: "Within 48 hours", title: "Free in-home estimate", body: "We come out, measure and go over finishes with you." },
        { when: "Within 5 days", title: "Fixed-price contract", body: "Line by line, with a schedule and payment milestones." },
        { when: "During the job", title: "Weekly updates", body: "Your project manager sends photos and progress every Friday." },
        { when: "Completion", title: "Walkthrough and warranty", body: "We go over every detail with you and hand over the signed warranty." },
      ],
    },
    zones: {
      eyebrow: "Service area",
      title: "Austin and the surrounding area",
      lead: "We stay within 30 minutes of our shop, so your project manager can stop by your job every day.",
      cityTitle: "Austin neighborhoods",
      city: ["Hyde Park", "Mueller", "Travis Heights", "Zilker", "Allandale", "Crestview", "Bouldin Creek"],
      townsTitle: "Nearby cities",
      towns: ["Round Rock", "Cedar Park", "Pflugerville", "Georgetown", "Lakeway", "Buda", "Kyle"],
      mapLabel: "Sketch of our service area: Austin in the center and nearby cities within about 30 minutes",
      center: "Austin",
      points: [
        { cx: 206, cy: 34, x: 216, y: 30, n: "Georgetown" },
        { cx: 222, cy: 70, x: 232, y: 66, n: "Round Rock" },
        { cx: 132, cy: 80, x: 58, y: 76, n: "Cedar Park" },
        { cx: 270, cy: 112, x: 246, y: 100, n: "Pflugerville" },
        { cx: 82, cy: 150, x: 28, y: 140, n: "Lakeway" },
        { cx: 178, cy: 248, x: 190, y: 252, n: "Buda" },
        { cx: 160, cy: 284, x: 172, y: 288, n: "Kyle" },
      ],
      sea: "SH 130",
      mapNote: "Rough sketch · 30-minute radius",
    },
    faq: {
      eyebrow: "FAQ",
      title: "What homeowners ask before they sign",
      askPrefix: "Still have questions? Call us at",
      items: [
        { q: "Can the price go up during the job?", a: "No. The contract price is fixed. It only changes if you decide to add or change something, and you’ll get that change order in writing, with the price, before we do the work." },
        { q: "How long does a bathroom, kitchen or whole-home remodel take?", a: "A bathroom takes 2 to 3 weeks. A kitchen, 5 to 7 weeks. A whole home, 10 to 16 weeks depending on size. The exact finish date goes in the contract." },
        { q: "Do I need a permit from the City of Austin?", a: "If the job moves walls, plumbing or electrical, yes. We pull the residential permit, schedule the city inspections and handle the HOA paperwork if your neighborhood needs it." },
        { q: "Can we live at home during the remodel?", a: "For a bathroom or kitchen, yes: we plan the job so you always have water and power, and we clean up every day. For a whole-home remodel, we’d recommend staying somewhere else for a few weeks." },
        { q: "How do payments work? Can I finance?", a: "20% at signing, 50% at set milestones and 30% at completion, by check or bank transfer and always with an invoice. You can also finance through a lending partner, subject to credit approval." },
      ],
    },
    cta: {
      title: "Comparing bids? Put ours side by side.",
      lead: "Free in-home estimates across Austin and a fixed-price contract within 5 days.",
      callPrefix: "Call",
    },
    footer: {
      about: "Kitchen, bathroom and whole-home remodels across Austin for 9 years. Licensed & insured.",
      contact: "Contact",
      hours: "Monday–Friday, 7am to 6pm",
      servicesTitle: "Services",
      other: "Whole-home remodel",
    },
  },
  pt: {
    anchors: { top: "inicio", quote: "orcamento", promises: "compromissos", prices: "precos", services: "servicos", work: "obras", process: "etapas", areas: "regioes", faq: "duvidas" },
    nav: [
      { id: "compromissos", label: "Compromissos" },
      { id: "precos", label: "Preços" },
      { id: "obras", label: "Obras" },
      { id: "etapas", label: "Etapas" },
      { id: "duvidas", label: "Dúvidas" },
    ],
    callShort: "Ligar",
    hero: {
      eyebrow: "Reforma completa · Cozinhas · Banheiros",
      title: "Reformas em Curitiba com preço fechado no contrato.",
      lead: "Você recebe um orçamento item por item, uma data de entrega com multa se a gente atrasar e um mestre de obras só seu, que responde no WhatsApp. O valor que você assina é o valor que você paga.",
      callPrefix: "Ligar para",
      whatsapp: "Chamar no WhatsApp",
      years: "11 anos reformando em Curitiba",
      guarantee: "Garantia no contrato",
    },
    form: {
      title: "Peça seu orçamento fechado",
      free: "Grátis e sem compromisso",
      name: "Nome",
      namePh: "Seu nome",
      phone: "Telefone",
      phonePh: "(41) 90000-0000",
      type: "Tipo de obra",
      types: ["Reforma de banheiro", "Reforma de cozinha", "Reforma completa de apartamento", "Reforma de sala comercial", "Outra obra"],
      message: "Conte sobre a obra",
      messagePh: "Metragem aproximada, bairro, quando você quer começar…",
      submit: "Quero meu orçamento",
      note: "A gente liga em até 1 dia útil para marcar a visita técnica. Seus dados ficam só com a gente.",
      waIntro: "Olá, quero pedir um orçamento fechado.",
    },
    commitments: {
      title: "Quatro compromissos que vão escritos no contrato.",
      lead: "Você vai pegar três orçamentos, e está certo. Compare também o que cada um garante por escrito. Isto é o que vai no nosso.",
      items: [
        { title: "Preço fechado", body: "Orçamento por item, com marca e modelo. Se você não pediu, não aparece na nota." },
        { title: "Prazo com multa", body: "Data de início e de entrega no contrato. Se o atraso for culpa nossa, você tem desconto por dia de atraso." },
        { title: "Um só mestre de obras", body: "Uma pessoa coordena pedreiro, encanador, eletricista e marceneiro. Você só tem um número para ligar." },
        { title: "Obra limpa e protegida", body: "Protegemos piso, portas e áreas comuns do prédio e tiramos o entulho todo dia, com caçamba. Garantia de 2 anos na mão de obra." },
      ],
    },
    prices: {
      eyebrow: "Preços de referência",
      title: "Quanto custa reformar em Curitiba",
      note: "Valores de referência, já com material básico. O preço final, fechado, vem por escrito depois da visita técnica.",
      cards: [
        {
          image: "ref-a-bath-shower",
          alt: "Banheiro reformado com box de vidro e piso novo",
          title: "Reforma de banheiro",
          price: "a partir de R$ 14.900",
          meta: "Banheiro de 3–5 m² · de 10 a 15 dias úteis",
          bullets: ["Troca de revestimento e piso", "Hidráulica nova e ralo linear", "Gabinete, louças e metais"],
        },
        {
          image: "ref-a-kitchen-island",
          alt: "Cozinha reformada com ilha central",
          title: "Reforma de cozinha",
          price: "a partir de R$ 24.900",
          meta: "Cozinha de 8–10 m² · de 3 a 4 semanas",
          bullets: ["Marcenaria planejada e bancada", "Elétrica e hidráulica novas", "Revestimento, piso e iluminação"],
        },
        {
          image: "ref-a-hero-kitchen",
          alt: "Cozinha integrada à sala depois de uma reforma completa",
          title: "Reforma completa de apartamento",
          price: "a partir de R$ 1.600/m²",
          meta: "Apartamento de 60–100 m² · de 8 a 12 semanas",
          bullets: ["Nova planta, cozinha e banheiros", "Elétrica, hidráulica e gesso", "Alvará e aviso ao condomínio por nossa conta"],
        },
      ],
    },
    payments: {
      title: "Você paga conforme a obra anda",
      lead: "Nunca pedimos a obra adiantada. A última parte só é paga quando você aprova a reforma pronta.",
      steps: [
        { pct: "20%", label: "Na assinatura" },
        { pct: "50%", label: "Por etapa entregue" },
        { pct: "30%", label: "Na entrega" },
      ],
      financeTitle: "Parcelamento",
      financeBody: "As etapas podem ser pagas no Pix. Se preferir, dá para parcelar a reforma em até 60 meses com uma financeira parceira. A gente explica tudo na visita, sem letra miúda.",
      financeNote: "Sujeito à análise de crédito da instituição financeira.",
    },
    services: {
      eyebrow: "Serviços",
      lead: "O que cada reforma inclui, como a gente faz e as dúvidas mais comuns, cada uma na sua própria página.",
    },
    work: {
      eyebrow: "Obras entregues",
      title: "Como trabalhamos, do começo ao fim",
      moreLink: "Peça mais fotos no WhatsApp →",
      before: { alt: "Cozinha durante a obra, com as instalações novas à vista", caption: "Durante · semana 1" },
      after: { alt: "A mesma cozinha pronta, em branco e madeira", caption: "Depois · semana 4" },
      pairNote: "Cozinha no Água Verde · 9 m² · 4 semanas · preço fechado cumprido. Projeto de exemplo.",
      items: [
        { image: "ref-a-kitchen-dark", alt: "Cozinha preta fosca com bancada de pedra", title: "Cozinha preta", place: "Batel" },
        { image: "ref-a-bath-tub", alt: "Banheiro com banheira de apoio", title: "Banheiro com banheira", place: "Cabral" },
        { image: "ref-a-bath-glass", alt: "Box com vidro fixo do chão ao teto", title: "Box de vidro", place: "Bigorrilho" },
        { image: "ref-a-open-plan-living", alt: "Cozinha moderna integrada à sala", title: "Apartamento inteiro", place: "Juvevê" },
      ],
    },
    process: {
      eyebrow: "Etapas",
      title: "Da primeira ligação à entrega das chaves, em cinco etapas",
      steps: [
        { when: "Dia 1", title: "Ligação ou WhatsApp", body: "Você conta a ideia e a gente marca a visita." },
        { when: "Em 48 h", title: "Visita técnica", body: "Vamos até sua casa, medimos tudo e vemos acabamentos com você." },
        { when: "Em 5 dias", title: "Orçamento fechado", body: "Item por item, com prazos e cronograma de pagamento." },
        { when: "Obra", title: "Relatório semanal", body: "Seu mestre de obras manda fotos e o andamento toda semana." },
        { when: "Entrega", title: "Vistoria e garantia", body: "Revisamos cada detalhe juntos e você recebe a garantia assinada." },
      ],
    },
    zones: {
      eyebrow: "Regiões",
      title: "Curitiba e Região Metropolitana",
      lead: "Atendemos até 30 minutos do nosso depósito, para o mestre de obras passar na sua obra todo dia.",
      cityTitle: "Bairros de Curitiba",
      city: ["Água Verde", "Batel", "Bigorrilho", "Cabral", "Juvevê", "Portão", "Santa Felicidade"],
      townsTitle: "Cidades vizinhas",
      towns: ["São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo", "Almirante Tamandaré", "Fazenda Rio Grande"],
      mapLabel: "Esquema da região atendida: Curitiba no centro e cidades a menos de 30 minutos",
      center: "Curitiba",
      points: [
        { cx: 170, cy: 62, x: 180, y: 66, n: "Colombo" },
        { cx: 98, cy: 88, x: 30, y: 72, n: "Alm. Tamandaré" },
        { cx: 262, cy: 98, x: 252, y: 84, n: "Pinhais" },
        { cx: 78, cy: 150, x: 6, y: 172, n: "Campo Largo" },
        { cx: 108, cy: 214, x: 34, y: 236, n: "Araucária" },
        { cx: 168, cy: 262, x: 70, y: 290, n: "Faz. Rio Grande" },
        { cx: 250, cy: 236, x: 196, y: 222, n: "S. J. dos Pinhais" },
      ],
      sea: "SERRA DO MAR",
      mapNote: "Esquema aproximado · raio de 30 min",
    },
    faq: {
      eyebrow: "Perguntas frequentes",
      title: "O que mais perguntam antes de fechar",
      askPrefix: "Ficou alguma dúvida? Ligue para",
      items: [
        { q: "O preço pode subir no meio da obra?", a: "Não. O orçamento que você assina é fechado. Ele só muda se você decidir acrescentar ou trocar algo, e nesse caso mandamos o valor por escrito antes de fazer." },
        { q: "Quanto tempo leva uma reforma de banheiro, de cozinha ou completa?", a: "Um banheiro, de 10 a 15 dias úteis. Uma cozinha, de 3 a 4 semanas. Um apartamento inteiro, de 8 a 12 semanas, conforme a metragem. A data exata vai no contrato." },
        { q: "Preciso de alvará da Prefeitura de Curitiba?", a: "Depende da obra. Para pequenas reformas costuma bastar o Alvará de Reforma Simplificada, pedido online. A gente cuida da papelada e também do plano de reforma que o síndico exige em prédio." },
        { q: "Dá para continuar morando em casa durante a obra?", a: "Na reforma de banheiro ou cozinha, sim: organizamos a obra para você nunca ficar sem água e luz, e limpamos tudo no fim do dia. Na reforma completa, recomendamos sair por algumas semanas." },
        { q: "Como funciona o pagamento? Dá para parcelar?", a: "20% na assinatura, 50% por etapa entregue e 30% na entrega, no Pix ou transferência e sempre com nota fiscal. Se preferir, dá para parcelar com uma financeira, sujeito à análise de crédito." },
      ],
    },
    cta: {
      title: "Comparando orçamentos? Coloque o nosso lado a lado.",
      lead: "Visita técnica grátis em Curitiba e orçamento fechado em 5 dias.",
      callPrefix: "Ligar para",
    },
    footer: {
      about: "Reformas completas, cozinhas e banheiros em Curitiba há 11 anos.",
      contact: "Contato",
      hours: "Segunda a sexta, das 8h às 18h",
      servicesTitle: "Serviços",
      other: "Reforma completa de apartamento",
    },
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Cota Cero Reformas · Reformas en Valencia con precio cerrado",
    description: "Cota Cero Reformas: reformas de baño, cocina y pisos completos en Valencia con presupuesto cerrado por escrito, fecha de entrega con penalización y un solo jefe de obra.",
    services: [
      {
        slug: "reforma-de-banos",
        title: "Reforma de baño",
        summary: "Cambiamos bañera por ducha, alicatado, fontanería y sanitarios, con precio cerrado y en 7 a 10 días laborables.",
        intro: "Reformamos tu baño de arriba abajo en 7 a 10 días laborables. Antes de empezar firmas un presupuesto partida a partida, con marcas y modelos, y una fecha de entrega con penalización si nos retrasamos. Un único jefe de obra coordina a todos los oficios.",
        includes: [
          "Retirada de bañera, alicatado antiguo y escombros",
          "Plato de ducha extraplano y mampara a medida",
          "Fontanería y desagües nuevos",
          "Alicatado y suelo con el material que elijas",
          "Mueble de lavabo, inodoro y grifería",
          "Limpieza final y 2 años de garantía en mano de obra",
        ],
        steps: [
          { title: "Visita y medición", body: "En 48 h vamos a tu casa, medimos y vemos acabados contigo." },
          { title: "Presupuesto cerrado", body: "En 5 días, por partidas, con fecha de inicio y de entrega." },
          { title: "Obra", body: "De 7 a 10 días laborables, con la casa protegida y limpieza diaria." },
          { title: "Entrega", body: "Revisamos juntos cada detalle y te damos la garantía firmada." },
        ],
        priceFrom: "desde 4.900 €",
        image: "ref-a-bath-subway",
        faq: [
          { q: "¿Me quedo sin baño durante la obra?", a: "Unos días, sí. Si es tu único baño, organizamos la obra para dejarte el inodoro funcionando el máximo tiempo posible y te avisamos de los días sin ducha." },
          { q: "¿Qué pasa si al levantar el suelo aparece una tubería en mal estado?", a: "La fontanería nueva ya va incluida en el precio. Si apareciera algo fuera de lo previsto, te lo enseñamos y te pasamos el importe por escrito antes de tocarlo." },
          { q: "¿Puedo elegir yo los azulejos y la grifería?", a: "Claro. Te acompañamos a la exposición o te traemos muestras, y el presupuesto recoge la marca y el modelo que elijas." },
        ],
      },
      {
        slug: "reforma-de-cocinas",
        title: "Reforma de cocina",
        summary: "Muebles a medida, encimera, instalaciones nuevas y luz, con precio cerrado y en 2 a 3 semanas.",
        intro: "Diseñamos y montamos tu cocina nueva en 2 o 3 semanas: muebles a medida, encimera, fontanería y electricidad nuevas, alicatado e iluminación. Todo va en un presupuesto cerrado por partidas, con un único jefe de obra que contesta tu WhatsApp.",
        includes: [
          "Diseño de la distribución y plano de muebles",
          "Desmontaje de la cocina antigua y retirada de escombros",
          "Fontanería y electricidad nuevas, con boletín",
          "Muebles a medida, encimera y fregadero",
          "Alicatado, suelo e iluminación",
          "Montaje de electrodomésticos y limpieza final",
        ],
        steps: [
          { title: "Visita y diseño", body: "Medimos, te proponemos distribución y elegimos acabados contigo." },
          { title: "Presupuesto cerrado", body: "En 5 días, por partidas, con calendario de obra y de pagos." },
          { title: "Obra", body: "De 2 a 3 semanas, con fotos de avance cada semana." },
          { title: "Entrega", body: "Repasamos cada cajón y cada enchufe antes del último pago." },
        ],
        priceFrom: "desde 8.500 €",
        image: "ref-a-kitchen-sage",
        faq: [
          { q: "¿Podemos tirar el tabique y abrir la cocina al salón?", a: "Muchas veces, sí. En la visita miramos si el muro es de carga; si lo es, calculamos el refuerzo y va incluido en el presupuesto." },
          { q: "¿Los electrodomésticos van incluidos?", a: "Pueden ir incluidos o puedes comprarlos tú por tu cuenta. En los dos casos, los montamos y conectamos nosotros." },
          { q: "¿Puedo seguir usando la casa durante la obra?", a: "Sí. Protegemos el resto del piso, cerramos la zona de obra y lo dejamos todo recogido cada tarde." },
        ],
      },
    ],
  },
  en: {
    title: "Ledgerline Remodeling · Fixed-price remodeling in Austin, TX",
    description: "Ledgerline Remodeling: bathroom, kitchen and whole-home remodels in Austin, TX, with a fixed written price, a finish date in the contract and one project manager from start to finish.",
    services: [
      {
        slug: "bathroom-remodel",
        title: "Bathroom remodel",
        summary: "Tub-to-shower conversions, new tile, plumbing and fixtures, at a fixed price and done in 2 to 3 weeks.",
        intro: "We remodel your bathroom top to bottom in 2 to 3 weeks. Before we start, you sign a line-item estimate with brands and model numbers, plus a finish date we credit you for missing. One project manager runs every trade, and we pull the permit.",
        includes: [
          "Demo of the old tub, tile and drywall, with haul-away",
          "Low-profile shower pan and a custom glass door",
          "New supply lines, drains and shower valve",
          "Wall and floor tile in the material you choose",
          "Vanity, toilet, fixtures and exhaust fan",
          "Final cleanup and a two-year workmanship warranty",
        ],
        steps: [
          { title: "Free in-home estimate", body: "Within 48 hours we come out, measure and go over finishes with you." },
          { title: "Fixed-price contract", body: "Within 5 days, line by line, with start and finish dates." },
          { title: "The work", body: "2 to 3 weeks, with your home protected and cleaned up every day." },
          { title: "Final walkthrough", body: "We check every detail together and hand over the signed warranty." },
        ],
        priceFrom: "from $16,500",
        image: "ref-a-bath-subway",
        faq: [
          { q: "Will I be without a bathroom during the work?", a: "For a while, yes. If it’s your only bathroom, we keep the toilet working as long as possible and tell you ahead of time which days you’ll be without a shower." },
          { q: "What if you find rotted subfloor or a leak behind the wall?", a: "It happens in older Austin homes. We show you what we found, and you get a written change order with the price before we touch anything outside the contract." },
          { q: "Can I pick my own tile and fixtures?", a: "Absolutely. We’ll meet you at the showroom or bring samples by, and the estimate lists the exact brand and model you choose." },
        ],
      },
      {
        slug: "kitchen-remodel",
        title: "Kitchen remodel",
        summary: "Cabinets, countertops, new electrical and plumbing, and lighting, at a fixed price and done in 5 to 7 weeks.",
        intro: "We design and build your new kitchen in 5 to 7 weeks: cabinets, countertops, permitted electrical and plumbing, backsplash and lighting. It all goes in one line-item, fixed-price contract, with one project manager who answers your messages.",
        includes: [
          "Layout design and a cabinet plan",
          "Demo of the old kitchen and haul-away",
          "New circuits, GFCI outlets and plumbing, permitted and inspected",
          "Cabinets, countertops and sink installed",
          "Backsplash, flooring, drywall and lighting",
          "Appliance installation and final cleanup",
        ],
        steps: [
          { title: "In-home visit and design", body: "We measure, suggest a layout and pick finishes with you." },
          { title: "Fixed-price contract", body: "Within 5 days, line by line, with a work and payment schedule." },
          { title: "The work", body: "5 to 7 weeks, with progress photos every week." },
          { title: "Final walkthrough", body: "We check every drawer and outlet before the final payment." },
        ],
        priceFrom: "from $42,000",
        image: "ref-a-kitchen-sage",
        faq: [
          { q: "Can we open the kitchen up to the living room?", a: "Often, yes. At the visit we check whether the wall is load-bearing. If it is, a structural engineer sizes the beam and we include it, and the permit, in the estimate." },
          { q: "Are appliances included?", a: "They can be, or you can buy your own. Either way, we install and hook them up." },
          { q: "Can we stay at home during the work?", a: "Yes. We seal off the work area with dust barriers, protect the rest of the house and clean up every evening. We can also set up a temporary kitchen station for you." },
        ],
      },
    ],
  },
  pt: {
    title: "Gabarito Reformas · Reformas em Curitiba com preço fechado",
    description: "Gabarito Reformas: reforma de banheiro, cozinha e apartamento completo em Curitiba, com orçamento fechado por escrito, prazo de entrega com multa e um só mestre de obras.",
    services: [
      {
        slug: "reforma-de-banheiro",
        title: "Reforma de banheiro",
        summary: "Revestimento, hidráulica, box e louças novos, com preço fechado e pronto em 10 a 15 dias úteis.",
        intro: "Reformamos seu banheiro de cima a baixo em 10 a 15 dias úteis. Antes de começar, você assina um orçamento item por item, com marca e modelo, e uma data de entrega com multa se a gente atrasar. Um único mestre de obras coordena todos os profissionais.",
        includes: [
          "Retirada do revestimento antigo e do entulho, com caçamba",
          "Impermeabilização do piso e da área do box",
          "Hidráulica nova, registro e ralo linear",
          "Revestimento e piso com o material que você escolher",
          "Box de vidro temperado, gabinete, louças e metais",
          "Limpeza final e 2 anos de garantia na mão de obra",
        ],
        steps: [
          { title: "Visita técnica", body: "Em 48 h vamos até sua casa, medimos e vemos acabamentos com você." },
          { title: "Orçamento fechado", body: "Em 5 dias, item por item, com data de início e de entrega." },
          { title: "Obra", body: "De 10 a 15 dias úteis, com a casa protegida e limpeza diária." },
          { title: "Entrega", body: "Revisamos cada detalhe juntos e você recebe a garantia assinada." },
        ],
        priceFrom: "a partir de R$ 14.900",
        image: "ref-a-bath-subway",
        faq: [
          { q: "Vou ficar sem banheiro durante a obra?", a: "Por alguns dias, sim. Se for o único banheiro da casa, organizamos a obra para manter o vaso funcionando o máximo possível e avisamos antes os dias sem chuveiro." },
          { q: "E se aparecer um cano podre quando quebrar o piso?", a: "A hidráulica nova já está no preço. Se aparecer algo fora do previsto, mostramos para você e mandamos o valor por escrito antes de mexer." },
          { q: "Posso escolher o porcelanato e os metais?", a: "Claro. A gente vai com você na loja ou leva amostras, e o orçamento traz a marca e o modelo que você escolher." },
        ],
      },
      {
        slug: "reforma-de-cozinha",
        title: "Reforma de cozinha",
        summary: "Marcenaria planejada, bancada, instalações novas e iluminação, com preço fechado e em 3 a 4 semanas.",
        intro: "Projetamos e montamos sua cozinha nova em 3 a 4 semanas: marcenaria planejada, bancada, elétrica e hidráulica, revestimento e iluminação. Tudo vai num orçamento fechado por item, com um único mestre de obras que responde seu WhatsApp.",
        includes: [
          "Projeto do layout e planta dos móveis",
          "Desmontagem da cozinha antiga e retirada do entulho",
          "Elétrica e hidráulica novas, com ponto para cooktop e coifa",
          "Marcenaria planejada, bancada e cuba",
          "Revestimento, piso e iluminação",
          "Instalação dos eletrodomésticos e limpeza final",
        ],
        steps: [
          { title: "Visita e projeto", body: "Medimos, sugerimos o layout e escolhemos acabamentos com você." },
          { title: "Orçamento fechado", body: "Em 5 dias, item por item, com cronograma de obra e de pagamento." },
          { title: "Obra", body: "De 3 a 4 semanas, com fotos do andamento toda semana." },
          { title: "Entrega", body: "Conferimos cada gaveta e cada tomada antes da última parcela." },
        ],
        priceFrom: "a partir de R$ 24.900",
        image: "ref-a-kitchen-sage",
        faq: [
          { q: "Dá para derrubar a parede e integrar a cozinha com a sala?", a: "Muitas vezes, sim. Na visita vemos se a parede é estrutural; se for, um engenheiro calcula o reforço e ele já entra no orçamento." },
          { q: "Os eletrodomésticos estão inclusos?", a: "Podem estar inclusos ou você pode comprar por conta. Nos dois casos, a gente instala e liga tudo." },
          { q: "Dá para continuar usando a casa durante a obra?", a: "Sim. Protegemos o resto do apartamento, isolamos a área da obra e deixamos tudo arrumado no fim de cada dia." },
        ],
      },
    ],
  },
};
