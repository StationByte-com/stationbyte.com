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

/** Every visible string on the "Avería al momento" home page. */
export type HomeCopy = {
  /** Section ids (URL anchors) in this language, keyed by section. */
  ids: Record<"inicio" | "averias" | "precios" | "servicios" | "zonas" | "contacto", string>;
  nav: { href: string; label: string }[];
  navLabel: string;
  callAria: string;
  hero: {
    pill: string;
    h1a: string;
    h1b: string;
    lead: string;
    callLabel: string;
    callNow: string;
    waPhoto: string;
    rating: string;
    years: string;
    licence: string;
    imgAlt: string;
    feeLabel: string;
    feePrice: string;
    feeNote: string;
  };
  triage: { kicker: string; title: string; intro: string; cta: string; items: { title: string; body: string }[] };
  prices: { kicker: string; title: string; body: string; cta: string; note: string; rows: { name: string; desc: string; price: string }[] };
  services: { kicker: string; title: string; items: { title: string; body: string }[] };
  gallery: { title: string; note: string; items: { img: string; alt: string; caption: string }[] };
  why: { kicker: string; title: string; items: { title: string; body: string }[] };
  process: { kicker: string; title: string; steps: { title: string; body: string }[] };
  zones: { kicker: string; title: string; body: string; city: string; barrios: string; towns: string[] };
  faq: { title: string; items: { q: string; a: string }[] };
  contact: { title1: string; title2: string; body: string; wa: string; address: string; form: FormCopy };
  footer: { line1: string; line2: string; legalLabel: string; legal: string[] };
  mbarCall: string;
};

/** The fictional businesses behind this demo: one in Spain, one in the US and one in Brazil. Numbers are never dialed. */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Fase Viva",
    tagline: "Electricistas de urgencia 24 h en Sevilla",
    city: "Sevilla",
    phoneDisplay: "600 000 041",
    rating: 4.9,
    reviews: 87,
    years: 14,
    areas: ["Sevilla", "Dos Hermanas", "Mairena del Aljarafe", "Camas", "Alcalá de Guadaíra"],
    category: "Electricista",
    hours: "Abierto 24 horas",
    reviewSamples: [
      { name: "Lucía M.", text: "Se fue la luz de toda la casa a las once de la noche. Llegaron en 40 minutos, era el diferencial y me dijeron el precio antes de tocar nada.", when: "hace 2 semanas" },
      { name: "Antonio R.", text: "Nos cambiaron el cuadro eléctrico del piso de mi madre en Dos Hermanas en una mañana. Todo etiquetado y factura con IVA.", when: "hace 1 mes" },
      { name: "Marta G.", text: "Me saltaba el automático cada vez que ponía el horno. Encontraron un enchufe quemado en la cocina y lo dejaron arreglado ese mismo día.", when: "hace 3 meses" },
    ],
    brand: { primary: "#FFC400", onPrimary: "#14161A", secondary: "#14161A", ink: "#14161A", paper: "#F3F1EA" },
  },
  en: {
    name: "Ampwatch Electric",
    tagline: "24/7 emergency electricians in Atlanta",
    city: "Atlanta",
    phoneDisplay: "(404) 555-0117",
    rating: 4.8,
    reviews: 132,
    years: 9,
    areas: ["Atlanta", "Decatur", "Sandy Springs", "Marietta", "Smyrna", "East Point"],
    category: "Electrician",
    hours: "Open 24 hours",
    reviewSamples: [
      { name: "Tasha R.", text: "Half the house went dark at 11pm on a Sunday. They were here in under an hour, found a burned-up breaker and gave me the price before touching anything.", when: "2 weeks ago" },
      { name: "Mike D.", text: "Upgraded the old 100-amp panel in our Decatur bungalow to 200 amps. They pulled the permit, passed inspection the first time and cleaned up after themselves.", when: "1 month ago" },
      { name: "Jennifer L.", text: "Our kitchen GFCI kept tripping the week before Thanksgiving. Fixed in an hour for exactly what they quoted on the phone.", when: "3 months ago" },
    ],
    brand: { primary: "#FFAE00", onPrimary: "#17181C", secondary: "#1A1714", ink: "#17181C", paper: "#F5F2EA" },
  },
  pt: {
    name: "Volta Já Eletricistas",
    tagline: "Eletricista 24 horas em Belo Horizonte",
    city: "Belo Horizonte",
    phoneDisplay: "(31) 90000-0047",
    rating: 4.9,
    reviews: 104,
    years: 12,
    areas: ["Belo Horizonte", "Contagem", "Nova Lima", "Betim", "Sabará", "Santa Luzia"],
    category: "Eletricista",
    hours: "Aberto 24 horas",
    reviewSamples: [
      { name: "Juliana F.", text: "O chuveiro queimou e desarmou o disjuntor às 22h. Chegaram rápido, trocaram a resistência e passaram o valor antes de começar.", when: "há 2 semanas" },
      { name: "Rodrigo A.", text: "Trocaram o quadro de distribuição lá de casa em Contagem com DR e DPS novos. Serviço limpo e tudo explicado.", when: "há 1 mês" },
      { name: "Fernanda L.", text: "Faltou energia só em metade da casa num domingo. Acharam o problema em meia hora e cobraram o combinado.", when: "há 3 meses" },
    ],
    brand: { primary: "#E8E01E", onPrimary: "#14171C", secondary: "#181C22", ink: "#14171C", paper: "#F2F2EC" },
  },
};

