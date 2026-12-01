import type { DemoCopy, DemoLang } from "../types";

type Item = { title: string; body: string };

/** Every visible string on the "Tu fontanero de barrio" home page, per language. */
export type HomeCopy = {
  navLabel: string;
  nav: { id: string; label: string }[];
  callShort: string;
  hero: {
    titleA: string;
    titleEm: string;
    lead: string;
    waPhoto: string;
    small: string;
    imageAlt: string;
    ownerName: string;
    ownerLine: string;
  };
  flow: {
    kicker: string;
    title: string;
    steps: Item[];
    chatNote: string;
    chat: { from: "me" | "us"; text: string }[];
    photoAlt: string;
  };
  services: {
    kicker: string;
    title: string;
    cards: { list: [string, string][] }[];
    note: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    signature: string;
    imageAlt: string;
    yearsLabel: string;
    ratingLabel: string;
    reviewsLabel: string;
  };
  gallery: { kicker: string; title: string; note: string; alts: string[] };
  promises: { title: string; items: (Item & { icon: "money" | "clock" | "invoice" | "home" })[] };
  zones: { kicker: string; title: string; lead: string; cityLabel: string; city: string[]; aroundLabel: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    call: string;
    form: { title: string; name: string; phone: string; type: string; options: string[]; message: string; placeholder: string; submit: string; note: string };
  };
  mobileCall: string;
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    navLabel: "Principal",
    nav: [
      { id: "servicios", label: "Servicios" },
      { id: "nosotros", label: "Quiénes somos" },
      { id: "trabajos", label: "Trabajos" },
      { id: "opiniones", label: "Opiniones" },
      { id: "contacto", label: "Contacto" },
    ],
    callShort: "Llamar",
    hero: {
      titleA: "Tu fontanero de confianza en Málaga, ",
      titleEm: "desde hace 22 años.",
      lead: "Fugas, atascos, termos y baños nuevos. Mándanos una foto por WhatsApp, te decimos qué es y cuánto cuesta, y quedamos a la hora que te venga bien.",
      waPhoto: "Mandar foto por WhatsApp",
      small: "Precio claro antes de empezar · Factura con IVA · Horario de ejemplo L–V 8:00–20:00 y sáb. 9:00–14:00, a confirmar",
      imageAlt: "Rafa, de La Llave Azul, con una llave grifa junto al fregadero de una cocina",
      ownerName: "Rafa",
      ownerLine: "Fontanero y dueño de La Llave Azul. “Si te digo un precio, es ese precio.”",
    },
    flow: {
      kicker: "Así de fácil",
      title: "Una foto, un precio y una hora. Sin esperar a que alguien venga a mirar.",
      steps: [
        { title: "Nos mandas una foto o nos llamas", body: "Del grifo, la mancha, el termo o lo que sea. Con eso ya sabemos mucho." },
        { title: "Te damos un precio orientativo", body: "Y una hora para ir. Si es urgente, te decimos cuándo podemos llegar." },
        { title: "Precio cerrado en tu casa", body: "Lo vemos, te confirmamos el importe y empezamos solo si te parece bien." },
        { title: "Arreglado, limpio y con factura", body: "Con la garantía por escrito, por si acaso." },
      ],
      chatNote: "Conversación de ejemplo",
      chat: [
        { from: "me", text: "Hola, me gotea esto debajo del fregadero desde ayer. ¿Cuánto sería?" },
        { from: "us", text: "Hola. Por la foto es la junta del sifón. Cambio de junta y sifón: entre 45 y 70 € más IVA, según la pieza." },
        { from: "us", text: "¿Te viene bien hoy a las 18:00? Pon un cubo debajo mientras tanto." },
        { from: "me", text: "Perfecto, a las 18:00. ¡Gracias, Rafa!" },
      ],
      photoAlt: "Foto enviada por el cliente del sifón bajo el fregadero",
    },
    services: {
      kicker: "Servicios",
      title: "Desde la gota que no te deja dormir hasta el baño nuevo",
      cards: [
        {
          list: [
            ["Fugas y humedades", "desde 50 €"],
            ["Desatascos", "desde 60 €"],
            ["Termos y calentadores", "desde 45 €"],
            ["Grifos y cisternas", "desde 45 €"],
          ],
        },
        {
          list: [
            ["Bañera por plato de ducha", "tras visita"],
            ["Sanitarios y mamparas", "tras visita"],
            ["Tuberías nuevas en pisos antiguos", "tras visita"],
            ["Instalación de termo nuevo", "desde 120 €"],
          ],
        },
      ],
      note: "Precios orientativos de ejemplo, sin IVA. El negocio confirma sus tarifas.",
    },
    about: {
      kicker: "Quiénes somos",
      title: "Veintidós años arreglando Málaga, piso a piso",
      paragraphs: [
        "Empecé de aprendiz con un fontanero del barrio y hoy seguimos siendo un negocio pequeño, de los que contestan el teléfono. Conocemos las tuberías de los edificios del centro, las casas de la costa este y las comunidades que llevan años con el mismo problema.",
        "No vendemos lo que no necesitas. Si algo se puede reparar en vez de cambiar, te lo decimos.",
      ],
      signature: "Rafa, de La Llave Azul",
      imageAlt: "Rafa junto a una escalera en el recibidor de un cliente",
      yearsLabel: "años de oficio",
      ratingLabel: "en Google",
      reviewsLabel: "reseñas",
    },
    gallery: {
      kicker: "Trabajos",
      title: "Algunos trabajos recientes",
      note: "Fotos de muestra",
      alts: ["Baño terminado con bañera", "Termo eléctrico instalado", "Grifo nuevo en lavabo", "Ducha con mampara de cristal", "Inodoro instalado"],
    },
    promises: {
      title: "Lo que puedes esperar de nosotros",
      items: [
        { icon: "money", title: "Precio antes de empezar", body: "Orientativo por WhatsApp y cerrado en tu casa. Tú das el visto bueno." },
        { icon: "clock", title: "Puntualidad", body: "Quedamos a una hora y la cumplimos. Si nos retrasamos, te avisamos." },
        { icon: "invoice", title: "Factura y garantía", body: "Con IVA, desglosada y con la garantía escrita. Válida para tu seguro." },
        { icon: "home", title: "Tu casa, tal como estaba", body: "Protegemos suelos y muebles y nos llevamos todo lo que sobra." },
      ],
    },
    zones: {
      kicker: "Zonas",
      title: "Trabajamos cerca de ti",
      lead: "Málaga capital y la costa este. Si estás más lejos, pregúntanos: te decimos el desplazamiento antes de ir.",
      cityLabel: "Málaga capital",
      city: ["Centro", "El Palo", "Pedregalejo", "La Malagueta", "El Limonar", "Ciudad Jardín", "La Trinidad", "El Perchel"],
      aroundLabel: "Alrededores",
    },
    faq: {
      kicker: "Dudas habituales",
      title: "Preguntas que nos hacen siempre",
      items: [
        { q: "¿De verdad me podéis dar precio por una foto?", a: "Un precio orientativo, sí, en la mayoría de averías comunes. El precio cerrado te lo damos al verlo en persona, antes de empezar." },
        { q: "¿Cuánto tardáis en venir si es urgente?", a: "Depende de la zona y del día. Llámanos y te damos una hora realista. Mientras tanto, cierra la llave de paso para limitar daños." },
        { q: "¿Cobráis por ir a ver el trabajo?", a: "Para presupuestos de baños e instalaciones, la visita es sin compromiso. Para averías, te decimos el desplazamiento antes de salir." },
        { q: "¿Cuánto se tarda en cambiar una bañera por ducha?", a: "Lo normal es uno o dos días, según el estado de las tuberías y el alicatado. Te lo decimos en el presupuesto." },
      ],
    },
    contact: {
      kicker: "Hablamos",
      title: "Cuéntanos qué te pasa",
      lead: "Por WhatsApp suele ser lo más rápido. Si es una fuga que no para, llama directamente.",
      call: "Llamar",
      form: {
        title: "Pide presupuesto sin compromiso",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        options: ["Una avería (fuga, atasco, termo)", "Grifo, cisterna o sanitario", "Cambiar bañera por ducha", "Reforma de baño o tuberías", "Otro"],
        message: "Mensaje",
        placeholder: "Cuéntanos qué pasa y en qué barrio vives.",
        submit: "Enviar por WhatsApp",
        note: "Se abre WhatsApp con tu mensaje listo. Te respondemos el mismo día laborable.",
      },
    },
    mobileCall: "Llamar",
  },
  en: {
    navLabel: "Main",
    nav: [
      { id: "servicios", label: "Services" },
      { id: "nosotros", label: "About us" },
      { id: "trabajos", label: "Our work" },
      { id: "opiniones", label: "Reviews" },
      { id: "contacto", label: "Contact" },
    ],
    callShort: "Call",
    hero: {
      titleA: "Your trusted Tampa plumber, ",
      titleEm: "for 16 years and counting.",
      lead: "Leaks, clogs, water heaters and new bathrooms. Text us a photo on WhatsApp, we’ll tell you what it is and what it costs, and we’ll come out at a time that works for you.",
      waPhoto: "Text us a photo",
      small: "Upfront pricing · Licensed & insured · Sample hours Mon–Fri 8am–6pm and Sat 9am–1pm, to be confirmed",
      imageAlt: "Ray, from Porch Light Plumbing, holding a pipe wrench next to a kitchen sink",
      ownerName: "Ray",
      ownerLine: "Plumber and owner of Porch Light. “If I give you a price, that’s the price.”",
    },
    flow: {
      kicker: "It’s that easy",
      title: "One photo, one price, one time slot. No waiting around for someone to come take a look.",
      steps: [
        { title: "Send us a photo or give us a call", body: "Of the faucet, the stain, the water heater, whatever it is. That already tells us a lot." },
        { title: "We give you a ballpark price", body: "And a time to come by. If it’s urgent, we tell you how soon we can get there." },
        { title: "Fixed price at your door", body: "We take a look, confirm the number and only start if you’re good with it." },
        { title: "Fixed, cleaned up and invoiced", body: "With a written warranty, just in case." },
      ],
      chatNote: "Sample conversation",
      chat: [
        { from: "me", text: "Hi, it’s been dripping under the kitchen sink since yesterday. How much would that be?" },
        { from: "us", text: "Hi! From the photo it’s the slip-joint washer on the P-trap. New washer and trap: $95 to $145, depending on the part." },
        { from: "us", text: "Does 6pm today work? Set a bucket under it in the meantime." },
        { from: "me", text: "Perfect, 6pm it is. Thanks, Ray!" },
      ],
      photoAlt: "Customer’s photo of the P-trap under the kitchen sink",
    },
    services: {
      kicker: "Services",
      title: "From the drip that keeps you up at night to a brand-new bathroom",
      cards: [
        {
          list: [
            ["Leaks and slab leaks", "from $149"],
            ["Clogged drains", "from $129"],
            ["Water heater repair", "from $99"],
            ["Faucets and toilets", "from $119"],
          ],
        },
        {
          list: [
            ["Tub-to-shower conversions", "free estimate"],
            ["Toilets, vanities and shower doors", "free estimate"],
            ["Repiping older homes", "free estimate"],
            ["New water heater, tank or tankless", "from $1,450"],
          ],
        },
      ],
      note: "Sample starting prices. The business confirms its own rates.",
    },
    about: {
      kicker: "About us",
      title: "Sixteen years fixing Tampa, one house at a time",
      paragraphs: [
        "I started out as an apprentice at a neighborhood shop, and we’re still a small outfit, the kind that actually answers the phone. We know the cast-iron drains in Seminole Heights bungalows, the old galvanized lines in Hyde Park and the condos on Davis Islands that have had the same problem for years.",
        "We don’t sell you what you don’t need. If something can be repaired instead of replaced, we’ll tell you.",
      ],
      signature: "Ray, Porch Light Plumbing",
      imageAlt: "Ray next to a ladder in a client’s hallway",
      yearsLabel: "years in the trade",
      ratingLabel: "on Google",
      reviewsLabel: "reviews",
    },
    gallery: {
      kicker: "Our work",
      title: "A few recent jobs",
      note: "Sample photos",
      alts: ["Finished bathroom with a tub", "Water heater installed", "New faucet on a bathroom sink", "Shower with a glass door", "New toilet installed"],
    },
    promises: {
      title: "What you can count on",
      items: [
        { icon: "money", title: "A price before we start", body: "A ballpark on WhatsApp and a fixed price at your door. You give the go-ahead." },
        { icon: "clock", title: "We show up on time", body: "We set a time and keep it. If we’re running late, we text you." },
        { icon: "invoice", title: "Invoice and warranty", body: "Itemized, with a written warranty. Ready for your insurance company." },
        { icon: "home", title: "Your home, the way we found it", body: "Drop cloths down, furniture protected and every scrap hauled away." },
      ],
    },
    zones: {
      kicker: "Service area",
      title: "We work close to home",
      lead: "Tampa and the surrounding Bay area. If you’re farther out, just ask: we’ll tell you the trip charge before we come.",
      cityLabel: "Tampa",
      city: ["Seminole Heights", "Hyde Park", "Palma Ceia", "Ybor City", "Davis Islands", "Tampa Heights", "Carrollwood", "New Tampa"],
      aroundLabel: "Nearby",
    },
    faq: {
      kicker: "Common questions",
      title: "What people always ask us",
      items: [
        { q: "Can you really give me a price from a photo?", a: "A ballpark, yes, for most everyday problems. You get the fixed price once we see it in person, before we start." },
        { q: "How fast can you come if it’s urgent?", a: "It depends on where you are and the day. Call us and we’ll give you a realistic time. In the meantime, shut off the main water valve to limit the damage." },
        { q: "Do you charge to come look at the job?", a: "For bathroom and installation projects, estimates are free. For repairs, we tell you the trip charge before we head out." },
        { q: "How long does a tub-to-shower conversion take?", a: "Usually one or two days, depending on the condition of the pipes and the tile. It’s spelled out in your quote." },
      ],
    },
    contact: {
      kicker: "Get in touch",
      title: "Tell us what’s going on",
      lead: "WhatsApp is usually fastest. If it’s a leak that won’t stop, call us right away.",
      call: "Call",
      form: {
        title: "Get a free estimate",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        options: ["A repair (leak, clog, water heater)", "Faucet, toilet or fixture", "Tub-to-shower conversion", "Bathroom remodel or repipe", "Something else"],
        message: "Message",
        placeholder: "Tell us what’s going on and what neighborhood you’re in.",
        submit: "Send on WhatsApp",
        note: "WhatsApp opens with your message ready to go. We reply the same business day.",
      },
    },
    mobileCall: "Call",
  },
  pt: {
    navLabel: "Principal",
    nav: [
      { id: "servicios", label: "Serviços" },
      { id: "nosotros", label: "Quem somos" },
      { id: "trabajos", label: "Trabalhos" },
      { id: "opiniones", label: "Avaliações" },
      { id: "contacto", label: "Contato" },
    ],
    callShort: "Ligar",
    hero: {
      titleA: "Seu encanador de confiança em Fortaleza, ",
      titleEm: "há 19 anos.",
      lead: "Vazamento, entupimento, caixa d’água e banheiro novo. Manda uma foto no WhatsApp, a gente diz o que é e quanto custa, e marca no horário que for melhor pra você.",
      waPhoto: "Mandar foto no WhatsApp",
      small: "Preço claro antes de começar · Nota fiscal · Horário de exemplo seg. a sex., 8h às 19h, e sáb., 8h às 12h, a confirmar",
      imageAlt: "Chico, da Cacimba Encanamentos, com uma chave de grifo ao lado da pia da cozinha",
      ownerName: "Chico",
      ownerLine: "Encanador e dono da Cacimba. “Se eu te passei um preço, é esse o preço.”",
    },
    flow: {
      kicker: "Simples assim",
      title: "Uma foto, um preço e um horário. Sem esperar alguém vir só pra olhar.",
      steps: [
        { title: "Você manda uma foto ou liga", body: "Da torneira, da mancha, da caixa d’água, do que for. Só com isso já dá pra entender muita coisa." },
        { title: "A gente passa um preço aproximado", body: "E um horário pra ir. Se for urgente, dizemos quando dá pra chegar." },
        { title: "Preço fechado na sua casa", body: "A gente olha, confirma o valor e só começa se você concordar." },
        { title: "Resolvido, limpo e com nota", body: "Com garantia por escrito, por via das dúvidas." },
      ],
      chatNote: "Conversa de exemplo",
      chat: [
        { from: "me", text: "Oi, tá pingando aqui embaixo da pia desde ontem. Quanto fica?" },
        { from: "us", text: "Oi! Pela foto é a vedação do sifão. Troca da vedação e do sifão: entre R$ 120 e R$ 180, dependendo da peça." },
        { from: "us", text: "Hoje às 17h fica bom pra você? Enquanto isso, coloca um balde embaixo." },
        { from: "me", text: "Fechado, às 17h. Valeu, Chico!" },
      ],
      photoAlt: "Foto do cliente mostrando o sifão embaixo da pia",
    },
    services: {
      kicker: "Serviços",
      title: "Da goteira que não deixa dormir até o banheiro novo",
      cards: [
        {
          list: [
            ["Vazamentos e infiltrações", "a partir de R$ 150"],
            ["Desentupimento", "a partir de R$ 180"],
            ["Caixa d’água e boia", "a partir de R$ 160"],
            ["Torneiras e descargas", "a partir de R$ 120"],
          ],
        },
        {
          list: [
            ["Banheiro adaptado sem degrau", "após visita"],
            ["Louças e box", "após visita"],
            ["Tubulação nova em casa antiga", "após visita"],
            ["Ponto de chuveiro novo", "a partir de R$ 250"],
          ],
        },
      ],
      note: "Preços aproximados de exemplo. A empresa confirma os próprios valores.",
    },
    about: {
      kicker: "Quem somos",
      title: "Dezenove anos cuidando de Fortaleza, casa por casa",
      paragraphs: [
        "Comecei como ajudante de um encanador do bairro e até hoje somos uma empresa pequena, daquelas que atendem o telefone. Conhecemos os encanamentos dos prédios da Aldeota, das casas antigas do Benfica e dos condomínios que convivem com o mesmo problema há anos.",
        "A gente não vende o que você não precisa. Se dá pra consertar em vez de trocar, a gente fala.",
      ],
      signature: "Chico, da Cacimba Encanamentos",
      imageAlt: "Chico ao lado de uma escada no corredor de um cliente",
      yearsLabel: "anos de profissão",
      ratingLabel: "no Google",
      reviewsLabel: "avaliações",
    },
    gallery: {
      kicker: "Trabalhos",
      title: "Alguns trabalhos recentes",
      note: "Fotos de exemplo",
      alts: ["Banheiro pronto com banheira", "Aquecedor instalado", "Torneira nova no lavatório", "Box de vidro no banheiro", "Vaso sanitário instalado"],
    },
    promises: {
      title: "O que você pode esperar da gente",
      items: [
        { icon: "money", title: "Preço antes de começar", body: "Aproximado pelo WhatsApp e fechado na sua casa. Você dá o ok." },
        { icon: "clock", title: "Pontualidade", body: "Marcamos um horário e cumprimos. Se atrasar, a gente avisa." },
        { icon: "invoice", title: "Nota e garantia", body: "Nota fiscal detalhada e garantia por escrito. Vale para o seguro residencial." },
        { icon: "home", title: "Sua casa do jeito que estava", body: "Protegemos piso e móveis e levamos embora tudo o que sobrar." },
      ],
    },
    zones: {
      kicker: "Bairros",
      title: "A gente atende perto de você",
      lead: "Fortaleza e região metropolitana. Mora mais longe? Pergunta pra gente: a taxa de visita a gente informa antes de ir.",
      cityLabel: "Fortaleza",
      city: ["Aldeota", "Meireles", "Benfica", "Fátima", "Parquelândia", "Messejana", "Cocó", "Montese"],
      aroundLabel: "Região metropolitana",
    },
    faq: {
      kicker: "Dúvidas comuns",
      title: "O que sempre perguntam pra gente",
      items: [
        { q: "Dá mesmo pra passar preço por foto?", a: "Um preço aproximado, sim, na maioria dos problemas comuns. O preço fechado a gente passa vendo pessoalmente, antes de começar." },
        { q: "Quanto tempo vocês levam se for urgente?", a: "Depende do bairro e do dia. Liga pra gente e passamos um horário realista. Enquanto isso, feche o registro pra diminuir o estrago." },
        { q: "Vocês cobram pra vir olhar?", a: "Para orçamento de banheiro e instalação, a visita é sem compromisso. Para conserto, informamos a taxa de visita antes de sair." },
        { q: "Quanto tempo leva pra adaptar o banheiro?", a: "Normalmente um ou dois dias, dependendo do estado dos canos e do revestimento. O prazo vai no orçamento." },
      ],
    },
    contact: {
      kicker: "Vamos conversar",
      title: "Conta pra gente o que aconteceu",
      lead: "Pelo WhatsApp costuma ser mais rápido. Se for vazamento que não para, liga direto.",
      call: "Ligar",
      form: {
        title: "Peça um orçamento sem compromisso",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        options: ["Um conserto (vazamento, entupimento, caixa d’água)", "Torneira, descarga ou louça", "Adaptar o banheiro", "Reforma de banheiro ou tubulação", "Outro"],
        message: "Mensagem",
        placeholder: "Conta o que aconteceu e em qual bairro você mora.",
        submit: "Enviar pelo WhatsApp",
        note: "O WhatsApp abre com a sua mensagem pronta. Respondemos no mesmo dia útil.",
      },
    },
    mobileCall: "Ligar",
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "La Llave Azul · Tu fontanero de confianza en Málaga",
    description: "La Llave Azul, fontanero de barrio en Málaga desde hace 22 años: fugas, atascos, termos y baños. Precio por WhatsApp con una foto y factura con IVA.",
    services: [
      {
        slug: "averias-de-fontaneria",
        title: "Averías del día a día",
        summary: "Fugas, atascos, termos, grifos y cisternas: precio por foto y arreglado a la hora acordada.",
        intro: "Cuando algo falla en casa necesitas a alguien que conteste y sepa lo que hace. Nos mandas una foto, te damos precio orientativo y una hora, y en tu casa te confirmamos el precio cerrado antes de tocar nada.",
        includes: [
          "Precio orientativo por WhatsApp con una foto",
          "Visita a la hora acordada",
          "Precio cerrado antes de empezar",
          "Reparación con piezas de calidad",
          "Limpieza de la zona al terminar",
          "Factura con IVA y garantía por escrito",
        ],
        steps: [
          { title: "Foto por WhatsApp", body: "Del grifo, la mancha o el termo. Te contestamos con precio y hora." },
          { title: "Precio cerrado en casa", body: "Lo vemos en persona y te confirmamos el importe." },
          { title: "Arreglado y limpio", body: "Reparamos, probamos contigo y dejamos todo como estaba." },
        ],
        priceFrom: "desde 45 €",
        image: "fon-c-pipe-wall",
        faq: [
          { q: "¿Qué averías atendéis?", a: "Fugas y humedades, atascos, termos y calentadores, grifos, cisternas y sanitarios. Si no es lo nuestro, te decimos a quién llamar." },
          { q: "¿Y si la pieza no la lleváis encima?", a: "Llevamos las piezas más comunes. Si hace falta una concreta, dejamos la avería controlada y volvemos con ella sin cobrar otro desplazamiento." },
          { q: "¿Trabajáis los sábados?", a: "Sí, por la mañana con el horario de ejemplo. Para urgencias fuera de horario, llámanos y te decimos si podemos ir y el recargo." },
        ],
      },
      {
        slug: "banera-por-ducha",
        title: "Cambio de bañera por ducha",
        summary: "Una ducha cómoda y segura, sin escalón, en uno o dos días y con presupuesto cerrado.",
        intro: "Muchas familias nos llaman para que sus mayores puedan ducharse sin miedo. Venimos a verlo sin compromiso, te ayudamos a elegir plato, mampara y grifo, y te damos un presupuesto cerrado con plazo.",
        includes: [
          "Visita y presupuesto sin compromiso",
          "Retirada de la bañera y escombros",
          "Plato antideslizante a ras de suelo",
          "Mampara y grifo termostático",
          "Asidero o asiento abatible si lo necesitas",
        ],
        steps: [
          { title: "Visita sin compromiso", body: "Medimos, vemos las tuberías y te enseñamos opciones." },
          { title: "Presupuesto cerrado", body: "Con materiales, mano de obra y los días que vamos a estar." },
          { title: "Obra cuidada", body: "Protegemos la casa, hacemos el cambio y lo dejamos todo limpio." },
          { title: "Ducha lista", body: "Te explicamos el uso y el mantenimiento, con factura y garantía." },
        ],
        image: "fon-c-bath-shower",
        faq: [
          { q: "¿Se puede hacer sin cambiar todo el baño?", a: "Sí. Solo tocamos la zona de la bañera y rematamos el alicatado alrededor del plato nuevo." },
          { q: "¿Hay ayudas para adaptar el baño?", a: "Algunos ayuntamientos y la Junta de Andalucía dan ayudas para adaptar el baño a personas mayores. Te preparamos el presupuesto y la factura tal y como te los piden." },
          { q: "¿Cuánto se tarda?", a: "Lo normal es uno o dos días, según el estado de las tuberías y el alicatado." },
        ],
      },
    ],
  },
  en: {
    title: "Porch Light Plumbing · Your trusted plumber in Tampa",
    description: "Porch Light Plumbing, Tampa’s neighborhood plumber for 16 years: leaks, clogs, water heaters and bathroom remodels. A price from a photo on WhatsApp, licensed & insured.",
    services: [
      {
        slug: "plumbing-repairs",
        title: "Everyday plumbing repairs",
        summary: "Leaks, clogs, water heaters, faucets and toilets: priced from a photo and fixed at the time we set.",
        intro: "When something breaks at home, you need someone who picks up the phone and knows what they’re doing. Text us a photo, we give you a ballpark price and a time, and at your door we confirm a fixed price before we touch anything.",
        includes: [
          "Ballpark price on WhatsApp from a photo",
          "Service call at the time we agree on",
          "Fixed price before we start",
          "Repair with quality parts",
          "Cleanup when we’re done",
          "Itemized invoice and written warranty",
        ],
        steps: [
          { title: "Photo on WhatsApp", body: "Of the faucet, the stain or the water heater. We reply with a price and a time." },
          { title: "Fixed price at your door", body: "We see it in person and confirm the number." },
          { title: "Fixed and cleaned up", body: "We repair it, test it with you and leave everything the way we found it." },
        ],
        priceFrom: "from $119",
        image: "fon-c-pipe-wall",
        faq: [
          { q: "What kinds of problems do you handle?", a: "Leaks and slab leaks, clogged drains, water heaters, faucets, toilets and fixtures. If it’s not our line of work, we’ll tell you who to call." },
          { q: "What if you don’t have the part on the truck?", a: "We carry the most common parts. If we need something specific, we make the problem safe and come back with it, with no second trip charge." },
          { q: "Do you work Saturdays?", a: "Yes, Saturday mornings in our sample hours. For after-hours emergencies, call us and we’ll tell you whether we can come out and what the rate is." },
        ],
      },
      {
        slug: "tub-to-shower",
        title: "Tub-to-shower conversion",
        summary: "A comfortable, curbless shower, installed in one or two days at a fixed price.",
        intro: "A lot of families call us so an older parent can shower safely. We come out for a free estimate, help you pick the pan, glass door and valve, and give you a fixed quote with a schedule.",
        includes: [
          "Free, no-obligation in-home estimate",
          "Tub removal and debris hauled away",
          "Low-profile, slip-resistant shower pan",
          "Glass shower door and thermostatic valve",
          "Grab bar or fold-down seat if needed",
        ],
        steps: [
          { title: "Free estimate", body: "We measure, check the pipes and walk you through the options." },
          { title: "Fixed quote", body: "Materials, labor and how many days we’ll be there, all in writing." },
          { title: "Careful work", body: "We protect your home, do the conversion and leave everything clean." },
          { title: "Shower ready", body: "We show you how to use and care for it, with an invoice and warranty." },
        ],
        image: "fon-c-bath-shower",
        faq: [
          { q: "Can you do it without redoing the whole bathroom?", a: "Yes. We only work on the tub area and patch the tile around the new pan." },
          { q: "Is there help with the cost?", a: "Some veterans and seniors qualify for home modification grants, for example through the VA. We’ll write up the quote and invoice the way the program asks for them." },
          { q: "How long does it take?", a: "Usually one or two days, depending on the condition of the pipes and the tile." },
        ],
      },
    ],
  },
  pt: {
    title: "Cacimba Encanamentos · Seu encanador de confiança em Fortaleza",
    description: "Cacimba Encanamentos, encanador de bairro em Fortaleza há 19 anos: vazamento, entupimento, caixa d’água e banheiro. Preço pelo WhatsApp com uma foto e nota fiscal.",
    services: [
      {
        slug: "consertos-hidraulicos",
        title: "Consertos do dia a dia",
        summary: "Vazamento, entupimento, caixa d’água, torneira e descarga: preço pela foto e resolvido no horário combinado.",
        intro: "Quando algo quebra em casa, você precisa de alguém que atenda e saiba o que está fazendo. Você manda uma foto, a gente passa um preço aproximado e um horário e, na sua casa, confirma o preço fechado antes de mexer em qualquer coisa.",
        includes: [
          "Preço aproximado pelo WhatsApp com uma foto",
          "Visita no horário combinado",
          "Preço fechado antes de começar",
          "Conserto com peças de qualidade",
          "Limpeza do local no final",
          "Nota fiscal e garantia por escrito",
        ],
        steps: [
          { title: "Foto no WhatsApp", body: "Da torneira, da mancha ou da caixa d’água. Respondemos com preço e horário." },
          { title: "Preço fechado na sua casa", body: "Vemos pessoalmente e confirmamos o valor." },
          { title: "Resolvido e limpo", body: "Consertamos, testamos com você e deixamos tudo como estava." },
        ],
        priceFrom: "a partir de R$ 120",
        image: "fon-c-pipe-wall",
        faq: [
          { q: "Que tipo de problema vocês atendem?", a: "Vazamento e infiltração, entupimento, caixa d’água e boia, torneiras, descargas e louças. Se não for com a gente, indicamos quem chamar." },
          { q: "E se vocês não tiverem a peça na hora?", a: "Levamos as peças mais comuns. Se precisar de uma específica, deixamos o problema controlado e voltamos com ela sem cobrar outra visita." },
          { q: "Vocês trabalham no sábado?", a: "Sim, no sábado de manhã, no horário de exemplo. Para emergência fora do horário, liga e dizemos se dá pra ir e qual o acréscimo." },
        ],
      },
      {
        slug: "banheiro-adaptado",
        title: "Banheiro adaptado sem degrau",
        summary: "Um banho confortável e seguro, sem degrau, feito em um ou dois dias e com orçamento fechado.",
        intro: "Muitas famílias chamam a gente para que os pais ou avós possam tomar banho sem medo. Vamos até aí sem compromisso, ajudamos a escolher o piso, o box e o chuveiro e passamos um orçamento fechado com prazo.",
        includes: [
          "Visita e orçamento sem compromisso",
          "Retirada da banheira ou do degrau do box",
          "Piso antiderrapante nivelado com o banheiro",
          "Box e chuveiro com misturador",
          "Barra de apoio ou banco articulado se precisar",
        ],
        steps: [
          { title: "Visita sem compromisso", body: "Medimos, olhamos os canos e mostramos as opções." },
          { title: "Orçamento fechado", body: "Com material, mão de obra e quantos dias vamos ficar." },
          { title: "Obra caprichada", body: "Protegemos a casa, fazemos a adaptação e deixamos tudo limpo." },
          { title: "Banheiro pronto", body: "Explicamos o uso e a manutenção, com nota e garantia." },
        ],
        image: "fon-c-bath-shower",
        faq: [
          { q: "Dá pra fazer sem reformar o banheiro todo?", a: "Dá. Mexemos só na área do banho e fazemos o acabamento do revestimento em volta." },
          { q: "A barra de apoio segue alguma norma?", a: "Seguimos as alturas e a fixação recomendadas pela NBR 9050 de acessibilidade, ajustando à pessoa que vai usar." },
          { q: "Quanto tempo leva?", a: "Normalmente um ou dois dias, dependendo do estado dos canos e do revestimento." },
        ],
      },
    ],
  },
};
