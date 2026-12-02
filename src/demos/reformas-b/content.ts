import type { DemoCopy, DemoLang } from "../types";

/** Every visible string on the "Portfolio Editorial" home page, per language. */
export type HomeCopy = {
  /** Section ids (URL fragments), written in the page's language. */
  anchors: { top: string; projects: string; services: string; method: string; reviews: string; areas: string; contact: string };
  nav: { id: string; label: string }[];
  callShort: string;
  hero: { alt: string; eyebrow: string; title: string; lead: string; callPrefix: string; quoteLink: string };
  intro: { statement: string; facts: { dt: string; dd: string }[] };
  featured: {
    title: string;
    sample: string;
    mainAlt: string;
    before: { alt: string; label: string; note: string };
    after: { alt: string; label: string; note: string };
    name: string;
    story: string;
    specs: { dt: string; dd: string }[];
    cta: string;
  };
  portfolio: { title: string; items: { image: string; alt: string; title: string; meta: string }[] };
  offer: {
    title: string;
    lead: string;
    from: string;
    rows: { title: string; body: string; price: string; image: string; alt: string }[];
    finance: string;
  };
  services: { eyebrow: string; lead: string };
  method: {
    title: string;
    lead: string;
    imageAlt: string;
    promises: { title: string; body: string }[];
    howTitle: string;
    steps: { title: string; body: string }[];
  };
  areas: { title: string; lead: string; columns: string[][] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title: string; lead: string; callPrefix: string; whatsapp: string; hours: string };
  form: {
    title: string;
    name: string;
    phone: string;
    type: string;
    types: string[];
    message: string;
    messagePh: string;
    submit: string;
    note: string;
    waIntro: string;
  };
  footer: { line: string };
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    anchors: { top: "inicio", projects: "proyectos", services: "servicios", method: "metodo", reviews: "opiniones", areas: "zonas", contact: "contacto" },
    nav: [
      { id: "proyectos", label: "Proyectos" },
      { id: "servicios", label: "Servicios" },
      { id: "metodo", label: "Método" },
      { id: "opiniones", label: "Opiniones" },
      { id: "contacto", label: "Contacto" },
    ],
    callShort: "Llamar",
    hero: {
      alt: "Cocina abierta al salón con isla y madera clara, reformada por Acebuche Reformas",
      eyebrow: "Cocinas · Baños · Reformas integrales",
      title: "Reformas en Valencia que se notan al entrar en casa.",
      lead: "Diseñamos y hacemos cocinas, baños y reformas integrales con una sola persona de contacto y el precio cerrado antes de empezar.",
      callPrefix: "Llamar ·",
      quoteLink: "o pide presupuesto por escrito",
    },
    intro: {
      statement: "Dieciocho años reformando casas en Valencia nos han enseñado que una buena reforma se juega en los detalles: la junta que no se ve, el enchufe justo donde lo necesitas, la obra que se entrega el día que se dijo.",
      facts: [
        { dt: "Experiencia", dd: "18 años" },
        { dt: "En Google", dd: "4,7 ★" },
        { dt: "Interlocutor", dd: "Uno solo" },
        { dt: "Presupuesto", dd: "Cerrado" },
      ],
    },
    featured: {
      title: "Proyecto destacado",
      sample: "Proyecto de muestra",
      mainAlt: "Cocina con isla central terminada en el proyecto de Ruzafa",
      before: { alt: "La cocina durante la obra, sin muebles y con instalaciones nuevas", label: "Antes", note: "instalaciones renovadas" },
      after: { alt: "Detalle de la cocina terminada en blanco", label: "Después", note: "entrega en plazo" },
      name: "Cocina abierta en Ruzafa",
      story: "Un piso de los sesenta con la cocina cerrada y oscura. Tiramos el tabique del salón, metimos una viga de refuerzo, llevamos el agua hasta la isla y conseguimos que la luz natural llegue hasta el fondo.",
      specs: [
        { dt: "Barrio", dd: "Ruzafa, Valencia" },
        { dt: "Superficie", dd: "22 m² cocina y salón" },
        { dt: "Duración", dd: "5 semanas" },
        { dt: "Presupuesto", dd: "Cerrado, sin extras" },
      ],
      cta: "Quiero algo parecido →",
    },
    portfolio: {
      title: "Más obras terminadas",
      items: [
        { image: "ref-b-kitchen-dark", alt: "Cocina en negro mate con encimera de piedra", title: "Cocina negra", meta: "Campanar · 3 semanas" },
        { image: "ref-b-bath-tub", alt: "Baño con bañera exenta y revestimiento claro", title: "Baño con bañera", meta: "El Carmen · 10 días" },
        { image: "ref-b-bath-shower", alt: "Ducha de obra con mampara", title: "Ducha a ras de suelo", meta: "Benimaclet" },
        { image: "ref-b-bath-glass", alt: "Baño con vidrio fijo y grifería negra", title: "Baño de cristal", meta: "Alboraya" },
        { image: "ref-b-kitchen-white-wood", alt: "Cocina blanca con madera", title: "Cocina blanca", meta: "Patraix" },
      ],
    },
    offer: {
      title: "Qué hacemos",
      lead: "Precios orientativos con IVA incluido, para que sepas desde el principio en qué cifras nos movemos. El precio final, cerrado, te lo damos por escrito después de la visita.",
      from: "desde",
      rows: [
        { title: "Cocinas", body: "Diseño, mobiliario a medida, instalaciones y montaje. De 2 a 3 semanas.", price: "8.500 €", image: "ref-b-kitchen-navy", alt: "Cocina reformada" },
        { title: "Baños", body: "Cambio de bañera por plato de ducha, alicatado, sanitarios y mueble. De 7 a 10 días.", price: "4.900 €", image: "ref-b-bath-vanity", alt: "Baño reformado" },
        { title: "Reformas integrales", body: "Redistribución, instalaciones, carpintería y acabados, con licencia gestionada. De 8 a 12 semanas.", price: "480 €/m²", image: "ref-b-worker-ladder", alt: "Operario trabajando en una reforma integral" },
      ],
      finance: "¿Prefieres pagarlo a plazos? Puedes financiarlo hasta en 60 meses con una entidad financiera, siempre sujeto a aprobación.",
    },
    services: {
      eyebrow: "Con más detalle",
      lead: "Qué incluye cada reforma, cómo la hacemos y las preguntas que nos hacen siempre.",
    },
    method: {
      title: "Lo que firmamos contigo",
      lead: "Una reforma bien hecha empieza por un contrato claro. Estas cuatro cosas van por escrito en el nuestro.",
      imageAlt: "Nuestro equipo trabajando con la obra protegida",
      promises: [
        { title: "Precio cerrado por partidas", body: "Con marcas, modelos y cantidades. Lo que firmas es lo que pagas." },
        { title: "Fecha de entrega", body: "Con penalización por cada día de retraso que dependa de nosotros." },
        { title: "Una sola persona de contacto", body: "Tu jefe de obra coordina todos los gremios y te contesta los mensajes." },
        { title: "Obra limpia y garantía", body: "Protección de suelos y zonas comunes, limpieza diaria y 2 años de garantía en mano de obra." },
      ],
      howTitle: "Cómo trabajamos",
      steps: [
        { title: "Primera conversación", body: "Por teléfono o WhatsApp. Nos cuentas qué tienes en mente y quedamos para la visita." },
        { title: "Visita y diseño", body: "Medimos, proponemos distribución y elegimos acabados contigo." },
        { title: "Presupuesto cerrado", body: "En 5 días laborables, por partidas y con calendario de obra." },
        { title: "Obra con seguimiento", body: "Fotos y avances cada semana. Pagos por hitos, nunca por adelantado." },
        { title: "Entrega y garantía", body: "Revisamos juntos cada detalle y te entregamos la garantía firmada." },
      ],
    },
    areas: {
      title: "Dónde trabajamos",
      lead: "Valencia ciudad y los pueblos de l’Horta, a menos de 30 minutos de nuestro almacén.",
      columns: [
        ["Ruzafa", "El Carmen", "Benimaclet", "Campanar"],
        ["Patraix", "Algirós", "El Cabanyal", "Burjassot"],
        ["Paterna", "Mislata", "Alboraya", "Torrent"],
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Cuánto cuesta reformar un piso completo en Valencia?", a: "Depende de los metros, del estado del piso y de los acabados. Como referencia, partimos de 480 €/m² con IVA. Después de la visita te damos un precio cerrado por partidas, sin sorpresas." },
        { q: "¿Me ayudáis con el diseño y los materiales?", a: "Sí. Te proponemos distribución y te acompañamos a elegir azulejo, encimera, grifería y carpintería con proveedores de Valencia." },
        { q: "¿Quién se encarga de la licencia de obra?", a: "Nosotros. Preparamos la declaración responsable o la licencia que pida el Ayuntamiento, pedimos el permiso del contenedor y avisamos a la comunidad de vecinos." },
        { q: "¿Qué pasa si la obra se retrasa?", a: "La fecha de entrega va en el contrato, con una penalización por día si el retraso es culpa nuestra. Si surge algo imprevisto, te lo contamos ese mismo día." },
        { q: "¿Se puede financiar la reforma?", a: "Sí, hasta en 60 meses a través de entidad financiera, sujeto a aprobación. Si pagas tú, lo haces por hitos de obra y el último pago al terminar." },
      ],
    },
    contact: {
      title: "Hablemos de tu casa.",
      lead: "La visita en Valencia es gratis y sin compromiso. En 5 días laborables tienes tu presupuesto cerrado por escrito.",
      callPrefix: "Llamar al",
      whatsapp: "Escribir por WhatsApp",
      hours: "De lunes a viernes, de 8:00 a 19:00",
    },
    form: {
      title: "Solicita tu presupuesto",
      name: "Nombre",
      phone: "Teléfono",
      type: "Tipo de obra",
      types: ["Cocina", "Baño", "Reforma integral", "Otra obra"],
      message: "Mensaje",
      messagePh: "Barrio, metros aproximados, qué te gustaría cambiar…",
      submit: "Enviar solicitud",
      note: "Te respondemos en 24 h laborables. Solo usaremos tus datos para contestarte.",
      waIntro: "Hola, quiero solicitar un presupuesto.",
    },
    footer: { line: "Cocinas, baños y reformas integrales en Valencia" },
  },
  en: {
    anchors: { top: "top", projects: "projects", services: "services", method: "our-process", reviews: "reviews", areas: "service-area", contact: "contact" },
    nav: [
      { id: "projects", label: "Projects" },
      { id: "services", label: "Services" },
      { id: "our-process", label: "Our process" },
      { id: "reviews", label: "Reviews" },
      { id: "contact", label: "Contact" },
    ],
    callShort: "Call",
    hero: {
      alt: "Open kitchen with an island and pale wood, renovated by Tabby & Pine",
      eyebrow: "Kitchens · Bathrooms · Historic home renovations",
      title: "Charleston renovations you feel the moment you walk in.",
      lead: "We’re a design-build firm: we design and build kitchens, bathrooms and whole-home renovations, with one point of contact and a fixed price agreed before we start.",
      callPrefix: "Call ·",
      quoteLink: "or request a written estimate",
    },
    intro: {
      statement: "Seventeen years in Charleston’s old houses, from single houses South of Broad to 1950s ranches in West Ashley, have taught us that a good renovation comes down to the details: the seam nobody sees, the outlet right where you need it, the keys handed back on the day we promised.",
      facts: [
        { dt: "Experience", dd: "17 years" },
        { dt: "On Google", dd: "5.0 ★" },
        { dt: "Contact", dd: "Just one" },
        { dt: "Estimate", dd: "Fixed" },
      ],
    },
    featured: {
      title: "Featured project",
      sample: "Sample project",
      mainAlt: "Finished kitchen with a center island in the Harleston Village project",
      before: { alt: "The kitchen mid-renovation, gutted, with new wiring and plumbing roughed in", label: "Before", note: "new wiring and plumbing" },
      after: { alt: "Detail of the finished white kitchen", label: "After", note: "finished on schedule" },
      name: "Piazza-side kitchen in Harleston Village",
      story: "A Charleston single house with a dark, closed-off 1970s kitchen. We opened it to the dining room with an engineered beam, moved the sink to the island, saved the heart pine floors and let the light from the piazza reach all the way back.",
      specs: [
        { dt: "Neighborhood", dd: "Harleston Village, Charleston" },
        { dt: "Size", dd: "260 sq ft kitchen and dining room" },
        { dt: "Timeline", dd: "8 weeks" },
        { dt: "Budget", dd: "Fixed, no change orders" },
      ],
      cta: "I want something like this →",
    },
    portfolio: {
      title: "More finished projects",
      items: [
        { image: "ref-b-kitchen-dark", alt: "Matte black kitchen with a stone countertop", title: "Black kitchen", meta: "Wagener Terrace · 6 weeks" },
        { image: "ref-b-bath-tub", alt: "Bathroom with a freestanding tub and pale walls", title: "Primary bath", meta: "Mount Pleasant · 3 weeks" },
        { image: "ref-b-bath-shower", alt: "Tiled walk-in shower with a glass door", title: "Curbless shower", meta: "James Island" },
        { image: "ref-b-bath-glass", alt: "Bathroom with a fixed glass panel and matte black fixtures", title: "Glass-walled bath", meta: "Daniel Island" },
        { image: "ref-b-kitchen-white-wood", alt: "White kitchen with wood accents", title: "White kitchen", meta: "Hampton Park" },
      ],
    },
    offer: {
      title: "What we do",
      lead: "Starting prices, so you know the range we work in from the very first minute. Your final fixed price comes in writing after the design consultation.",
      from: "from",
      rows: [
        { title: "Kitchens", body: "Design, custom cabinetry, electrical, plumbing and installation. 6 to 8 weeks.", price: "$58,000", image: "ref-b-kitchen-navy", alt: "Renovated kitchen" },
        { title: "Bathrooms", body: "Tub or walk-in shower, tile, fixtures and vanity. 3 to 4 weeks.", price: "$28,000", image: "ref-b-bath-vanity", alt: "Renovated bathroom" },
        { title: "Whole-home renovations", body: "New floor plan, systems, millwork and finishes, with permits and historic review handled for you. 12 to 20 weeks.", price: "$185 per sq ft", image: "ref-b-worker-ladder", alt: "Carpenter at work on a whole-home renovation" },
      ],
      finance: "Rather pay over time? Financing over up to 60 months is available through a lending partner, subject to credit approval.",
    },
    services: {
      eyebrow: "In more detail",
      lead: "What each renovation includes, how we go about it and the questions we always get.",
    },
    method: {
      title: "What we sign with you",
      lead: "A well-run renovation starts with a clear contract. These four things go in writing in ours.",
      imageAlt: "Our crew at work with the house protected",
      promises: [
        { title: "A fixed, line-item price", body: "With brands, models and quantities. The number you sign is the number you pay." },
        { title: "A finish date", body: "With a daily credit for any delay that’s on us." },
        { title: "One point of contact", body: "Your project lead runs every trade and answers your messages." },
        { title: "A clean site and a warranty", body: "Floors and stairs protected, cleanup every day and a two-year warranty on workmanship. Licensed & insured." },
      ],
      howTitle: "How we work",
      steps: [
        { title: "First conversation", body: "By phone or WhatsApp. Tell us what you have in mind and we’ll set up a consultation." },
        { title: "Consultation and design", body: "We measure, draw up a layout and choose finishes with you." },
        { title: "Fixed-price estimate", body: "Within 5 business days, line by line, with a schedule." },
        { title: "Construction with updates", body: "Photos and progress every week. Payments by milestone, never up front." },
        { title: "Walkthrough and warranty", body: "We go over every detail together and hand over your signed warranty." },
      ],
    },
    areas: {
      title: "Where we work",
      lead: "The Charleston peninsula and the Lowcountry around it, all within 30 minutes of our shop.",
      columns: [
        ["South of Broad", "Harleston Village", "Ansonborough", "Wagener Terrace"],
        ["Radcliffeborough", "Hampton Park", "West Ashley", "James Island"],
        ["Mount Pleasant", "Daniel Island", "Johns Island", "Summerville"],
      ],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "How much does a whole-home renovation cost in Charleston?", a: "It depends on the size, the condition and the finishes. As a guide, our projects start around $185 per sq ft. After the consultation we give you a fixed, line-item price with no surprises." },
        { q: "Will you help with the design and materials?", a: "Yes. We draw up the layout and go with you to choose tile, countertops, fixtures and millwork from showrooms and makers around the Lowcountry." },
        { q: "My house is in the historic district. Can you still work on it?", a: "Yes, most of our work is in older homes. We prepare the Board of Architectural Review application with your architect for any exterior changes, pull the city permits and use materials that suit an old house." },
        { q: "What happens if the job runs late?", a: "The finish date is in the contract, with a daily credit if the delay is on us. If something unexpected comes up, you hear about it the same day." },
        { q: "Can I finance my renovation?", a: "Yes, over up to 60 months through a lending partner, subject to credit approval. If you pay directly, it’s by milestone, with the final payment at completion." },
      ],
    },
    contact: {
      title: "Let’s talk about your home.",
      lead: "The design consultation is free. Within 5 business days you’ll have your fixed-price estimate in writing.",
      callPrefix: "Call",
      whatsapp: "Message us on WhatsApp",
      hours: "Monday–Friday, 7:30am to 5pm",
    },
    form: {
      title: "Request your estimate",
      name: "Name",
      phone: "Phone",
      type: "Project type",
      types: ["Kitchen", "Bathroom", "Whole-home renovation", "Something else"],
      message: "Message",
      messagePh: "Neighborhood, rough square footage, what you’d like to change…",
      submit: "Send request",
      note: "We reply within one business day. We only use your info to get back to you.",
      waIntro: "Hi, I’d like to request an estimate.",
    },
    footer: { line: "Design-build kitchens, bathrooms and whole-home renovations in Charleston, SC · Licensed & insured" },
  },
  pt: {
    anchors: { top: "inicio", projects: "projetos", services: "servicos", method: "metodo", reviews: "avaliacoes", areas: "regioes", contact: "contato" },
    nav: [
      { id: "projetos", label: "Projetos" },
      { id: "servicos", label: "Serviços" },
      { id: "metodo", label: "Método" },
      { id: "avaliacoes", label: "Avaliações" },
      { id: "contato", label: "Contato" },
    ],
    callShort: "Ligar",
    hero: {
      alt: "Cozinha integrada à sala com ilha e madeira clara, reformada pela Garapuvu Reformas",
      eyebrow: "Cozinhas · Banheiros · Reformas completas",
      title: "Reformas em Florianópolis que você sente logo ao abrir a porta.",
      lead: "Projetamos e executamos cozinhas, banheiros e reformas completas, com um responsável só e o preço fechado antes de começar.",
      callPrefix: "Ligar ·",
      quoteLink: "ou peça um orçamento por escrito",
    },
    intro: {
      statement: "Quinze anos reformando casas na Ilha nos ensinaram que uma boa reforma se decide nos detalhes: o rejunte que ninguém vê, a tomada no lugar certo, a obra entregue no dia combinado. E, perto do mar, a impermeabilização que aguenta a maresia.",
      facts: [
        { dt: "Experiência", dd: "15 anos" },
        { dt: "No Google", dd: "4,9 ★" },
        { dt: "Responsável", dd: "Um só" },
        { dt: "Orçamento", dd: "Fechado" },
      ],
    },
    featured: {
      title: "Projeto em destaque",
      sample: "Projeto de exemplo",
      mainAlt: "Cozinha com ilha central pronta no projeto de Santo Antônio de Lisboa",
      before: { alt: "A cozinha durante a obra, sem móveis e com as instalações novas", label: "Antes", note: "instalações refeitas" },
      after: { alt: "Detalhe da cozinha pronta em branco", label: "Depois", note: "entregue no prazo" },
      name: "Cozinha aberta em Santo Antônio de Lisboa",
      story: "Uma casa dos anos oitenta com a cozinha fechada e escura, de costas para o mar. Abrimos a parede para a sala com viga de reforço, levamos a cuba para a ilha e trouxemos a luz da baía até o fundo.",
      specs: [
        { dt: "Bairro", dd: "Santo Antônio de Lisboa" },
        { dt: "Área", dd: "24 m² cozinha e sala" },
        { dt: "Duração", dd: "6 semanas" },
        { dt: "Orçamento", dd: "Fechado, sem extras" },
      ],
      cta: "Quero algo parecido →",
    },
    portfolio: {
      title: "Mais obras entregues",
      items: [
        { image: "ref-b-kitchen-dark", alt: "Cozinha preta fosca com bancada de pedra", title: "Cozinha preta", meta: "Lagoa da Conceição · 4 semanas" },
        { image: "ref-b-bath-tub", alt: "Banheiro com banheira de apoio e revestimento claro", title: "Banheiro com banheira", meta: "Jurerê · 2 semanas" },
        { image: "ref-b-bath-shower", alt: "Box com piso nivelado e vidro", title: "Box sem degrau", meta: "Itacorubi" },
        { image: "ref-b-bath-glass", alt: "Banheiro com vidro fixo e metais pretos", title: "Banheiro de vidro", meta: "Campeche" },
        { image: "ref-b-kitchen-white-wood", alt: "Cozinha branca com madeira", title: "Cozinha branca", meta: "Coqueiros" },
      ],
    },
    offer: {
      title: "O que fazemos",
      lead: "Valores de referência, para você saber desde o começo em que faixa a gente trabalha. O preço final, fechado, vem por escrito depois da visita.",
      from: "a partir de",
      rows: [
        { title: "Cozinhas", body: "Projeto, marcenaria planejada, instalações e montagem. De 3 a 4 semanas.", price: "R$ 28.000", image: "ref-b-kitchen-navy", alt: "Cozinha reformada" },
        { title: "Banheiros", body: "Troca de revestimento, impermeabilização, box, louças e gabinete. De 2 a 3 semanas.", price: "R$ 16.500", image: "ref-b-bath-vanity", alt: "Banheiro reformado" },
        { title: "Reformas completas", body: "Nova planta, instalações, marcenaria e acabamentos, com alvará por nossa conta. De 10 a 14 semanas.", price: "R$ 1.800/m²", image: "ref-b-worker-ladder", alt: "Profissional trabalhando numa reforma completa" },
      ],
      finance: "Prefere parcelar? Dá para financiar em até 60 meses com uma financeira parceira, sujeito à análise de crédito. As etapas também podem ser pagas no Pix.",
    },
    services: {
      eyebrow: "Com mais detalhe",
      lead: "O que cada reforma inclui, como a gente faz e as perguntas que sempre aparecem.",
    },
    method: {
      title: "O que assinamos com você",
      lead: "Uma reforma bem feita começa por um contrato claro. Estas quatro coisas vão por escrito no nosso.",
      imageAlt: "Nossa equipe trabalhando com a obra protegida",
      promises: [
        { title: "Preço fechado por item", body: "Com marca, modelo e quantidade. O valor que você assina é o valor que você paga." },
        { title: "Data de entrega", body: "Com multa por dia de atraso, se o atraso for culpa nossa." },
        { title: "Um só responsável", body: "Seu mestre de obras coordena todos os profissionais e responde suas mensagens." },
        { title: "Obra limpa e garantia", body: "Proteção de piso e áreas comuns, limpeza diária e 2 anos de garantia na mão de obra." },
      ],
      howTitle: "Como trabalhamos",
      steps: [
        { title: "Primeira conversa", body: "Por telefone ou WhatsApp. Você conta o que quer e a gente marca a visita." },
        { title: "Visita e projeto", body: "Medimos, sugerimos o layout e escolhemos acabamentos com você." },
        { title: "Orçamento fechado", body: "Em 5 dias úteis, item por item e com cronograma de obra." },
        { title: "Obra acompanhada", body: "Fotos e andamento toda semana. Pagamento por etapa, nunca adiantado." },
        { title: "Entrega e garantia", body: "Revisamos cada detalhe juntos e entregamos a garantia assinada." },
      ],
    },
    areas: {
      title: "Onde atendemos",
      lead: "A Ilha, o Continente e as cidades vizinhas, a menos de 40 minutos do nosso depósito.",
      columns: [
        ["Lagoa da Conceição", "Santo Antônio de Lisboa", "Jurerê", "Campeche"],
        ["Itacorubi", "Trindade", "Coqueiros", "Centro"],
        ["São José", "Palhoça", "Biguaçu", "Santo Amaro da Imperatriz"],
      ],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "Quanto custa reformar um apartamento inteiro em Florianópolis?", a: "Depende da metragem, do estado do imóvel e dos acabamentos. Como referência, partimos de R$ 1.800/m². Depois da visita você recebe um preço fechado por item, sem surpresas." },
        { q: "Vocês ajudam com o projeto e os materiais?", a: "Sim. Sugerimos o layout e vamos com você escolher porcelanato, bancada, metais e marcenaria com fornecedores da Grande Florianópolis." },
        { q: "Quem cuida do alvará e do condomínio?", a: "A gente. Preparamos o pedido na Prefeitura quando a obra exige, o plano de reforma para o síndico e o aviso aos vizinhos." },
        { q: "E se a obra atrasar?", a: "A data de entrega vai no contrato, com multa diária se o atraso for culpa nossa. Se surgir um imprevisto, você fica sabendo no mesmo dia." },
        { q: "Dá para financiar a reforma?", a: "Sim, em até 60 meses com uma financeira, sujeito à análise de crédito. Se você pagar direto, é por etapa da obra, no Pix ou transferência, com a última parte na entrega." },
      ],
    },
    contact: {
      title: "Vamos conversar sobre sua casa.",
      lead: "A visita na Grande Florianópolis é gratuita. Em 5 dias úteis você tem o orçamento fechado por escrito.",
      callPrefix: "Ligar para",
      whatsapp: "Chamar no WhatsApp",
      hours: "Segunda a sexta, das 8h às 18h",
    },
    form: {
      title: "Peça seu orçamento",
      name: "Nome",
      phone: "Telefone",
      type: "Tipo de obra",
      types: ["Cozinha", "Banheiro", "Reforma completa", "Outra obra"],
      message: "Mensagem",
      messagePh: "Bairro, metragem aproximada, o que você quer mudar…",
      submit: "Enviar pedido",
      note: "Respondemos em até 1 dia útil. Só usamos seus dados para responder.",
      waIntro: "Olá, quero pedir um orçamento.",
    },
    footer: { line: "Cozinhas, banheiros e reformas completas em Florianópolis" },
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Acebuche Reformas · Cocinas, baños y reformas integrales en Valencia",
    description: "Acebuche Reformas diseña y construye cocinas, baños y pisos completos en Valencia con un solo interlocutor y un precio cerrado antes de empezar.",
    services: [
      {
        slug: "reforma-de-cocinas",
        title: "Reforma de cocina",
        summary: "Diseño, muebles a medida, instalaciones y montaje, con precio cerrado y en 2 a 3 semanas.",
        intro: "Una cocina nueva se diseña antes de construirse. Te proponemos distribución, elegimos contigo materiales y acabados con proveedores de Valencia y la montamos en 2 a 3 semanas, con un solo interlocutor y un precio cerrado por partidas.",
        includes: [
          "Propuesta de distribución y plano de muebles",
          "Acompañamiento para elegir encimera, frentes y grifería",
          "Fontanería, electricidad y salida de humos nuevas",
          "Mobiliario a medida y encimera",
          "Alicatado, suelo e iluminación",
          "Montaje de electrodomésticos y limpieza final",
        ],
        steps: [
          { title: "Visita y diseño", body: "Medimos y te proponemos la distribución que mejor aprovecha la luz y el espacio." },
          { title: "Presupuesto cerrado", body: "En 5 días laborables, por partidas y con calendario de obra." },
          { title: "Obra con seguimiento", body: "Fotos y avances cada semana; pagos por hitos." },
          { title: "Entrega", body: "Revisamos juntos cada detalle y te entregamos la garantía firmada." },
        ],
        priceFrom: "desde 8.500 €",
        image: "ref-b-kitchen-install",
        faq: [
          { q: "¿Podéis abrir la cocina al salón?", a: "En muchos pisos sí. Si el tabique es de carga, calculamos el refuerzo con viga y lo incluimos en el presupuesto, como hicimos en Ruzafa." },
          { q: "¿Trabajáis con alguna marca de muebles en concreto?", a: "Trabajamos con carpinteros y fabricantes de aquí, de Valencia. Te enseñamos acabados en exposición y elegimos lo que encaja con tu presupuesto." },
          { q: "¿Cuánto tiempo estaré sin cocina?", a: "Entre 2 y 3 semanas. Te avisamos de las fechas exactas antes de empezar para que puedas organizarte." },
        ],
      },
      {
        slug: "reforma-integral",
        title: "Reforma integral",
        summary: "Redistribución, instalaciones, carpintería y acabados de todo el piso, con licencia gestionada y precio cerrado.",
        intro: "Hacemos reformas integrales de pisos en Valencia: nueva distribución, instalaciones nuevas desde cero, carpintería y acabados. Nos encargamos de la licencia y de avisar a la comunidad, y la fecha de entrega va en el contrato con penalización si nos retrasamos.",
        includes: [
          "Proyecto de distribución y elección de acabados",
          "Licencia o declaración responsable y aviso a la comunidad",
          "Demolición, retirada de escombros y contenedor",
          "Electricidad con boletín, fontanería y aire acondicionado nuevos",
          "Cocina, baños, carpintería y suelos",
          "Pintura, limpieza final y 2 años de garantía",
        ],
        steps: [
          { title: "Primera conversación", body: "Nos cuentas qué quieres y concertamos una visita gratuita." },
          { title: "Proyecto y presupuesto", body: "Distribución, acabados y precio cerrado por partidas en 5 días laborables." },
          { title: "Obra", body: "De 8 a 12 semanas, con fotos cada semana y un solo jefe de obra." },
          { title: "Entrega y garantía", body: "Repaso final contigo y garantía firmada." },
        ],
        priceFrom: "desde 480 €/m²",
        image: "ref-b-whole-home-framing",
        faq: [
          { q: "¿Tengo que salir de casa durante la obra?", a: "En una reforma integral, sí lo recomendamos: son de 8 a 12 semanas sin agua ni luz en algunos momentos. Te damos el calendario para que puedas organizarte." },
          { q: "¿Qué incluye el precio por metro cuadrado?", a: "Es un precio orientativo, con IVA. El presupuesto final detalla cada partida, con marcas y modelos, y es cerrado." },
          { q: "¿Cómo se paga una reforma integral?", a: "Por hitos de obra, nunca por adelantado, y el último pago al terminar. También puedes financiarla hasta en 60 meses a través de entidad financiera." },
        ],
      },
    ],
  },
  en: {
    title: "Tabby & Pine · Kitchen, bath and whole-home renovations in Charleston, SC",
    description: "Tabby & Pine designs and builds kitchens, bathrooms and whole-home renovations in Charleston, SC, with one point of contact and a fixed price agreed before we start.",
    services: [
      {
        slug: "kitchen-remodel",
        title: "Kitchen remodel",
        summary: "Design, custom cabinetry, electrical, plumbing and installation, at a fixed price and done in 6 to 8 weeks.",
        intro: "A great kitchen is designed before it’s built. We draw up the layout, choose materials and finishes with you from Lowcountry showrooms and makers, and build it in 6 to 8 weeks, with one point of contact and a fixed, line-item price.",
        includes: [
          "Layout design and a cabinet plan",
          "Help choosing countertops, cabinet fronts and fixtures",
          "New electrical, plumbing and a vented range hood, permitted",
          "Custom or semi-custom cabinetry and countertops",
          "Backsplash, flooring and lighting",
          "Appliance installation and a final cleanup",
        ],
        steps: [
          { title: "Consultation and design", body: "We measure and draw up the layout that makes the most of the light and space." },
          { title: "Fixed-price estimate", body: "Within 5 business days, line by line, with a schedule." },
          { title: "Construction with updates", body: "Photos and progress every week; payments by milestone." },
          { title: "Walkthrough", body: "We go over every detail together and hand over your signed warranty." },
        ],
        priceFrom: "from $58,000",
        image: "ref-b-kitchen-install",
        faq: [
          { q: "Can you open the kitchen up to the next room?", a: "In many homes, yes. If the wall is load-bearing, a structural engineer sizes the beam and we include it, and the permit, in the estimate, as we did in Harleston Village." },
          { q: "Do you work with a particular cabinet maker?", a: "We work with cabinet shops and millworkers around Charleston. We’ll show you finishes in person and pick what fits your budget." },
          { q: "How long will I be without a kitchen?", a: "Between 6 and 8 weeks. You get the exact dates before we start, and we can set up a temporary sink and cooktop if you need one." },
        ],
      },
      {
        slug: "whole-home-renovation",
        title: "Whole-home renovation",
        summary: "A new floor plan, systems, millwork and finishes throughout the house, with permits handled and a fixed price.",
        intro: "We renovate whole homes across Charleston and the Lowcountry: a new floor plan, new electrical, plumbing and HVAC, millwork and finishes. We pull the city permits, prepare the Board of Architectural Review application with your architect when the house needs it, and the finish date goes in the contract with a daily credit if we run late.",
        includes: [
          "Floor plan design and selection of finishes",
          "Building permits and historic review applications",
          "Demolition, debris haul-away and dumpsters",
          "New electrical, plumbing and HVAC",
          "Kitchen, bathrooms, millwork and flooring",
          "Paint, a final cleanup and a two-year warranty",
        ],
        steps: [
          { title: "First conversation", body: "Tell us what you have in mind and we’ll set up a free consultation." },
          { title: "Design and estimate", body: "Floor plan, finishes and a fixed, line-item price within 5 business days." },
          { title: "Construction", body: "12 to 20 weeks, with photos every week and one project lead." },
          { title: "Walkthrough and warranty", body: "A final walkthrough with you and a signed warranty." },
        ],
        priceFrom: "from $185 per sq ft",
        image: "ref-b-whole-home-framing",
        faq: [
          { q: "Do I need to move out during the work?", a: "For a whole-home renovation, we recommend it: there will be days without water or air conditioning. You get the schedule up front so you can plan around it." },
          { q: "What does the per-square-foot price include?", a: "It’s a guide starting price for a typical Charleston home. Your final estimate lists every line item, with brands and models, and it’s fixed." },
          { q: "How do I pay for a whole-home renovation?", a: "By milestone, never up front, with the final payment at completion. You can also finance over up to 60 months through a lending partner." },
        ],
      },
    ],
  },
  pt: {
    title: "Garapuvu Reformas · Cozinhas, banheiros e reformas completas em Florianópolis",
    description: "Garapuvu Reformas projeta e executa cozinhas, banheiros e apartamentos inteiros em Florianópolis, com um só responsável e o preço fechado antes de começar.",
    services: [
      {
        slug: "reforma-de-cozinha",
        title: "Reforma de cozinha",
        summary: "Projeto, marcenaria planejada, instalações e montagem, com preço fechado e em 3 a 4 semanas.",
        intro: "Cozinha boa se resolve no projeto, antes da obra. Sugerimos o layout, escolhemos com você materiais e acabamentos com fornecedores da Grande Florianópolis e montamos tudo em 3 a 4 semanas, com um só responsável e um preço fechado por item.",
        includes: [
          "Proposta de layout e planta dos móveis",
          "Ajuda para escolher bancada, frentes e metais",
          "Elétrica, hidráulica e exaustão novas",
          "Marcenaria planejada e bancada",
          "Revestimento, piso e iluminação",
          "Instalação dos eletrodomésticos e limpeza final",
        ],
        steps: [
          { title: "Visita e projeto", body: "Medimos e sugerimos o layout que mais aproveita a luz e o espaço." },
          { title: "Orçamento fechado", body: "Em 5 dias úteis, item por item e com cronograma de obra." },
          { title: "Obra acompanhada", body: "Fotos e andamento toda semana; pagamento por etapa." },
          { title: "Entrega", body: "Revisamos cada detalhe juntos e entregamos a garantia assinada." },
        ],
        priceFrom: "a partir de R$ 28.000",
        image: "ref-b-kitchen-install",
        faq: [
          { q: "Vocês conseguem abrir a cozinha para a sala?", a: "Em muitos imóveis, sim. Se a parede for estrutural, um engenheiro calcula a viga de reforço e ela já entra no orçamento, como fizemos em Santo Antônio de Lisboa." },
          { q: "Trabalham com alguma marca de móveis?", a: "Trabalhamos com marcenarias da região. Mostramos os acabamentos ao vivo e escolhemos o que cabe no seu bolso." },
          { q: "Quanto tempo vou ficar sem cozinha?", a: "Entre 3 e 4 semanas. Avisamos as datas exatas antes de começar, para você se organizar." },
        ],
      },
      {
        slug: "reforma-completa",
        title: "Reforma completa",
        summary: "Nova planta, instalações, marcenaria e acabamentos no imóvel inteiro, com alvará por nossa conta e preço fechado.",
        intro: "Fazemos reformas completas de apartamentos e casas em Florianópolis: nova planta, instalações do zero, marcenaria e acabamentos. Cuidamos do alvará e do plano de reforma para o condomínio, e a data de entrega vai no contrato com multa se a gente atrasar.",
        includes: [
          "Projeto de layout e escolha de acabamentos",
          "Alvará, plano de reforma e aviso ao condomínio",
          "Demolição, retirada de entulho e caçamba",
          "Elétrica, hidráulica e ar-condicionado novos",
          "Cozinha, banheiros, marcenaria e pisos",
          "Pintura, limpeza final e 2 anos de garantia",
        ],
        steps: [
          { title: "Primeira conversa", body: "Você conta o que quer e marcamos uma visita gratuita." },
          { title: "Projeto e orçamento", body: "Layout, acabamentos e preço fechado por item em 5 dias úteis." },
          { title: "Obra", body: "De 10 a 14 semanas, com fotos toda semana e um só mestre de obras." },
          { title: "Entrega e garantia", body: "Vistoria final com você e garantia assinada." },
        ],
        priceFrom: "a partir de R$ 1.800/m²",
        image: "ref-b-whole-home-framing",
        faq: [
          { q: "Preciso sair de casa durante a obra?", a: "Numa reforma completa, recomendamos: são de 10 a 14 semanas, com dias sem água ou luz. Passamos o cronograma antes para você se planejar." },
          { q: "O que o preço por metro quadrado inclui?", a: "É um valor de partida para referência. O orçamento final detalha cada item, com marca e modelo, e é fechado." },
          { q: "Como se paga uma reforma completa?", a: "Por etapa da obra, nunca adiantado, com a última parcela na entrega. Também dá para financiar em até 60 meses com uma financeira." },
        ],
      },
    ],
  },
};
