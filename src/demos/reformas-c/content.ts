import type { DemoCopy, DemoLang } from "../types";

/** Every visible string on the "Tu Jefe de Obra" home page, per language. The owner speaks in the first person. */
export type HomeCopy = {
  /** Section ids (URL fragments), written in the page's language. */
  anchors: { top: string; how: string; services: string; work: string; reviews: string; areas: string; quote: string };
  nav: { id: string; label: string }[];
  callShort: string;
  hero: {
    title: string;
    lead: string;
    whatsapp: string;
    notePrefix: string;
    noteLink: string;
    photoAlt: string;
    ownerInitials: string;
    ownerName: string;
    ownerRole: string;
  };
  promises: { title: string; lead: string; items: { title: string; body: string }[] };
  how: {
    eyebrow: string;
    title: string;
    lead: string;
    steps: { title: string; body: string }[];
    chat: { name: string; status: string; ask: string; photoAlt: string; photoText: string; update: string; thanks: string; note: string };
  };
  offer: {
    title: string;
    lead: string;
    cards: { image: string; alt: string; title: string; body: string; price: string }[];
    financeStrong: string;
    financeBody: string;
    financeLink: string;
  };
  services: { eyebrow: string; lead: string };
  work: {
    galleryLabel: string;
    eyebrow: string;
    title: string;
    before: { alt: string; caption: string };
    after: { alt: string; caption: string };
    items: { image: string; alt: string; title: string; place: string }[];
    notePrefix: string;
    noteLink: string;
  };
  areas: { title: string; lead: string; cityTitle: string; city: string[]; townsTitle: string; towns: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  form: {
    title: string;
    lead: string;
    name: string;
    phone: string;
    type: string;
    types: string[];
    message: string;
    messagePh: string;
    submit: string;
    notePrefix: string;
    noteSuffix: string;
    waIntro: string;
  };
  footer: { about: string; hours: string };
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    anchors: { top: "inicio", how: "como-trabajo", services: "servicios", work: "obras", reviews: "opiniones", areas: "zonas", quote: "presupuesto" },
    nav: [
      { id: "servicios", label: "Qué hago" },
      { id: "obras", label: "Obras" },
      { id: "como-trabajo", label: "Cómo trabajo" },
      { id: "opiniones", label: "Opiniones" },
    ],
    callShort: "Llamar",
    hero: {
      title: "Reformas en Valencia con un solo jefe de obra, de principio a fin.",
      lead: "Soy Pau, autónomo, y llevo 14 años reformando cocinas, baños y pisos en Valencia. Yo hago la visita, yo te paso el presupuesto cerrado y yo te contesto al WhatsApp mientras dure la obra.",
      whatsapp: "Escríbeme por WhatsApp",
      notePrefix: "Contesto en el día, de lunes a sábado. ¿Prefieres escribir?",
      noteLink: "Pide presupuesto aquí",
      photoAlt: "Pau, jefe de obra de Rajoleta Reformas, trabajando en una reforma",
      ownerInitials: "P",
      ownerName: "Pau",
      ownerRole: "Tu jefe de obra · 14 años en Valencia",
    },
    promises: {
      title: "Lo que te prometo, y lo pongo por escrito",
      lead: "Sé que vas a pedir tres presupuestos, y haces bien. Compáralos también en esto.",
      items: [
        { title: "Precio cerrado", body: "Partida a partida, con marcas y modelos. No hay “ya veremos” ni extras sorpresa." },
        { title: "Fecha de entrega", body: "En el contrato, con penalización si me retraso por causa mía." },
        { title: "Una sola persona", body: "Yo coordino al albañil, al fontanero, al electricista y al carpintero. Tú solo me llamas a mí." },
        { title: "Casa limpia y garantía", body: "Protejo suelos y escalera, limpio cada día y te dejo 2 años de garantía en la mano de obra." },
      ],
    },
    how: {
      eyebrow: "Cómo trabajo",
      title: "Sabrás cómo va tu obra sin tener que preguntar",
      lead: "Cada semana te mando por WhatsApp fotos y lo que toca después. Así es una obra conmigo:",
      steps: [
        { title: "Me escribes o me llamas", body: "Mándame unas fotos y te doy una primera idea de precio." },
        { title: "Visita en 48 horas", body: "Me paso por tu casa, tomo medidas y hablamos de acabados. Sin compromiso." },
        { title: "Presupuesto cerrado en 5 días", body: "Por partidas, con fechas y pagos por hitos." },
        { title: "Obra con parte semanal", body: "Fotos de avance y aviso de lo que toca la semana siguiente." },
        { title: "Entrega y garantía firmada", body: "Repasamos juntos cada rincón antes del último pago." },
      ],
      chat: {
        name: "Pau · Rajoleta Reformas",
        status: "Parte de obra · semana 2",
        ask: "Hola Pau, ¿cómo va la cocina?",
        photoAlt: "Foto de avance: estancia con instalaciones nuevas en obra",
        photoText: "Hoy hemos dejado lista la fontanería y la electricidad. El lunes empezamos a alicatar.",
        update: "Vamos bien de plazo. El jueves 14 montamos los muebles.",
        thanks: "¡Genial, gracias!",
        note: "Conversación de ejemplo",
      },
    },
    offer: {
      title: "Qué reformo",
      lead: "Precios orientativos, IVA incluido. Después de la visita te doy el precio cerrado.",
      cards: [
        { image: "ref-c-bath-tub", alt: "Baño reformado con bañera", title: "Baños", body: "Cambio de bañera por plato de ducha, alicatado y sanitarios. Listo en 7–10 días.", price: "desde 4.900 €" },
        { image: "ref-c-kitchen-dark", alt: "Cocina reformada en negro mate", title: "Cocinas", body: "Muebles a medida, encimera, instalaciones y luz. En 2–3 semanas.", price: "desde 8.500 €" },
        { image: "ref-c-hero-kitchen", alt: "Salón y cocina abiertos tras una reforma integral", title: "Pisos completos", body: "Redistribución, instalaciones y acabados, con licencia incluida. 8–12 semanas.", price: "desde 480 €/m²" },
      ],
      financeStrong: "¿Prefieres pagarlo poco a poco?",
      financeBody: "Financiación hasta en 60 meses con una entidad financiera, sujeta a aprobación.",
      financeLink: "Pregúntame →",
    },
    services: {
      eyebrow: "Con calma",
      lead: "Te explico qué incluye cada reforma, cómo la organizo y las dudas que me plantean siempre.",
    },
    work: {
      eyebrow: "Obras de barrio",
      galleryLabel: "Más obras terminadas",
      title: "Casas de vecinos tuyos",
      before: { alt: "Cocina en obra en Patraix", caption: "Antes · Patraix" },
      after: { alt: "La misma cocina en Patraix ya terminada", caption: "Después · 3 semanas" },
      items: [
        { image: "ref-c-bath-shower", alt: "Ducha con mampara en Benimaclet", title: "Ducha", place: "Benimaclet" },
        { image: "ref-c-kitchen-island", alt: "Cocina con isla en Campanar", title: "Cocina con isla", place: "Campanar" },
        { image: "ref-c-bath-glass", alt: "Baño con vidrio en Burjassot", title: "Baño", place: "Burjassot" },
        { image: "ref-c-kitchen-black-l", alt: "Cocina negra en Ruzafa", title: "Cocina negra", place: "Ruzafa" },
      ],
      notePrefix: "Fotos de muestra. ¿Quieres ver una obra parecida a la tuya?",
      noteLink: "Pídemelas por WhatsApp",
    },
    areas: {
      title: "Trabajo cerca, para pasar por tu obra cada día",
      lead: "Valencia ciudad y pueblos de l’Horta a menos de 30 minutos. ¿No ves tu zona? Escríbeme y lo hablamos.",
      cityTitle: "Valencia",
      city: ["Ruzafa", "Benimaclet", "Patraix", "Campanar", "El Carmen", "Algirós", "El Cabanyal"],
      townsTitle: "Alrededores",
      towns: ["Burjassot", "Paterna", "Mislata", "Alboraya", "Torrent", "Manises", "Catarroja"],
    },
    faq: {
      title: "Preguntas que me hacen siempre",
      items: [
        { q: "¿Me puedes dar un precio por WhatsApp?", a: "Con fotos y medidas te doy una horquilla de precio ese mismo día. El precio cerrado, por escrito, te lo doy después de la visita." },
        { q: "¿Cuánto se tarda en reformar un baño?", a: "Entre 7 y 10 días laborables. Una cocina, de 2 a 3 semanas, y un piso completo, de 8 a 12 semanas." },
        { q: "¿Te encargas de los permisos y de avisar a los vecinos?", a: "Sí. Presento la declaración responsable o la licencia en el Ayuntamiento, pido el contenedor y aviso al administrador de la finca." },
        { q: "¿Tengo que pagar algo por adelantado?", a: "Solo una señal al firmar. El resto se paga por hitos según avanza la obra, y el último pago cuando das la reforma por buena." },
      ],
    },
    form: {
      title: "Cuéntame tu reforma",
      lead: "Te llamo yo en menos de 24 h laborables y quedamos para la visita.",
      name: "Nombre",
      phone: "Teléfono",
      type: "¿Qué quieres reformar?",
      types: ["El baño", "La cocina", "El piso entero", "Otra cosa"],
      message: "Mensaje",
      messagePh: "Barrio, metros, y cuándo te vendría bien empezar",
      submit: "Enviar y que me llame Pau",
      notePrefix: "O mándame fotos directamente por",
      noteSuffix: "Tus datos solo se usan para contestarte.",
      waIntro: "Hola Pau, te cuento mi reforma.",
    },
    footer: {
      about: "Reformas de baño, cocina y pisos completos en Valencia. 14 años de oficio.",
      hours: "De lunes a sábado, de 8:00 a 20:00",
    },
  },
  en: {
    anchors: { top: "top", how: "how-i-work", services: "services", work: "my-work", reviews: "reviews", areas: "service-area", quote: "estimate" },
    nav: [
      { id: "services", label: "What I do" },
      { id: "my-work", label: "My work" },
      { id: "how-i-work", label: "How I work" },
      { id: "reviews", label: "Reviews" },
    ],
    callShort: "Call",
    hero: {
      title: "Portland remodeling with one contractor, start to finish.",
      lead: "I’m Nate. I’ve spent 11 years remodeling kitchens, bathrooms and old Portland houses. I do the walkthrough, I write your fixed-price bid, and I’m the one answering your messages until the job is done.",
      whatsapp: "Message me on WhatsApp",
      notePrefix: "I reply the same day, Monday through Saturday. Rather fill out a form?",
      noteLink: "Request an estimate here",
      photoAlt: "Nate, owner of Salal Remodeling, at work on a remodel",
      ownerInitials: "N",
      ownerName: "Nate",
      ownerRole: "Owner & your contractor · 11 years in Portland",
    },
    promises: {
      title: "What I promise you, in writing",
      lead: "I know you’re getting three bids. That’s smart. Compare them on these, too.",
      items: [
        { title: "A fixed price", body: "Line by line, with brands and model numbers. No “we’ll see” and no surprise add-ons." },
        { title: "A finish date", body: "In the contract, with a credit to you if I run late for reasons on my end." },
        { title: "One person", body: "I coordinate the carpenters, plumber, electrician and drywall crew. You only ever call me." },
        { title: "A clean house and a warranty", body: "I protect floors and stairs, clean up every day and give you a two-year workmanship warranty. Licensed, bonded & insured." },
      ],
    },
    how: {
      eyebrow: "How I work",
      title: "You’ll know how your job is going without having to ask",
      lead: "Every week I send you photos on WhatsApp and tell you what’s coming next. Here’s what a remodel with me looks like:",
      steps: [
        { title: "Message or call me", body: "Send me a few photos of the space and I’ll give you a ballpark price." },
        { title: "Walkthrough within 48 hours", body: "I come out, measure and we talk finishes. Free estimate." },
        { title: "Fixed-price bid in 5 days", body: "Line by line, with dates and payments tied to milestones." },
        { title: "Weekly progress report", body: "Progress photos and a heads-up on what’s happening next week." },
        { title: "Final walkthrough and signed warranty", body: "We go over every corner together before the final payment." },
      ],
      chat: {
        name: "Nate · Salal Remodeling",
        status: "Progress report · week 2",
        ask: "Hey Nate, how’s the kitchen coming along?",
        photoAlt: "Progress photo: room with new wiring and plumbing roughed in",
        photoText: "Rough-in passed city inspection today. Drywall goes up Monday.",
        update: "We’re right on schedule. Cabinets go in Thursday the 14th.",
        thanks: "Awesome, thanks Nate!",
        note: "Sample conversation",
      },
    },
    offer: {
      title: "What I remodel",
      lead: "Starting prices. After the walkthrough, you get a fixed price in writing.",
      cards: [
        { image: "ref-c-bath-tub", alt: "Remodeled bathroom with a tub", title: "Bathrooms", body: "Tub-to-shower conversions, tile, fixtures and vanity. Done in 2–3 weeks.", price: "from $19,500" },
        { image: "ref-c-kitchen-dark", alt: "Remodeled matte black kitchen", title: "Kitchens", body: "Cabinets, countertops, electrical, plumbing and lighting. In 5–7 weeks.", price: "from $48,000" },
        { image: "ref-c-hero-kitchen", alt: "Open living room and kitchen after a whole-home remodel", title: "Whole homes", body: "New layout, updated wiring and systems, and finishes, with permits included. 10–16 weeks.", price: "from $150 per sq ft" },
      ],
      financeStrong: "Rather pay over time?",
      financeBody: "Financing over up to 60 months through a lending partner, subject to credit approval.",
      financeLink: "Ask me →",
    },
    services: {
      eyebrow: "In more detail",
      lead: "What each remodel includes, how I run it and the questions I get every time.",
    },
    work: {
      eyebrow: "Around the neighborhood",
      galleryLabel: "More finished projects",
      title: "Homes just down the street from yours",
      before: { alt: "Kitchen mid-remodel in Sellwood", caption: "Before · Sellwood" },
      after: { alt: "The same kitchen in Sellwood, finished", caption: "After · 6 weeks" },
      items: [
        { image: "ref-c-bath-shower", alt: "Walk-in shower with a glass door in Laurelhurst", title: "Walk-in shower", place: "Laurelhurst" },
        { image: "ref-c-kitchen-island", alt: "Kitchen with an island in Irvington", title: "Kitchen with island", place: "Irvington" },
        { image: "ref-c-bath-glass", alt: "Bathroom with a glass panel in Lake Oswego", title: "Bathroom", place: "Lake Oswego" },
        { image: "ref-c-kitchen-black-l", alt: "Black kitchen in St. Johns", title: "Black kitchen", place: "St. Johns" },
      ],
      notePrefix: "Sample photos. Want to see a project like yours?",
      noteLink: "Ask me on WhatsApp",
    },
    areas: {
      title: "I work close by, so I can stop by your job every day",
      lead: "Portland and nearby cities, all within 30 minutes. Don’t see your area? Message me and we’ll talk.",
      cityTitle: "Portland",
      city: ["Sellwood", "Alberta Arts", "St. Johns", "Laurelhurst", "Hawthorne", "Woodstock", "Irvington"],
      townsTitle: "Nearby cities",
      towns: ["Beaverton", "Lake Oswego", "Milwaukie", "Tigard", "Gresham", "Oregon City", "West Linn"],
    },
    faq: {
      title: "Questions I get every time",
      items: [
        { q: "Can you give me a price over WhatsApp?", a: "With photos and measurements I can give you a ballpark the same day. The fixed price, in writing, comes after the walkthrough." },
        { q: "How long does a bathroom remodel take?", a: "2 to 3 weeks. A kitchen takes 5 to 7 weeks, and a whole home 10 to 16 weeks." },
        { q: "Do you handle permits and inspections?", a: "Yes. I pull the permits with the City of Portland, schedule every inspection, order the dumpster and give the neighbors a heads-up before we start." },
        { q: "Do I have to pay anything up front?", a: "Just a deposit when you sign. The rest is paid in milestones as the work moves along, and the final payment once you’re happy with it." },
      ],
    },
    form: {
      title: "Tell me about your project",
      lead: "I’ll call you within one business day to set up a walkthrough.",
      name: "Name",
      phone: "Phone",
      type: "What would you like to remodel?",
      types: ["The bathroom", "The kitchen", "The whole house", "Something else"],
      message: "Message",
      messagePh: "Neighborhood, rough size, and when you’d like to start",
      submit: "Send it and Nate will call you",
      notePrefix: "Or send me photos right now on",
      noteSuffix: "I only use your info to get back to you.",
      waIntro: "Hi Nate, here’s my project.",
    },
    footer: {
      about: "Bathroom, kitchen and whole-home remodels across Portland. 11 years in the trade. Licensed, bonded & insured.",
      hours: "Monday–Saturday, 7am to 5pm",
    },
  },
  pt: {
    anchors: { top: "inicio", how: "como-trabalho", services: "servicos", work: "obras", reviews: "avaliacoes", areas: "regioes", quote: "orcamento" },
    nav: [
      { id: "servicos", label: "O que faço" },
      { id: "obras", label: "Obras" },
      { id: "como-trabalho", label: "Como trabalho" },
      { id: "avaliacoes", label: "Avaliações" },
    ],
    callShort: "Ligar",
    hero: {
      title: "Reformas em Porto Alegre com um só responsável, do começo ao fim.",
      lead: "Sou o Tiago e faz 10 anos que reformo cozinhas, banheiros e apartamentos em Porto Alegre. Eu faço a visita, eu mando o orçamento fechado e sou eu que respondo seu WhatsApp enquanto durar a obra.",
      whatsapp: "Me chama no WhatsApp",
      notePrefix: "Respondo no mesmo dia, de segunda a sábado. Prefere escrever?",
      noteLink: "Peça o orçamento aqui",
      photoAlt: "Tiago, responsável pela obra na Tramela Reformas, trabalhando numa reforma",
      ownerInitials: "T",
      ownerName: "Tiago",
      ownerRole: "Seu mestre de obras · 10 anos em Porto Alegre",
    },
    promises: {
      title: "O que eu prometo, e coloco no papel",
      lead: "Sei que você vai pegar três orçamentos, e está certo. Compare também nestes pontos.",
      items: [
        { title: "Preço fechado", body: "Item por item, com marca e modelo. Não tem “depois a gente vê” nem extra surpresa." },
        { title: "Data de entrega", body: "No contrato, com multa se o atraso for culpa minha." },
        { title: "Uma pessoa só", body: "Eu coordeno pedreiro, encanador, eletricista e marceneiro. Você só liga para mim." },
        { title: "Casa limpa e garantia", body: "Protejo piso e escada, limpo todo dia e deixo 2 anos de garantia na mão de obra." },
      ],
    },
    how: {
      eyebrow: "Como trabalho",
      title: "Você sabe como está sua obra sem precisar perguntar",
      lead: "Toda semana mando fotos pelo WhatsApp e conto o que vem depois. Uma obra comigo é assim:",
      steps: [
        { title: "Você me chama", body: "Me manda umas fotos do espaço e eu já passo uma ideia de preço." },
        { title: "Visita em 48 horas", body: "Vou até sua casa, meço tudo e falamos de acabamentos. Sem custo." },
        { title: "Orçamento fechado em 5 dias", body: "Item por item, com datas e pagamento por etapa." },
        { title: "Obra com relatório semanal", body: "Fotos do andamento e aviso do que vem na semana seguinte." },
        { title: "Entrega e garantia assinada", body: "Revisamos juntos cada canto antes da última parcela." },
      ],
      chat: {
        name: "Tiago · Tramela Reformas",
        status: "Relatório da obra · semana 2",
        ask: "Oi Tiago, como está a cozinha?",
        photoAlt: "Foto do andamento: cômodo com as instalações novas",
        photoText: "Hoje fechamos hidráulica e elétrica. Segunda começa o revestimento.",
        update: "Estamos no prazo. Quinta, dia 14, montamos os móveis.",
        thanks: "Bah, que bom, valeu!",
        note: "Conversa de exemplo",
      },
    },
    offer: {
      title: "O que eu reformo",
      lead: "Valores de referência. Depois da visita, passo o preço fechado.",
      cards: [
        { image: "ref-c-bath-tub", alt: "Banheiro reformado com banheira", title: "Banheiros", body: "Revestimento, impermeabilização, box e louças. Pronto em 10–14 dias.", price: "a partir de R$ 12.900" },
        { image: "ref-c-kitchen-dark", alt: "Cozinha reformada em preto fosco", title: "Cozinhas", body: "Marcenaria planejada, bancada, instalações e iluminação. Em 3–4 semanas.", price: "a partir de R$ 22.000" },
        { image: "ref-c-hero-kitchen", alt: "Sala e cozinha integradas depois de uma reforma completa", title: "Apartamentos inteiros", body: "Nova planta, instalações e acabamentos, com alvará incluso. 8–12 semanas.", price: "a partir de R$ 1.450/m²" },
      ],
      financeStrong: "Prefere pagar aos poucos?",
      financeBody: "Dá para pagar as etapas no Pix ou financiar em até 60 meses com uma financeira, sujeito à análise de crédito.",
      financeLink: "Me pergunte →",
    },
    services: {
      eyebrow: "Com calma",
      lead: "Explico o que cada reforma inclui, como eu organizo a obra e as dúvidas que sempre me trazem.",
    },
    work: {
      eyebrow: "Obras do bairro",
      galleryLabel: "Mais obras concluídas",
      title: "Casas de vizinhos seus",
      before: { alt: "Cozinha em obra no Menino Deus", caption: "Antes · Menino Deus" },
      after: { alt: "A mesma cozinha no Menino Deus já pronta", caption: "Depois · 3 semanas" },
      items: [
        { image: "ref-c-bath-shower", alt: "Box com vidro no Bom Fim", title: "Box", place: "Bom Fim" },
        { image: "ref-c-kitchen-island", alt: "Cozinha com ilha no Petrópolis", title: "Cozinha com ilha", place: "Petrópolis" },
        { image: "ref-c-bath-glass", alt: "Banheiro com vidro em Canoas", title: "Banheiro", place: "Canoas" },
        { image: "ref-c-kitchen-black-l", alt: "Cozinha preta no Moinhos de Vento", title: "Cozinha preta", place: "Moinhos de Vento" },
      ],
      notePrefix: "Fotos de exemplo. Quer ver uma obra parecida com a sua?",
      noteLink: "Me peça pelo WhatsApp",
    },
    areas: {
      title: "Trabalho perto, para passar na sua obra todo dia",
      lead: "Porto Alegre e cidades da Região Metropolitana a menos de 30 minutos. Não achou sua região? Me chama que a gente conversa.",
      cityTitle: "Porto Alegre",
      city: ["Moinhos de Vento", "Petrópolis", "Menino Deus", "Cidade Baixa", "Bom Fim", "Tristeza", "Auxiliadora"],
      townsTitle: "Arredores",
      towns: ["Canoas", "Viamão", "Gravataí", "Cachoeirinha", "Alvorada", "Guaíba", "Eldorado do Sul"],
    },
    faq: {
      title: "Perguntas que sempre me fazem",
      items: [
        { q: "Você consegue me passar um preço pelo WhatsApp?", a: "Com fotos e medidas, passo uma faixa de valor no mesmo dia. O preço fechado, por escrito, vem depois da visita." },
        { q: "Quanto tempo leva para reformar um banheiro?", a: "De 10 a 14 dias úteis. Uma cozinha, de 3 a 4 semanas, e um apartamento inteiro, de 8 a 12 semanas." },
        { q: "Você cuida do alvará e de avisar o condomínio?", a: "Cuido, sim. Peço o alvará na Prefeitura quando a obra exige, preparo o plano de reforma para o síndico, contrato a caçamba e aviso os vizinhos." },
        { q: "Preciso pagar alguma coisa adiantado?", a: "Só um sinal na assinatura, pode ser no Pix. O resto é pago por etapa, conforme a obra anda, e a última parte quando você aprova a reforma pronta." },
      ],
    },
    form: {
      title: "Me conte sua reforma",
      lead: "Eu mesmo ligo em até 1 dia útil para marcar a visita.",
      name: "Nome",
      phone: "Telefone",
      type: "O que você quer reformar?",
      types: ["O banheiro", "A cozinha", "O apartamento inteiro", "Outra coisa"],
      message: "Mensagem",
      messagePh: "Bairro, metragem e quando seria bom começar",
      submit: "Enviar e o Tiago te liga",
      notePrefix: "Ou me mande fotos direto pelo",
      noteSuffix: "Uso seus dados só para te responder.",
      waIntro: "Oi Tiago, quero te contar da minha reforma.",
    },
    footer: {
      about: "Reforma de banheiro, cozinha e apartamento completo em Porto Alegre. 10 anos de ofício.",
      hours: "Segunda a sábado, das 8h às 19h",
    },
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Rajoleta Reformas · Reformas en Valencia con un solo jefe de obra",
    description: "Rajoleta Reformas: reformas de baño, cocina y pisos completos en Valencia. Un solo jefe de obra de principio a fin, presupuesto cerrado y parte semanal por WhatsApp.",
    services: [
      {
        slug: "reforma-de-banos",
        title: "Reforma de baño",
        summary: "Cambio de bañera por ducha, alicatado y sanitarios, con precio cerrado y listo en 7 a 10 días.",
        intro: "Tu baño nuevo en 7 a 10 días laborables, y conmigo como único contacto. Mándame unas fotos por WhatsApp y te doy una primera idea de precio el mismo día; tras la visita, el presupuesto cerrado por escrito.",
        includes: [
          "Retirada de bañera y alicatado antiguo, con contenedor",
          "Plato de ducha y mampara a medida",
          "Fontanería y desagües nuevos",
          "Alicatado y suelo con el azulejo que elijamos juntos",
          "Mueble, inodoro y grifería",
          "Limpieza cada día y 2 años de garantía",
        ],
        steps: [
          { title: "Me mandas fotos", body: "Por WhatsApp, y ese mismo día te doy una horquilla de precio." },
          { title: "Visita en 48 horas", body: "Mido, vemos acabados y te paso el presupuesto cerrado en 5 días." },
          { title: "Obra de 7 a 10 días", body: "Con la casa protegida y un parte por WhatsApp." },
          { title: "Entrega", body: "Repasamos juntos cada detalle antes del último pago." },
        ],
        priceFrom: "desde 4.900 €",
        image: "ref-c-bath-subway",
        faq: [
          { q: "¿Puedo cambiar la bañera por un plato de ducha sin tocar todo el baño?", a: "Sí, es una de las obras que más hago. Se hace en 2 o 3 días; te lo presupuesto aparte si no quieres reformar el resto." },
          { q: "¿Qué pasa si es el único baño de casa?", a: "Organizo la obra para que tengas el inodoro el máximo tiempo posible y te aviso con antelación de los días sin ducha." },
          { q: "¿Me ayudas a elegir azulejos?", a: "Claro. Te acompaño a la exposición o te traigo muestras, y en el presupuesto pongo la marca y el modelo exactos." },
        ],
      },
      {
        slug: "reforma-de-pisos",
        title: "Reforma de piso completo",
        summary: "Redistribución, instalaciones y acabados de todo el piso, con licencia incluida y en 8 a 12 semanas.",
        intro: "Hago reformas integrales de pisos en Valencia de principio a fin: distribución, instalaciones nuevas, cocina, baños y acabados. Yo me encargo de la licencia, aviso a la comunidad y cada semana te mando fotos de cómo va.",
        includes: [
          "Propuesta de distribución y elección de acabados",
          "Licencia o declaración responsable y aviso a la comunidad",
          "Demolición, escombros y contenedor",
          "Electricidad con boletín, fontanería y aire acondicionado nuevos",
          "Cocina, baños, carpintería y suelos",
          "Pintura, limpieza final y garantía firmada",
        ],
        steps: [
          { title: "Primera charla", body: "Me cuentas qué quieres y quedamos para una visita gratuita." },
          { title: "Presupuesto cerrado", body: "En 5 días, por partidas, con fechas y pagos por hitos." },
          { title: "Obra con parte semanal", body: "De 8 a 12 semanas, con fotos de avance cada semana." },
          { title: "Entrega y garantía", body: "Repasamos juntos cada rincón antes del último pago." },
        ],
        priceFrom: "desde 480 €/m²",
        image: "ref-c-living-fireplace",
        faq: [
          { q: "¿Tengo que irme de casa durante la obra?", a: "En un piso completo te lo recomiendo: habrá días sin agua ni luz. Te doy el calendario desde el principio para que te organices." },
          { q: "¿Quién se ocupa de los permisos?", a: "Yo. Presento la declaración responsable o la licencia en el Ayuntamiento, pido el contenedor y aviso a la comunidad de vecinos." },
          { q: "¿Se puede financiar?", a: "Sí, hasta en 60 meses con una entidad financiera, sujeto a aprobación. Si pagas tú, es por hitos de obra, nunca por adelantado. Todo con factura e IVA." },
        ],
      },
    ],
  },
  en: {
    title: "Salal Remodeling · Portland remodeling with one contractor, start to finish",
    description: "Salal Remodeling: bathroom, kitchen and whole-home remodels in Portland, OR. One contractor from start to finish, a fixed-price bid and weekly photo updates on WhatsApp.",
    services: [
      {
        slug: "bathroom-remodel",
        title: "Bathroom remodel",
        summary: "Tub-to-shower conversions, tile and new fixtures, at a fixed price and done in 2 to 3 weeks.",
        intro: "Your new bathroom in 2 to 3 weeks, with me as your only point of contact. Send me a few photos on WhatsApp and I’ll give you a ballpark price the same day; after the walkthrough, you get the fixed price in writing.",
        includes: [
          "Demo of the old tub and tile, with a dumpster",
          "Custom shower pan and glass door",
          "New supply lines, drains and shower valve, permitted",
          "Wall and floor tile we pick out together",
          "Vanity, toilet, fixtures and a quiet exhaust fan",
          "Cleanup every day and a two-year warranty",
        ],
        steps: [
          { title: "Send me photos", body: "On WhatsApp, and I’ll give you a price range the same day." },
          { title: "Walkthrough within 48 hours", body: "I measure, we look at finishes and you get the fixed price within 5 days." },
          { title: "2 to 3 weeks of work", body: "With your home protected and a progress report on WhatsApp." },
          { title: "Final walkthrough", body: "We check every detail together before the final payment." },
        ],
        priceFrom: "from $19,500",
        image: "ref-c-bath-subway",
        faq: [
          { q: "Can I swap the tub for a walk-in shower without redoing the whole bathroom?", a: "Yes, it’s one of the jobs I do most. It takes 3 or 4 days, and I’ll bid it separately if you don’t want to remodel the rest." },
          { q: "What if it’s the only bathroom in the house?", a: "I plan the work so you keep the toilet as long as possible, and I tell you well ahead of time which days you’ll be without a shower." },
          { q: "Will you help me pick tile?", a: "Of course. I’ll meet you at the showroom or bring samples by, and the bid lists the exact brand and model." },
        ],
      },
      {
        slug: "whole-home-remodel",
        title: "Whole-home remodel",
        summary: "A new layout, updated wiring and systems, and finishes throughout, with permits included and done in 10 to 16 weeks.",
        intro: "I remodel whole homes across Portland from start to finish: layout, electrical, plumbing, kitchen, bathrooms and finishes. A lot of the houses here still have knob-and-tube wiring or original galvanized pipes, so I check for both at the walkthrough. I pull the permits, let the neighbors know and send you photos every week.",
        includes: [
          "Layout ideas and choice of finishes",
          "City of Portland permits and inspections",
          "Demolition, debris haul-away and dumpsters",
          "New electrical panel, wiring and plumbing",
          "Kitchen, bathrooms, trim carpentry and flooring",
          "Drywall, paint, a final cleanup and a signed warranty",
        ],
        steps: [
          { title: "First conversation", body: "Tell me what you have in mind and we’ll set up a free walkthrough." },
          { title: "Fixed-price bid", body: "Within 5 days, line by line, with dates and milestone payments." },
          { title: "Work with weekly reports", body: "10 to 16 weeks, with progress photos every week." },
          { title: "Final walkthrough and warranty", body: "We go over every corner together before the final payment." },
        ],
        priceFrom: "from $150 per sq ft",
        image: "ref-c-living-fireplace",
        faq: [
          { q: "Do I need to move out during the work?", a: "For a whole home I’d recommend it: there will be days without water or heat. I give you the schedule on day one so you can plan around it." },
          { q: "Who handles the permits?", a: "I do. I pull the permits with the City of Portland, book every inspection and hand you the final sign-off at the end." },
          { q: "Can I finance it?", a: "Yes, over up to 60 months through a lending partner, subject to credit approval. If you pay directly, it’s in milestones, never all up front." },
        ],
      },
    ],
  },
  pt: {
    title: "Tramela Reformas · Reformas em Porto Alegre com um só responsável",
    description: "Tramela Reformas: reforma de banheiro, cozinha e apartamento completo em Porto Alegre. Um só responsável do começo ao fim, orçamento fechado e relatório semanal pelo WhatsApp.",
    services: [
      {
        slug: "reforma-de-banheiro",
        title: "Reforma de banheiro",
        summary: "Revestimento, impermeabilização, box e louças novos, com preço fechado e pronto em 10 a 14 dias.",
        intro: "Seu banheiro novo em 10 a 14 dias úteis, comigo como único contato. Me manda umas fotos pelo WhatsApp e eu passo uma primeira ideia de preço no mesmo dia; depois da visita, o orçamento fechado por escrito.",
        includes: [
          "Retirada do revestimento antigo, com caçamba",
          "Impermeabilização do piso e da área do box",
          "Hidráulica nova, registros e ralo linear",
          "Porcelanato e piso que você escolher comigo",
          "Box, gabinete, vaso e metais",
          "Limpeza todo dia e 2 anos de garantia",
        ],
        steps: [
          { title: "Você me manda fotos", body: "Pelo WhatsApp, e eu passo uma faixa de preço no mesmo dia." },
          { title: "Visita em 48 horas", body: "Meço, vemos acabamentos e você recebe o orçamento fechado em 5 dias." },
          { title: "Obra de 10 a 14 dias", body: "Com a casa protegida e relatório pelo WhatsApp." },
          { title: "Entrega", body: "Revisamos cada detalhe juntos antes da última parcela." },
        ],
        priceFrom: "a partir de R$ 12.900",
        image: "ref-c-bath-subway",
        faq: [
          { q: "Dá para trocar a banheira por um box sem mexer no banheiro todo?", a: "Dá, é uma das obras que eu mais faço. Leva 2 ou 3 dias, e eu orço separado se você não quiser reformar o resto." },
          { q: "E se for o único banheiro da casa?", a: "Organizo a obra para você ficar com o vaso o maior tempo possível e aviso com antecedência os dias sem chuveiro." },
          { q: "Você me ajuda a escolher o porcelanato?", a: "Claro. Vou com você na loja ou levo amostras, e coloco no orçamento a marca e o modelo exatos." },
        ],
      },
      {
        slug: "reforma-de-apartamento",
        title: "Reforma de apartamento completo",
        summary: "Nova planta, instalações e acabamentos no apartamento inteiro, com alvará incluso e em 8 a 12 semanas.",
        intro: "Reformo apartamentos inteiros em Porto Alegre do começo ao fim: planta, instalações novas, cozinha, banheiros e acabamentos. Eu cuido do alvará, do plano de reforma para o síndico e te mando toda semana fotos de como está a obra.",
        includes: [
          "Proposta de layout e escolha de acabamentos",
          "Alvará, plano de reforma e aviso ao condomínio",
          "Demolição, entulho e caçamba",
          "Elétrica, hidráulica e ar-condicionado novos",
          "Cozinha, banheiros, marcenaria e pisos",
          "Pintura, limpeza final e garantia assinada",
        ],
        steps: [
          { title: "Primeira conversa", body: "Você me conta o que quer e marcamos uma visita sem custo." },
          { title: "Orçamento fechado", body: "Em 5 dias, item por item, com datas e pagamento por etapa." },
          { title: "Obra com relatório semanal", body: "De 8 a 12 semanas, com fotos do andamento toda semana." },
          { title: "Entrega e garantia", body: "Revisamos juntos cada canto antes da última parcela." },
        ],
        priceFrom: "a partir de R$ 1.450/m²",
        image: "ref-c-living-fireplace",
        faq: [
          { q: "Preciso sair de casa durante a obra?", a: "Num apartamento inteiro eu recomendo: vai ter dias sem água ou luz. Passo o cronograma desde o início para você se organizar." },
          { q: "Quem cuida da papelada?", a: "Eu. Peço o alvará na Prefeitura quando precisa, preparo o plano de reforma para o síndico, contrato a caçamba e aviso os vizinhos." },
          { q: "Dá para financiar?", a: "Dá, em até 60 meses com uma financeira, sujeito à análise de crédito. Se você pagar direto, é por etapa, no Pix ou transferência, nunca tudo adiantado." },
        ],
      },
    ],
  },
};