export const home: Record<DemoLang, HomeCopy> = {
  es: {
    ids: { inicio: "inicio", averias: "averias", precios: "precios", servicios: "servicios", zonas: "zonas", contacto: "contacto" },
    nav: [
      { href: "#averias", label: "Averías" },
      { href: "#precios", label: "Precios" },
      { href: "#servicios", label: "Servicios" },
      { href: "#zonas", label: "Zonas" },
      { href: "#contacto", label: "Contacto" },
    ],
    navLabel: "Principal",
    callAria: "Llamar al",
    hero: {
      pill: "Urgencias hoy mismo · 24 h, los 365 días",
      h1a: "Electricista en Sevilla.",
      h1b: "Tu avería, arreglada hoy.",
      lead: "¿Se ha ido la luz, salta el diferencial o huele a quemado? Llámanos: te decimos por teléfono qué hacer mientras tanto y vamos con el material en la furgoneta para dejártelo arreglado.",
      callLabel: "Llama ahora",
      callNow: "Llamar ahora",
      waPhoto: "WhatsApp con foto",
      rating: "4,9 · 87 reseñas en Google",
      years: "14 años en Sevilla",
      licence: "Empresa instaladora autorizada",
      imgAlt: "Electricista de Fase Viva con casco trabajando en una instalación",
      feeLabel: "Salida y diagnóstico",
      feePrice: "desde 45 €",
      feeNote: "Te damos el precio cerrado antes de empezar. Sin sorpresas en la factura.",
    },
    triage: {
      kicker: "Averías frecuentes",
      title: "¿Qué te está pasando?",
      intro: "Mientras llegamos, esto es lo que puedes hacer sin riesgo. Si no lo tienes claro, no toques nada y llámanos.",
      cta: "Llamar por esta avería →",
      items: [
        { title: "Me he quedado sin luz en casa", body: "Mira si tus vecinos tienen luz. Si ellos sí, revisa el cuadro: puede haber saltado el general o el ICP." },
        { title: "Salta el diferencial", body: "Baja todos los automáticos, sube el diferencial y ve subiéndolos de uno en uno. Así sabremos qué circuito falla." },
        { title: "Huele a quemado o un enchufe se calienta", body: "Desconecta lo que esté enchufado y baja el automático de esa zona. No lo vuelvas a usar hasta que lo revisemos." },
        { title: "Un enchufe o una zona no tiene corriente", body: "Comprueba si ha bajado algún automático. Si todo está arriba, puede ser una conexión suelta: mejor que la veamos." },
      ],
    },
    prices: {
      kicker: "Precios orientativos",
      title: "Sabrás lo que pagas antes de que empecemos",
      body: "Te damos el precio cerrado tras ver la avería. Si hace falta cambiar alguna pieza, te la enseñamos y te explicamos por qué antes de ponerla.",
      cta: "Presupuesto sin compromiso por WhatsApp",
      note: "Precios de ejemplo. IVA incluido. Desplazamiento en Sevilla capital incluido.",
      rows: [
        { name: "Diagnóstico de avería", desc: "Localizamos el fallo y te damos precio cerrado", price: "desde 45 €" },
        { name: "Cambio de enchufe o interruptor", desc: "Mecanismo estándar, mano de obra incluida", price: "desde 35 €" },
        { name: "Boletín eléctrico (CIE)", desc: "Revisión en tu vivienda y certificado firmado", price: "desde 120 €" },
        { name: "Cambio de cuadro eléctrico", desc: "Diferenciales y automáticos nuevos, según REBT", price: "desde 390 €" },
        { name: "Punto de recarga en garaje", desc: "Cargador de pared y línea desde tu contador", price: "desde 690 €" },
        { name: "Cambio a iluminación LED", desc: "Por punto de luz, con luminaria incluida", price: "desde 25 €" },
      ],
    },
    services: {
      kicker: "Servicios",
      title: "Todo lo eléctrico de tu casa o local",
      items: [
        { title: "Averías y urgencias", body: "Cortes de luz, cortocircuitos, diferenciales que saltan y enchufes quemados." },
        { title: "Cuadros eléctricos", body: "Cambio y ampliación de cuadros antiguos, protecciones nuevas y circuitos separados." },
        { title: "Boletín y certificados", body: "Boletín eléctrico (CIE) para dar de alta la luz, subir potencia o tras una reforma." },
        { title: "Puntos de recarga", body: "Cargador para tu coche eléctrico en garaje propio o comunitario, según la ITC-BT-52." },
        { title: "Iluminación LED", body: "Cambio a LED en casas, locales y zonas comunes. Menos consumo y mejor luz." },
        { title: "Instalaciones nuevas y reformas", body: "Instalación completa de pisos, locales y reformas de cocina o baño. Autoconsumo solar: consúltanos." },
      ],
    },
    gallery: {
      title: "Trabajos recientes en Sevilla",
      note: "Fotos de muestra: se sustituyen por trabajos reales.",
      items: [
        { img: "ele-eu-a-panel-test", alt: "Medición con multímetro en un cuadro eléctrico", caption: "Diagnóstico de avería · Triana" },
        { img: "ele-eu-a-breakers", alt: "Cuadro eléctrico nuevo con automáticos", caption: "Cuadro nuevo · Nervión" },
        { img: "ele-eu-a-wires", alt: "Cableado nuevo durante una instalación", caption: "Recableado de piso · Los Remedios" },
        { img: "ele-a-kitchen-island", alt: "Cocina con isla e iluminación LED", caption: "Iluminación LED en cocina · Tomares" },
      ],
    },
    why: {
      kicker: "Por qué Fase Viva",
      title: "La electricidad no se improvisa",
      items: [
        { title: "Empresa instaladora autorizada", body: "Habilitados en Andalucía para firmar tu boletín eléctrico." },
        { title: "Trabajos conforme al REBT", body: "Seguimos el Reglamento Electrotécnico de Baja Tensión en cada instalación." },
        { title: "Garantía de 12 meses por escrito", body: "Si falla algo de lo que hicimos, volvemos y no te cobramos." },
        { title: "Seguro de responsabilidad civil y factura", body: "Cobertura de 600.000 €. Factura con IVA, que te sirve también para el seguro de hogar." },
      ],
    },
    process: {
      kicker: "Cómo trabajamos",
      title: "Tres pasos, sin esperas",
      steps: [
        { title: "Llamas o mandas un WhatsApp", body: "Si puedes, envía una foto del cuadro. Te decimos cuándo llegamos." },
        { title: "Diagnóstico y precio cerrado", body: "Localizamos el fallo y te decimos cuánto cuesta antes de tocar nada." },
        { title: "Reparado, probado y limpio", body: "Comprobamos protecciones, recogemos y te dejamos factura y garantía." },
      ],
    },
    zones: {
      kicker: "Zonas de servicio",
      title: "Sevilla capital y área metropolitana",
      body: "Tenemos furgonetas repartidas por Sevilla y el área para llegar cuanto antes. ¿No ves tu zona? Pregúntanos.",
      city: "Sevilla capital",
      barrios: "Triana · Nervión · Los Remedios · Macarena · Sevilla Este · Bellavista · Cerro-Amate · Casco Antiguo",
      towns: ["Dos Hermanas", "Alcalá de Guadaíra", "Mairena del Aljarafe", "Tomares", "Bormujos", "San Juan de Aznalfarache", "Camas", "La Rinconada"],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Atendéis urgencias por la noche y en fin de semana?", a: "Sí, las 24 horas, todos los días. Llama al {phone} y, antes de salir, te decimos a qué hora llegamos y cuánto cuesta la salida." },
        { q: "¿Por qué me salta el diferencial?", a: "Suele ser un aparato con fuga (termo, lavadora, horno) o humedad en un enchufe o caja. El diferencial te está protegiendo: no lo puentees. Lo localizamos con medición y te decimos qué hay que cambiar." },
        { q: "¿Qué es el boletín eléctrico y cuándo lo necesito?", a: "Es el Certificado de Instalación Eléctrica (CIE). Lo firma un instalador autorizado y lo piden para dar de alta la luz, subir la potencia o después de una reforma. Si tu boletín tiene más de 20 años, la distribuidora puede pedir uno nuevo." },
        { q: "¿Puedo poner un cargador en el garaje de mi comunidad?", a: "Sí. Basta con comunicarlo a la comunidad; no necesitas su aprobación si el punto es para tu plaza. Hacemos la instalación según la ITC-BT-52 y te informamos de las ayudas o deducciones vigentes." },
      ],
    },
    contact: {
      title1: "¿Es urgente? Llama.",
      title2: "¿No corre prisa? Escríbenos.",
      body: "Respondemos los mensajes de lunes a sábado, de 8:00 a 20:00. Para urgencias, el teléfono siempre es lo más rápido.",
      wa: "Escribir por WhatsApp",
      address: "Fase Viva · Electricistas de urgencia en Sevilla y área metropolitana",
      form: {
        title: "Pide presupuesto",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        options: ["Avería", "Boletín o certificado", "Cuadro eléctrico", "Punto de recarga", "Iluminación LED", "Instalación nueva o reforma", "Otro"],
        message: "Cuéntanos qué pasa",
        submit: "Enviar solicitud",
        privacy: "Usamos tus datos solo para responderte. Al enviar se abre WhatsApp con tu mensaje.",
        intro: "Hola, quiero pedir presupuesto.",
      },
    },
    footer: {
      line1: "Fase Viva · Electricistas 24 h en Sevilla",
      line2: "Empresa instaladora autorizada · Sevilla y área metropolitana",
      legalLabel: "Legal",
      legal: ["Aviso legal", "Política de privacidad", "Cookies"],
    },
    mbarCall: "Llamar",
  },
  en: {
    ids: { inicio: "top", averias: "emergencies", precios: "pricing", servicios: "services", zonas: "service-area", contacto: "contact" },
    nav: [
      { href: "#emergencies", label: "Emergencies" },
      { href: "#pricing", label: "Pricing" },
      { href: "#services", label: "Services" },
      { href: "#service-area", label: "Service area" },
      { href: "#contact", label: "Contact" },
    ],
    navLabel: "Main",
    callAria: "Call",
    hero: {
      pill: "Emergency service today · 24/7, 365 days a year",
      h1a: "Atlanta electrician.",
      h1b: "Your outage, fixed today.",
      lead: "Lights out, a breaker that won’t stay on, or something that smells like it’s burning? Call us. We’ll walk you through staying safe over the phone, then show up with the parts on the truck to fix it right.",
      callLabel: "Call now",
      callNow: "Call now",
      waPhoto: "Send a photo on WhatsApp",
      rating: "4.8 · 132 Google reviews",
      years: "9 years in Atlanta",
      licence: "Licensed & insured",
      imgAlt: "Ampwatch Electric electrician in a hard hat working on a service panel",
      feeLabel: "Service call & diagnosis",
      feePrice: "from $89",
      feeNote: "Upfront price before we start. No surprises on the bill.",
    },
    triage: {
      kicker: "Common problems",
      title: "What’s going on?",
      intro: "While we’re on the way, here’s what you can safely do. If you’re not sure, don’t touch anything and call us.",
      cta: "Call about this →",
      items: [
        { title: "The whole house lost power", body: "Check whether your neighbors have power. If they do, look at your breaker panel: the main breaker may have tripped." },
        { title: "A breaker keeps tripping", body: "Unplug everything on that circuit and reset the breaker once. If it trips again with nothing plugged in, leave it off and call us." },
        { title: "Burning smell or a hot outlet", body: "Unplug whatever’s in it and switch off the breaker for that circuit. Don’t use it again until we’ve checked it." },
        { title: "An outlet or room has no power", body: "Look for a tripped breaker, then press RESET on the GFCI outlets in the kitchen, bathrooms, garage and outside. Still dead? It may be a loose connection, so let us take a look." },
      ],
    },
    prices: {
      kicker: "Upfront pricing",
      title: "Know the price before we start",
      body: "You get a firm price once we’ve found the problem. If parts are needed, we show you and explain them before we install anything.",
      cta: "Get a free estimate on WhatsApp",
      note: "Sample prices, parts and labor included. No trip charge inside I-285.",
      rows: [
        { name: "Troubleshooting & diagnosis", desc: "We find the problem and give you a firm price", price: "from $89" },
        { name: "Outlet or switch replacement", desc: "Standard device, labor included", price: "from $129" },
        { name: "GFCI outlet install", desc: "Kitchen, bath, garage or outdoor, to NEC code", price: "from $165" },
        { name: "Panel upgrade to 200 amps", desc: "New panel and breakers, permit and inspection included", price: "from $2,400" },
        { name: "Level 2 EV charger install", desc: "Dedicated 240V circuit in your garage, permitted", price: "from $950" },
        { name: "LED recessed lighting", desc: "Per light, IC-rated, installed", price: "from $145" },
      ],
    },
    services: {
      kicker: "Services",
      title: "Everything electrical in your home or business",
      items: [
        { title: "Emergency repairs", body: "Outages, short circuits, tripping breakers and scorched outlets." },
        { title: "Panel upgrades", body: "Fuse boxes and worn-out 100-amp panels replaced with a new 200-amp panel." },
        { title: "GFCI & AFCI protection", body: "GFCI outlets wherever code calls for them and AFCI breakers for bedrooms and living areas." },
        { title: "EV chargers", body: "A Level 2 charger in your garage or driveway on its own 240V circuit, permitted and inspected." },
        { title: "LED lighting", body: "Recessed, under-cabinet and outdoor lighting. Lower bills, better light." },
        { title: "Rewiring & remodels", body: "Whole-home rewires, kitchen and bath remodels and basement finishes. Ask us about generators." },
      ],
    },
    gallery: {
      title: "Recent jobs around Atlanta",
      note: "Sample photos: swapped for real jobs.",
      items: [
        { img: "ele-us-a-panel-test", alt: "Testing a breaker panel with a multimeter", caption: "Troubleshooting · Midtown" },
        { img: "ele-us-a-breakers", alt: "New breaker panel with new breakers", caption: "Panel upgrade · Kirkwood" },
        { img: "ele-us-a-wires", alt: "New wiring during a rewire", caption: "Bungalow rewire · Grant Park" },
        { img: "ele-a-kitchen-island", alt: "Kitchen island with LED lighting", caption: "Kitchen LEDs · Decatur" },
      ],
    },
    why: {
      kicker: "Why Ampwatch",
      title: "Electrical work is no place for guesswork",
      items: [
        { title: "Licensed & insured", body: "A licensed Georgia electrical contractor with full liability coverage." },
        { title: "Built to NEC code", body: "Every job meets the National Electrical Code, with permits pulled whenever the work calls for one." },
        { title: "1-year written warranty", body: "If anything we did fails, we come back and fix it free." },
        { title: "Upfront pricing, itemized invoice", body: "You approve the price before we start, and the invoice matches it." },
      ],
    },
    process: {
      kicker: "How it works",
      title: "Three steps, no waiting around",
      steps: [
        { title: "Call or send a WhatsApp", body: "Send a photo of your breaker panel if you can. We’ll give you an arrival window." },
        { title: "Diagnosis and a firm price", body: "We find the problem and tell you the cost before we touch anything." },
        { title: "Fixed, tested and cleaned up", body: "We test the circuits, clean up and leave you an invoice and warranty." },
      ],
    },
    zones: {
      kicker: "Service area",
      title: "Atlanta and the metro area",
      body: "Our trucks are spread across metro Atlanta so we can get to you fast. Don’t see your area? Just ask.",
      city: "City of Atlanta",
      barrios: "Midtown · Buckhead · Virginia-Highland · Inman Park · Grant Park · Kirkwood · West End · East Atlanta",
      towns: ["Decatur", "Sandy Springs", "Marietta", "Smyrna", "East Point", "Brookhaven", "Dunwoody", "Tucker"],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Do you take emergency calls at night and on weekends?", a: "Yes, 24 hours a day, every day. Call {phone} and we’ll tell you when we can get there and what the service call costs before we head out." },
        { q: "Why does my breaker keep tripping?", a: "Usually it’s an overloaded circuit (a space heater and a microwave on the same line), a failing appliance, or a short in an outlet or fixture. The breaker is protecting you, so never tape it on or swap in a bigger one. We trace the cause with test equipment and tell you what needs fixing." },
        { q: "Do I need a panel upgrade?", a: "If you have a fuse box or a 60- or 100-amp panel, or you’re adding an EV charger, heat pump or hot tub, probably. We run a load calculation first, pull the permit and schedule the city or county inspection." },
        { q: "Can you install an EV charger in my garage?", a: "Yes. A Level 2 charger needs its own 240V circuit. We check your panel capacity, pull the permit and let you know about any utility rebates available at the time." },
      ],
    },
    contact: {
      title1: "Emergency? Call.",
      title2: "Not urgent? Message us.",
      body: "We answer messages Monday through Saturday, 8am to 8pm. For emergencies, calling is always fastest.",
      wa: "Message us on WhatsApp",
      address: "Ampwatch Electric · 24/7 emergency electricians across metro Atlanta",
      form: {
        title: "Get a free estimate",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        options: ["Emergency repair", "Panel upgrade", "GFCI outlets", "EV charger", "LED lighting", "Rewiring or remodel", "Other"],
        message: "Tell us what’s going on",
        submit: "Send request",
        privacy: "We only use your info to get back to you. Sending opens WhatsApp with your message.",
        intro: "Hi, I’d like a free estimate.",
      },
    },
    footer: {
      line1: "Ampwatch Electric · 24/7 electricians in Atlanta",
      line2: "Licensed & insured · Atlanta and the metro area",
      legalLabel: "Legal",
      legal: ["Terms of use", "Privacy policy", "Cookies"],
    },
    mbarCall: "Call",
  },
  pt: {
    ids: { inicio: "inicio", averias: "panes", precios: "precos", servicios: "servicos", zonas: "regioes", contacto: "contato" },
    nav: [
      { href: "#panes", label: "Panes" },
      { href: "#precos", label: "Preços" },
      { href: "#servicos", label: "Serviços" },
      { href: "#regioes", label: "Regiões" },
      { href: "#contato", label: "Contato" },
    ],
    navLabel: "Principal",
    callAria: "Ligar para",
    hero: {
      pill: "Atendimento de emergência hoje · 24 h, todo dia",
      h1a: "Eletricista em BH.",
      h1b: "Sua pane resolvida hoje.",
      lead: "Acabou a luz, o disjuntor não para de desarmar ou está com cheiro de queimado? Liga pra gente: a gente orienta você pelo telefone e chega com o material no carro para deixar tudo funcionando.",
      callLabel: "Ligue agora",
      callNow: "Ligar agora",
      waPhoto: "WhatsApp com foto",
      rating: "4,9 · 104 avaliações no Google",
      years: "12 anos em Belo Horizonte",
      licence: "Instalações conforme a NBR 5410",
      imgAlt: "Eletricista da Volta Já de capacete trabalhando numa instalação",
      feeLabel: "Visita e diagnóstico",
      feePrice: "a partir de R$ 150",
      feeNote: "Preço fechado antes de começar. Pix, cartão ou parcelamento, sem surpresa na hora de pagar.",
    },
    triage: {
      kicker: "Panes mais comuns",
      title: "O que está acontecendo?",
      intro: "Enquanto a gente chega, veja o que dá para fazer com segurança. Na dúvida, não mexa em nada e ligue.",
      cta: "Ligar sobre esse problema →",
      items: [
        { title: "Fiquei sem luz em casa", body: "Veja se os vizinhos têm energia. Se eles têm, confira o quadro: pode ter caído o disjuntor geral ou o DR." },
        { title: "O DR fica desarmando", body: "Desligue todos os disjuntores, religue o DR e vá ligando um por um. Assim descobrimos qual circuito está com problema." },
        { title: "Cheiro de queimado ou tomada esquentando", body: "Tire tudo da tomada e desligue o disjuntor daquele circuito. Não use de novo até a gente avaliar." },
        { title: "Chuveiro ou um cômodo sem energia", body: "Confira se algum disjuntor caiu. Se está tudo ligado, pode ser resistência queimada ou fio solto: melhor a gente ver." },
      ],
    },
    prices: {
      kicker: "Preços de referência",
      title: "Você sabe quanto vai pagar antes de começar",
      body: "Passamos o preço fechado depois de ver a pane. Se precisar de material, mostramos e explicamos antes de instalar.",
      cta: "Pedir orçamento pelo WhatsApp",
      note: "Preços de exemplo. Material básico e deslocamento em Belo Horizonte inclusos. Aceitamos Pix e parcelamos no cartão.",
      rows: [
        { name: "Diagnóstico de pane", desc: "Achamos a falha e passamos o preço fechado", price: "a partir de R$ 150" },
        { name: "Troca de tomada ou interruptor", desc: "Peça nova no padrão brasileiro, com mão de obra", price: "a partir de R$ 90" },
        { name: "Chuveiro queimado", desc: "Troca de resistência e revisão do disjuntor e da fiação", price: "a partir de R$ 120" },
        { name: "Troca do quadro de distribuição", desc: "Disjuntores novos, DR e DPS conforme a NBR 5410", price: "a partir de R$ 1.200" },
        { name: "Carregador de carro elétrico", desc: "Wallbox na garagem com circuito exclusivo", price: "a partir de R$ 2.900" },
        { name: "Troca para iluminação LED", desc: "Por ponto de luz, com luminária inclusa", price: "a partir de R$ 60" },
      ],
    },
    services: {
      kicker: "Serviços",
      title: "Toda a parte elétrica da sua casa ou loja",
      items: [
        { title: "Panes e emergências", body: "Falta de energia, curto-circuito, DR que desarma e tomadas derretidas." },
        { title: "Quadros de distribuição", body: "Troca de quadros antigos com fusível, disjuntores novos e circuitos separados." },
        { title: "Padrão de entrada", body: "Troca e adequação do padrão para ligação nova ou aumento de carga junto à CEMIG." },
        { title: "Carregador veicular", body: "Wallbox para o seu carro elétrico em casa ou na vaga do prédio." },
        { title: "Iluminação LED", body: "Spots, fitas LED e sancas em casas, lojas e áreas comuns. Conta menor e luz melhor." },
        { title: "Instalações novas e reformas", body: "Instalação completa de apartamento, casa ou loja e parte elétrica de reforma. Energia solar: consulte." },
      ],
    },
    gallery: {
      title: "Serviços recentes em BH",
      note: "Fotos de exemplo: são trocadas por serviços reais.",
      items: [
        { img: "ele-eu-a-panel-test", alt: "Medição com multímetro num quadro de distribuição", caption: "Diagnóstico de pane · Savassi" },
        { img: "ele-eu-a-breakers", alt: "Quadro de distribuição novo com disjuntores", caption: "Quadro novo · Buritis" },
        { img: "ele-eu-a-wires", alt: "Fiação nova durante uma instalação", caption: "Troca de fiação · Santa Efigênia" },
        { img: "ele-a-kitchen-island", alt: "Cozinha com ilha e iluminação LED", caption: "LED na cozinha · Nova Lima" },
      ],
    },
    why: {
      kicker: "Por que a Volta Já",
      title: "Com eletricidade não dá pra improvisar",
      items: [
        { title: "Eletricistas com NR-10", body: "Equipe treinada em segurança para trabalhar com eletricidade." },
        { title: "Tudo conforme a NBR 5410", body: "Seguimos a norma de instalações elétricas de baixa tensão em cada serviço." },
        { title: "Garantia de 12 meses por escrito", body: "Se algo que fizemos der problema, voltamos sem custo." },
        { title: "Nota fiscal e seguro", body: "Serviço com nota fiscal e seguro de responsabilidade civil." },
      ],
    },
    process: {
      kicker: "Como trabalhamos",
      title: "Três passos, sem enrolação",
      steps: [
        { title: "Você liga ou manda um WhatsApp", body: "Se puder, mande uma foto do quadro. Dizemos a que horas chegamos." },
        { title: "Diagnóstico e preço fechado", body: "Achamos o defeito e falamos quanto fica antes de mexer em qualquer coisa." },
        { title: "Consertado, testado e limpo", body: "Testamos as proteções, deixamos tudo limpo e entregamos nota fiscal e garantia." },
      ],
    },
    zones: {
      kicker: "Regiões atendidas",
      title: "BH e Região Metropolitana",
      body: "Temos equipes espalhadas pela cidade para chegar rápido. Não achou seu bairro? É só perguntar.",
      city: "Belo Horizonte",
      barrios: "Savassi · Funcionários · Lourdes · Pampulha · Buritis · Castelo · Santa Efigênia · Barreiro · Venda Nova",
      towns: ["Contagem", "Nova Lima", "Betim", "Sabará", "Santa Luzia", "Ribeirão das Neves", "Vespasiano", "Lagoa Santa"],
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        { q: "Vocês atendem de madrugada e no fim de semana?", a: "Sim, 24 horas, todos os dias. Ligue para {phone} e dizemos a que horas conseguimos chegar e quanto custa a visita antes de sair." },
        { q: "Por que o DR fica desarmando?", a: "Normalmente é um aparelho com fuga de corrente (chuveiro, máquina de lavar, forno) ou umidade numa tomada ou caixa. O DR está protegendo você: nunca faça gambiarra para ele parar de desarmar. Localizamos com medição e dizemos o que precisa trocar." },
        { q: "Meu chuveiro queimou. Vale trocar só a resistência?", a: "Na maioria das vezes, sim. Mas se a resistência queima com frequência, o problema pode estar no disjuntor ou no fio, que precisam aguentar a potência do chuveiro. Conferimos tudo na mesma visita." },
        { q: "Posso instalar um carregador na garagem do prédio?", a: "Sim, com autorização do condomínio e um circuito exclusivo a partir do seu medidor. Avaliamos a carga disponível, ajudamos com o pedido ao síndico e entregamos a instalação testada." },
      ],
    },
    contact: {
      title1: "É urgente? Ligue.",
      title2: "Sem pressa? Mande mensagem.",
      body: "Respondemos as mensagens de segunda a sábado, das 8h às 20h. Para emergências, o telefone é sempre mais rápido.",
      wa: "Chamar no WhatsApp",
      address: "Volta Já Eletricistas · Eletricista 24 horas em BH e Região Metropolitana",
      form: {
        title: "Peça um orçamento",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        options: ["Pane elétrica", "Chuveiro", "Quadro de distribuição", "Padrão de entrada", "Carregador veicular", "Iluminação LED", "Instalação nova ou reforma", "Outro"],
        message: "Conte o que está acontecendo",
        submit: "Enviar pedido",
        privacy: "Usamos seus dados só para responder. Ao enviar, o WhatsApp abre com a sua mensagem.",
        intro: "Olá, quero pedir um orçamento.",
      },
    },
    footer: {
      line1: "Volta Já Eletricistas · Eletricista 24 h em Belo Horizonte",
      line2: "Instalações conforme a NBR 5410 · BH e Região Metropolitana",
      legalLabel: "Informações legais",
      legal: ["Termos de uso", "Política de privacidade", "Cookies"],
    },
    mbarCall: "Ligar",
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Electricista en Sevilla 24 h · Fase Viva",
    description: "Fase Viva, electricista urgente en Sevilla: averías, diferenciales que saltan, cuadros y boletines. Salida y diagnóstico desde 45 €, precio cerrado antes de empezar.",
    services: [
      {
        slug: "reparacion-de-averias",
        title: "Reparación de averías eléctricas",
        summary: "Cortes de luz, diferenciales que saltan y enchufes quemados: localizamos el fallo y lo dejamos arreglado hoy.",
        intro: "Si te has quedado sin luz o el diferencial no deja de saltar, llámanos. Te guiamos por teléfono para que estés seguro mientras llegamos y venimos con el material habitual en la furgoneta para resolverlo en la primera visita.",
        includes: [
          "Orientación por teléfono o WhatsApp antes de salir",
          "Desplazamiento en Sevilla capital y diagnóstico con medición",
          "Precio cerrado antes de reparar nada",
          "Sustitución de mecanismos, automáticos o diferenciales dañados",
          "Prueba de todas las protecciones al terminar",
          "Factura con IVA y garantía de 12 meses",
        ],
        steps: [
          { title: "Nos llamas", body: "Te decimos qué comprobar en el cuadro y a qué hora llegamos." },
          { title: "Localizamos el fallo", body: "Medimos circuito a circuito y te damos el precio cerrado." },
          { title: "Lo reparamos y probamos", body: "Cambiamos lo necesario, comprobamos protecciones y recogemos." },
        ],
        priceFrom: "desde 45 €",
        image: "ele-eu-a-emergency-repair",
        faq: [
          { q: "¿Cuánto tardáis en llegar?", a: "En Sevilla capital solemos llegar en menos de dos horas. Al llamar te damos una hora concreta." },
          { q: "¿Cobráis la salida si al final no hago la reparación?", a: "La salida y el diagnóstico se cobran aparte (desde 45 €). Si nos encargas la reparación, te lo descontamos del total." },
          { q: "¿Trabajáis de noche y en festivos?", a: "Sí, atendemos urgencias las 24 horas. El recargo nocturno o en festivo te lo decimos por teléfono antes de ir." },
        ],
      },
      {
        slug: "cambio-de-cuadro-electrico",
        title: "Cambio de cuadro eléctrico",
        summary: "Cuadro nuevo con diferenciales y automáticos por circuito, según el REBT y con su certificado.",
        intro: "Un cuadro antiguo con fusibles o sin diferencial no protege a tu familia. Lo sustituimos por uno nuevo, separamos los circuitos para que una avería no deje toda la casa a oscuras y te dejamos la documentación en regla.",
        includes: [
          "Revisión previa de la instalación y la toma de tierra",
          "Cuadro nuevo con diferenciales y magnetotérmicos homologados",
          "Circuitos separados para cocina, baños, aire acondicionado y enchufes",
          "Protección contra sobretensiones si la instalación lo pide",
          "Etiquetado de cada circuito",
          "Certificado de instalación cuando hace falta",
        ],
        steps: [
          { title: "Visita y medición", body: "Vemos el cuadro actual, el cableado y la potencia contratada." },
          { title: "Presupuesto cerrado", body: "Te decimos qué incluye y cuánto tiempo estarás sin luz (normalmente medio día)." },
          { title: "Montaje y pruebas", body: "Instalamos el cuadro, probamos cada protección y te explicamos cómo usarlo." },
        ],
        priceFrom: "desde 390 €",
        image: "ele-eu-a-panel-upgrade",
        faq: [
          { q: "¿Cómo sé si tengo que cambiar el cuadro?", a: "Si tiene fusibles, no tiene diferencial, salta a menudo o se calienta, conviene cambiarlo. Te lo confirmamos tras verlo." },
          { q: "¿Cuánto tiempo me quedo sin luz?", a: "En un piso normal, entre tres y cinco horas. Quedamos contigo el día antes para que te organices." },
          { q: "¿Necesito boletín nuevo después?", a: "Depende del alcance. Si cambia la instalación de forma importante, tramitamos el certificado; te lo indicamos en el presupuesto." },
        ],
      },
    ],
  },
  en: {
    title: "Ampwatch Electric · 24/7 Electrician in Atlanta, GA",
    description: "Ampwatch Electric, 24/7 emergency electrician in Atlanta: outages, tripping breakers, panel upgrades, GFCI outlets and EV chargers. Service call from $89, upfront price before we start.",
    services: [
      {
        slug: "emergency-electrical-repair",
        title: "Emergency electrical repair",
        summary: "Outages, tripping breakers and scorched outlets: we find the problem and fix it the same day.",
        intro: "If you’ve lost power or a breaker won’t stay on, give us a call. We’ll talk you through staying safe until we get there, and every truck carries the common parts so we can fix it on the first visit.",
        includes: [
          "Advice by phone or WhatsApp before we head out",
          "Service call anywhere in metro Atlanta and diagnosis with test equipment",
          "A firm price before any repair",
          "Replacement of damaged outlets, switches, breakers or GFCIs",
          "Every circuit tested before we leave",
          "Itemized invoice and a 1-year warranty",
        ],
        steps: [
          { title: "You call us", body: "We tell you what to check at the panel and when we’ll arrive." },
          { title: "We find the problem", body: "We test circuit by circuit and give you a firm price." },
          { title: "We fix and test", body: "We replace what’s needed, test everything and clean up." },
        ],
        priceFrom: "from $89",
        image: "ele-us-a-emergency-repair",
        faq: [
          { q: "How fast can you get here?", a: "Inside the Perimeter we usually arrive in under two hours. You get an arrival window when you call." },
          { q: "Do you charge for the service call if I don’t go ahead?", a: "The service call and diagnosis are billed separately (from $89). If you go ahead with the repair, we credit it toward the total." },
          { q: "Do you work nights and holidays?", a: "Yes, we take emergency calls 24/7. We tell you any after-hours rate on the phone before we come out." },
        ],
      },
      {
        slug: "panel-upgrade",
        title: "Electrical panel upgrade",
        summary: "A new 200-amp panel with the right breaker for every circuit, permitted and inspected to NEC code.",
        intro: "An old fuse box or a 100-amp panel can’t keep up with a modern home, and some older panels are a real fire risk. We replace it with a new 200-amp panel, add AFCI and GFCI protection where code requires it, and handle the permit and inspection.",
        includes: [
          "Load calculation and a check of your service and grounding",
          "New 200-amp panel with new breakers",
          "AFCI and GFCI protection where the NEC requires it",
          "Whole-home surge protector",
          "Every circuit clearly labeled",
          "Permit pulled and city or county inspection scheduled",
        ],
        steps: [
          { title: "Walkthrough and load calc", body: "We look at your current panel, wiring and grounding." },
          { title: "Firm quote", body: "We tell you what’s included and how long the power will be off (usually most of a day)." },
          { title: "Install and inspection", body: "We install the panel, test every circuit and meet the inspector." },
        ],
        priceFrom: "from $2,400",
        image: "ele-us-a-panel-upgrade",
        faq: [
          { q: "How do I know if I need a new panel?", a: "If it has fuses, is 100 amps or less, trips often or feels warm to the touch, it’s worth replacing. We’ll confirm once we’ve seen it." },
          { q: "How long will the power be off?", a: "In a typical house, six to eight hours. We schedule the day in advance so you can plan around it." },
          { q: "Do you handle the permit?", a: "Yes. We pull the permit, coordinate the reconnect with the utility and meet the inspector, so you don’t have to." },
        ],
      },
    ],
  },
  pt: {
    title: "Eletricista 24 horas em Belo Horizonte · Volta Já Eletricistas",
    description: "Volta Já Eletricistas, eletricista de emergência em BH: falta de energia, DR desarmando, chuveiro queimado, quadros e padrão de entrada. Visita e diagnóstico a partir de R$ 150, preço fechado antes de começar.",
    services: [
      {
        slug: "conserto-de-panes-eletricas",
        title: "Conserto de panes elétricas",
        summary: "Falta de energia, DR desarmando e tomadas queimadas: achamos a falha e deixamos tudo funcionando hoje.",
        intro: "Se você ficou sem luz ou o DR não para de desarmar, ligue pra gente. Orientamos pelo telefone para você ficar seguro até a nossa chegada, e a van leva o material mais usado para resolver logo na primeira visita.",
        includes: [
          "Orientação por telefone ou WhatsApp antes de sair",
          "Deslocamento em Belo Horizonte e diagnóstico com medição",
          "Preço fechado antes de consertar qualquer coisa",
          "Troca de tomadas, disjuntores, DR ou resistência de chuveiro",
          "Teste de todas as proteções no final",
          "Nota fiscal e garantia de 12 meses",
        ],
        steps: [
          { title: "Você liga", body: "Dizemos o que conferir no quadro e a que horas chegamos." },
          { title: "Achamos a falha", body: "Medimos circuito por circuito e passamos o preço fechado." },
          { title: "Consertamos e testamos", body: "Trocamos o necessário, testamos as proteções e deixamos tudo limpo." },
        ],
        priceFrom: "a partir de R$ 150",
        image: "ele-eu-a-emergency-repair",
        faq: [
          { q: "Quanto tempo vocês demoram para chegar?", a: "Em Belo Horizonte, normalmente em menos de duas horas. Quando você liga, já passamos um horário." },
          { q: "Vocês cobram a visita se eu não fizer o conserto?", a: "A visita com diagnóstico é cobrada à parte (a partir de R$ 150). Se você aprovar o conserto, descontamos do total." },
          { q: "Trabalham de madrugada e em feriado?", a: "Sim, atendemos emergências 24 horas. Se houver adicional noturno ou de feriado, avisamos pelo telefone antes de sair." },
        ],
      },
      {
        slug: "troca-de-quadro-de-distribuicao",
        title: "Troca de quadro de distribuição",
        summary: "Quadro novo com disjuntores por circuito, DR e DPS, conforme a NBR 5410.",
        intro: "Quadro antigo com fusível ou sem DR não protege a sua família. Trocamos por um quadro novo, separamos os circuitos para que uma pane não deixe a casa inteira no escuro e entregamos tudo identificado e testado.",
        includes: [
          "Avaliação prévia da instalação e do aterramento",
          "Quadro novo com disjuntores e DR certificados pelo Inmetro",
          "Circuitos separados para chuveiro, cozinha, ar-condicionado e tomadas",
          "DPS contra surtos e raios",
          "Identificação de cada circuito",
          "Laudo da instalação quando necessário",
        ],
        steps: [
          { title: "Visita e medição", body: "Vemos o quadro atual, a fiação e a carga da casa." },
          { title: "Orçamento fechado", body: "Dizemos o que está incluso e quanto tempo você fica sem energia (normalmente meio dia)." },
          { title: "Montagem e testes", body: "Instalamos o quadro, testamos cada proteção e explicamos como usar." },
        ],
        priceFrom: "a partir de R$ 1.200",
        image: "ele-eu-a-panel-upgrade",
        faq: [
          { q: "Como sei se preciso trocar o quadro?", a: "Se ainda tem fusível, não tem DR, desarma toda hora ou esquenta, vale a pena trocar. Confirmamos depois de ver." },
          { q: "Quanto tempo fico sem energia?", a: "Num apartamento comum, de três a cinco horas. Combinamos o dia com antecedência." },
          { q: "Preciso trocar o padrão de entrada também?", a: "Só se você for aumentar a carga ou se o padrão estiver fora das normas da CEMIG. Dizemos no orçamento." },
        ],
      },
    ],
  },
};
