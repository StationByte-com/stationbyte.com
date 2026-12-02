import type { DemoCopy, DemoLang } from "../types";

type Item = { title: string; body: string };

/** Every visible string on the "Precio a la vista" home page, per language. */
export type HomeCopy = {
  navLabel: string;
  nav: { id: string; label: string }[];
  callAria: string;
  hero: {
    kicker: string;
    title: string;
    lead: string;
    call: string;
    wa: string;
    yearsValue: string;
    yearsLabel: string;
    invoiceValue: string;
    invoiceLabel: string;
  };
  receipt: {
    label: string;
    number: string;
    job: string;
    lines: [string, string][];
    totals: [string, string][];
    total: [string, string];
    note: string;
    stamp: string;
  };
  commitments: { kicker: string; title: string; lead: string; items: Item[] };
  prices: { kicker: string; title: string; note: string; tableLabel: string; rows: { title: string; incl: string; price: string }[] };
  services: { kicker: string; title: string; lead: string };
  process: { kicker: string; title: string; stepLabel: string; steps: Item[] };
  gallery: { kicker: string; title: string; note: string; items: { image: string; alt: string; caption: string; place: string }[] };
  hours: { kicker: string; title: string; rows: [string, string][]; note: string };
  zones: { kicker: string; title: string; cityLabel: string; city: string[]; aroundLabel: string; note: string };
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
      { id: "compromisos", label: "Compromisos" },
      { id: "tarifas", label: "Tarifas" },
      { id: "servicios", label: "Servicios" },
      { id: "opiniones", label: "Opiniones" },
      { id: "zonas", label: "Horario y zonas" },
    ],
    callAria: "Llamar al",
    hero: {
      kicker: "Fontanería en Málaga · Fugas · Atascos · Termos · Baños",
      title: "Fontanería en Málaga con el precio por escrito antes de empezar.",
      lead: "Te enseñamos el desglose: desplazamiento, mano de obra, piezas e IVA. Reparamos solo cuando das el visto bueno. Si decides no seguir, pagas únicamente lo que acordamos por teléfono.",
      call: "Llamar al",
      wa: "Pedir precio por WhatsApp",
      yearsValue: "14 años",
      yearsLabel: "de oficio en Málaga",
      invoiceValue: "Factura",
      invoiceLabel: "con IVA, siempre",
    },
    receipt: {
      label: "Presupuesto",
      number: "Ejemplo",
      job: "Cambio de termo eléctrico 80 L · Teatinos",
      lines: [
        ["Desplazamiento", "25,00 €"],
        ["Mano de obra · 2 h", "70,00 €"],
        ["Termo 80 L", "249,00 €"],
        ["Racores y válvula", "18,00 €"],
        ["Retirada del termo viejo", "incluida"],
      ],
      totals: [
        ["Base imponible", "362,00 €"],
        ["IVA 21 %", "76,02 €"],
      ],
      total: ["Total cerrado", "438,02 €"],
      note: "Si al abrir aparece algo distinto, paramos y te lo decimos antes de seguir. Nada se añade sin tu permiso.",
      stamp: "Aceptado antes de empezar",
    },
    commitments: {
      kicker: "Por qué Cuenta Clara",
      title: "Cinco compromisos que van en cada factura",
      lead: "Lo primero que nos dice casi cualquier cliente nuevo es que le da miedo la factura. Por eso lo ponemos todo por escrito.",
      items: [
        { title: "Precio cerrado antes de empezar", body: "Tras revisar, te damos el total. Empezamos solo con tu visto bueno." },
        { title: "Sin recargos sorpresa", body: "Desplazamiento y recargo de urgencia o festivo, si los hay, se dicen por teléfono." },
        { title: "Factura con IVA y desglose", body: "Piezas y horas por separado. Sirve para tu seguro o tu comunidad." },
        { title: "Garantía por escrito", body: "Si la reparación falla dentro de la garantía, volvemos sin coste." },
        { title: "Casa limpia al terminar", body: "Protegemos el suelo, recogemos y nos llevamos las piezas viejas." },
      ],
    },
    prices: {
      kicker: "Servicios y tarifas",
      title: "Qué hacemos y desde cuánto",
      note: "Precios orientativos de ejemplo, sin IVA. El negocio confirma sus tarifas. El precio final siempre va por escrito.",
      tableLabel: "Tarifas orientativas",
      rows: [
        { title: "Fugas y humedades", incl: "Localización, reparación de tubería vista o empotrada, llaves de paso.", price: "desde 50 €" },
        { title: "Desatascos", incl: "Fregaderos, duchas, inodoros y bajantes con máquina.", price: "desde 60 €" },
        { title: "Termos y calentadores", incl: "Revisión, reparación y cambio de termo eléctrico o calentador de gas.", price: "desde 45 €" },
        { title: "Grifos y cisternas", incl: "Cambio de grifería, mecanismos de cisterna, latiguillos.", price: "desde 45 €" },
        { title: "Instalaciones de baño", incl: "Bañera por plato de ducha, sanitarios, mamparas y tuberías nuevas.", price: "tras visita" },
      ],
    },
    services: {
      kicker: "Servicios en detalle",
      title: "Dos trabajos, con todo lo que incluyen",
      lead: "Qué hacemos, en qué orden y qué preguntas nos hacen, en su propia página.",
    },
    process: {
      kicker: "Proceso",
      title: "Cuatro pasos y ni una línea de letra pequeña",
      stepLabel: "Paso",
      steps: [
        { title: "Nos cuentas la avería", body: "Por teléfono o WhatsApp, mejor con una foto." },
        { title: "Precio orientativo y hora", body: "Te decimos el rango de precio, el desplazamiento y cuándo podemos ir." },
        { title: "Presupuesto cerrado", body: "En tu casa, por escrito o por WhatsApp. Tú decides si seguimos." },
        { title: "Factura y garantía", body: "Probamos contigo y te dejamos los dos documentos." },
      ],
    },
    gallery: {
      kicker: "Trabajos",
      title: "Cada foto, con su factura detrás",
      note: "Fotos de muestra",
      items: [
        { image: "fon-b-bath-shower", alt: "Plato de ducha instalado en lugar de bañera", caption: "Bañera por plato de ducha", place: "Alhaurín de la Torre" },
        { image: "fon-b-water-heater", alt: "Termo eléctrico nuevo instalado", caption: "Cambio de termo 80 L", place: "Teatinos" },
        { image: "fon-b-pipes-manifold", alt: "Tuberías nuevas instaladas por conducto", caption: "Renovación de tuberías", place: "Centro" },
        { image: "fon-b-sink-repair", alt: "Reparación del desagüe bajo el fregadero", caption: "Sifón y desagüe de cocina", place: "Huelin" },
        { image: "fon-b-bath-glass", alt: "Mampara de cristal instalada en baño", caption: "Ducha con mampara", place: "Cártama" },
        { image: "fon-b-faucet", alt: "Grifo monomando nuevo", caption: "Cambio de grifería", place: "Mijas" },
      ],
    },
    hours: {
      kicker: "Horario",
      title: "Cuándo puedes llamarnos",
      rows: [
        ["Lunes a viernes", "8:00 – 20:00"],
        ["Sábados", "9:00 – 14:00"],
        ["Urgencias fuera de horario", "llámanos"],
      ],
      note: "Horario de ejemplo. El negocio confirma su disponibilidad real y cualquier recargo fuera de horario.",
    },
    zones: {
      kicker: "Zonas",
      title: "Dónde trabajamos",
      cityLabel: "Málaga capital",
      city: ["Centro", "Huelin", "Teatinos", "Carretera de Cádiz", "Cruz de Humilladero", "Bailén-Miraflores", "Churriana"],
      aroundLabel: "Alrededores",
      note: "Fuera de estas zonas, te decimos el desplazamiento antes de ir.",
    },
    faq: {
      kicker: "Preguntas",
      title: "Antes de llamar",
      items: [
        { q: "¿Me dais el precio antes de empezar?", a: "Sí. Primero un precio orientativo por teléfono o WhatsApp, y en casa el precio cerrado por escrito. Si algo cambia durante el trabajo, paramos y te lo consultamos." },
        { q: "¿Cuánto cuesta el desplazamiento?", a: "Depende de la zona. Te lo decimos al llamar, antes de salir, y aparece en el presupuesto como una línea más." },
        { q: "¿Hacéis factura para el seguro o la comunidad?", a: "Siempre. Factura con IVA, desglose de piezas y mano de obra, y fotos de la avería si las necesitas para el parte." },
        { q: "¿Qué garantía tiene la reparación?", a: "La garantía de la mano de obra y la de las piezas del fabricante van indicadas en la factura. Si algo falla dentro de ese plazo, volvemos sin coste." },
        { q: "¿Cómo sé si una fuga está dentro de la pared?", a: "Manchas que crecen, contador que gira con todo cerrado o pintura que se abomba son señales claras. Localizamos el punto antes de abrir para romper lo mínimo." },
      ],
    },
    contact: {
      kicker: "Presupuesto",
      title: "Pide tu precio por escrito",
      lead: "Para urgencias, llama directamente. Para todo lo demás, rellena el formulario o escríbenos y te contestamos con un presupuesto.",
      call: "Llamar",
      form: {
        title: "Pide presupuesto sin compromiso",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        options: ["Fuga o humedad", "Desatasco", "Termo o calentador", "Grifo o cisterna", "Instalación de baño", "Otro"],
        message: "Mensaje",
        placeholder: "Qué pasa, desde cuándo y en qué zona estás.",
        submit: "Pedir presupuesto por WhatsApp",
        note: "Se abre WhatsApp con tu mensaje listo. Solo usamos tus datos para responderte.",
      },
    },
    mobileCall: "Llamar",
  },
  en: {
    navLabel: "Main",
    nav: [
      { id: "compromisos", label: "Our promises" },
      { id: "tarifas", label: "Pricing" },
      { id: "servicios", label: "Services" },
      { id: "opiniones", label: "Reviews" },
      { id: "zonas", label: "Hours & service area" },
    ],
    callAria: "Call",
    hero: {
      kicker: "Columbus plumber · Leaks · Drains & sewer · Water heaters · Bathrooms",
      title: "Columbus plumbing with the price in writing before we start.",
      lead: "You see the whole breakdown: trip charge, labor, parts and tax. We only start once you sign off. If you decide not to go ahead, you pay only the trip charge we agreed on the phone.",
      call: "Call",
      wa: "Get a price on WhatsApp",
      yearsValue: "9 years",
      yearsLabel: "plumbing in Columbus",
      invoiceValue: "Itemized",
      invoiceLabel: "invoice, every job",
    },
    receipt: {
      label: "Estimate",
      number: "Sample",
      job: "50-gal water heater replacement · Clintonville",
      lines: [
        ["Trip charge", "$79.00"],
        ["Labor · 3 hrs", "$375.00"],
        ["50-gal gas water heater", "$849.00"],
        ["Expansion tank & fittings", "$96.00"],
        ["City permit & haul-away", "$65.00"],
      ],
      totals: [
        ["Subtotal", "$1,464.00"],
        ["Sales tax on parts 8%", "$75.60"],
      ],
      total: ["Fixed total", "$1,539.60"],
      note: "If we find something different once we open things up, we stop and tell you before going any further. Nothing gets added without your OK.",
      stamp: "Approved before we start",
    },
    commitments: {
      kicker: "Why Paper Trail",
      title: "Five promises printed on every invoice",
      lead: "The first thing most new customers tell us is that they’re worried about the bill. So we put everything in writing.",
      items: [
        { title: "A fixed price before we start", body: "Once we’ve diagnosed it, you get the total. We start only when you sign off." },
        { title: "No surprise fees", body: "The trip charge and any after-hours rate are quoted on the phone, up front." },
        { title: "Itemized invoice", body: "Parts and labor on separate lines. Ready for your insurance company or your landlord." },
        { title: "Written warranty", body: "If the repair fails within the warranty period, we come back at no charge." },
        { title: "We leave your home clean", body: "Drop cloths down, shoe covers on, and the old parts hauled away." },
      ],
    },
    prices: {
      kicker: "Services & pricing",
      title: "What we do and where prices start",
      note: "Sample starting prices, before tax. The business confirms its own rates. The final price is always in writing.",
      tableLabel: "Starting prices",
      rows: [
        { title: "Leaks & leak detection", incl: "Finding hidden leaks, repairing exposed or in-wall pipes, shutoff valves.", price: "from $149" },
        { title: "Drain & sewer line cleaning", incl: "Sinks, showers, toilets and main lines, snaked or hydro-jetted.", price: "from $139" },
        { title: "Water heaters", incl: "Repair or replacement, tank or tankless, gas or electric.", price: "from $99" },
        { title: "Sump pumps, faucets & toilets", incl: "Sump pump replacement and battery backups, new faucets, toilet repairs.", price: "from $119" },
        { title: "Bathroom remodels", incl: "Tub-to-shower conversions, fixtures, glass doors and repiping.", price: "free estimate" },
      ],
    },
    services: {
      kicker: "Services in detail",
      title: "Two jobs, with everything they include",
      lead: "What we do, in what order, and the questions people ask, each on its own page.",
    },
    process: {
      kicker: "Process",
      title: "Four steps, and no fine print in any of them",
      stepLabel: "Step",
      steps: [
        { title: "Tell us what’s wrong", body: "By phone or WhatsApp, ideally with a photo." },
        { title: "Ballpark price and time", body: "We give you a price range, the trip charge and when we can come out." },
        { title: "Written estimate", body: "At your home, on paper or on WhatsApp. You decide whether we go ahead." },
        { title: "Invoice and warranty", body: "We test everything with you and leave you both in writing." },
      ],
    },
    gallery: {
      kicker: "Our work",
      title: "Every photo has an invoice behind it",
      note: "Sample photos",
      items: [
        { image: "fon-b-bath-shower", alt: "Walk-in shower installed where a tub used to be", caption: "Tub-to-shower conversion", place: "Upper Arlington" },
        { image: "fon-b-water-heater", alt: "New water heater installed", caption: "50-gal water heater swap", place: "Clintonville" },
        { image: "fon-b-pipes-manifold", alt: "New water lines run through conduit", caption: "Repipe", place: "German Village" },
        { image: "fon-b-sink-repair", alt: "Drain repair under a kitchen sink", caption: "Kitchen P-trap and drain", place: "Linden" },
        { image: "fon-b-bath-glass", alt: "Glass shower door installed in a bathroom", caption: "Shower with glass door", place: "Westerville" },
        { image: "fon-b-faucet", alt: "New single-handle faucet", caption: "New faucet", place: "Hilliard" },
      ],
    },
    hours: {
      kicker: "Hours",
      title: "When you can call us",
      rows: [
        ["Monday–Friday", "8am – 6pm"],
        ["Saturday", "9am – 1pm"],
        ["After-hours emergencies", "call us"],
      ],
      note: "Sample hours. The business confirms its real availability and any after-hours rate.",
    },
    zones: {
      kicker: "Service area",
      title: "Where we work",
      cityLabel: "Columbus",
      city: ["German Village", "Clintonville", "Short North", "Victorian Village", "Italian Village", "Olde Towne East", "Linden"],
      aroundLabel: "Suburbs",
      note: "Outside these areas, we quote the trip charge before we come out.",
    },
    faq: {
      kicker: "Questions",
      title: "Before you call",
      items: [
        { q: "Will I get the price before you start?", a: "Yes. First a ballpark by phone or WhatsApp, then a fixed price in writing at your home. If anything changes during the job, we stop and check with you." },
        { q: "How much is the trip charge?", a: "It depends on where you are. We tell you when you call, before we head out, and it shows up on the estimate as its own line." },
        { q: "Can you bill my insurance company or my landlord?", a: "Always. An itemized invoice with parts and labor, plus photos of the damage if you need them for your claim." },
        { q: "What’s the warranty on a repair?", a: "Our labor warranty and the manufacturer’s parts warranty are both printed on the invoice. If anything fails in that period, we come back at no charge." },
        { q: "How do I know if a leak is inside the wall?", a: "Spreading stains, a water meter that spins with everything off, or paint that bubbles are all clear signs. We locate the leak before we open anything, so we cut as little drywall as possible." },
      ],
    },
    contact: {
      kicker: "Free estimate",
      title: "Get your price in writing",
      lead: "For emergencies, call us directly. For everything else, fill this out or message us and we’ll get back to you with an estimate.",
      call: "Call",
      form: {
        title: "Request a free estimate",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        options: ["Leak or water damage", "Clogged drain or sewer line", "Water heater", "Sump pump, faucet or toilet", "Bathroom remodel", "Something else"],
        message: "Message",
        placeholder: "What’s going on, since when, and what neighborhood you’re in.",
        submit: "Send on WhatsApp for an estimate",
        note: "WhatsApp opens with your message ready to go. We only use your info to get back to you.",
      },
    },
    mobileCall: "Call",
  },
  pt: {
    navLabel: "Principal",
    nav: [
      { id: "compromisos", label: "Compromissos" },
      { id: "tarifas", label: "Preços" },
      { id: "servicios", label: "Serviços" },
      { id: "opiniones", label: "Avaliações" },
      { id: "zonas", label: "Horário e bairros" },
    ],
    callAria: "Ligar para",
    hero: {
      kicker: "Encanador em Goiânia · Vazamento · Entupimento · Caixa d’água · Banheiro",
      title: "Encanador em Goiânia com o preço por escrito antes de começar.",
      lead: "A gente mostra o orçamento item por item: visita, mão de obra e material. Só fazemos o serviço depois do seu ok. Se você decidir não seguir, paga apenas o que foi combinado no telefone.",
      call: "Ligar",
      wa: "Pedir preço no WhatsApp",
      yearsValue: "7 anos",
      yearsLabel: "de profissão em Goiânia",
      invoiceValue: "Nota fiscal",
      invoiceLabel: "em todo serviço",
    },
    receipt: {
      label: "Orçamento",
      number: "Exemplo",
      job: "Troca de caixa d’água 1.000 L · Setor Bueno",
      lines: [
        ["Visita técnica", "R$ 80,00"],
        ["Mão de obra · 4 h", "R$ 360,00"],
        ["Caixa d’água 1.000 L", "R$ 489,00"],
        ["Conexões e boia", "R$ 64,00"],
        ["Descarte da caixa antiga", "incluso"],
      ],
      totals: [
        ["Subtotal", "R$ 993,00"],
        ["Desconto no Pix 5%", "− R$ 49,65"],
      ],
      total: ["Total fechado", "R$ 943,35"],
      note: "Se ao abrir aparecer algo diferente, a gente para e avisa antes de continuar. Nada entra na conta sem a sua autorização.",
      stamp: "Aprovado antes de começar",
    },
    commitments: {
      kicker: "Por que a Conta Limpa",
      title: "Cinco compromissos que vão em toda nota",
      lead: "A maior preocupação de quem chama a gente pela primeira vez é levar susto com a conta. Por isso a gente coloca tudo por escrito.",
      items: [
        { title: "Preço fechado antes de começar", body: "Depois de olhar, passamos o total. Só começamos com o seu ok." },
        { title: "Sem taxa surpresa", body: "Visita e acréscimo de noite, domingo ou feriado, se tiver, são combinados no telefone." },
        { title: "Nota fiscal com tudo separado", body: "Material e horas em linhas diferentes. Serve para o seguro, o síndico ou o proprietário." },
        { title: "Garantia por escrito", body: "Se o conserto der problema dentro da garantia, voltamos sem custo." },
        { title: "Casa limpa no final", body: "Forramos o piso, limpamos tudo e levamos as peças velhas embora." },
      ],
    },
    prices: {
      kicker: "Serviços e preços",
      title: "O que a gente faz e a partir de quanto",
      note: "Preços aproximados de exemplo. A empresa confirma os próprios valores. O preço final sempre vai por escrito.",
      tableLabel: "Preços aproximados",
      rows: [
        { title: "Vazamentos e infiltrações", incl: "Caça-vazamento, conserto de cano aparente ou embutido, registros.", price: "a partir de R$ 180" },
        { title: "Desentupimento", incl: "Pia, ralo, vaso sanitário e caixa de gordura, com máquina.", price: "a partir de R$ 200" },
        { title: "Caixa d’água", incl: "Limpeza, troca de boia, vazamento e troca da caixa.", price: "a partir de R$ 220" },
        { title: "Torneiras e descargas", incl: "Troca de torneira, reparo de válvula de descarga e caixa acoplada.", price: "a partir de R$ 140" },
        { title: "Reforma de banheiro", incl: "Box, louças, troca de tubulação e ponto de chuveiro.", price: "após visita" },
      ],
    },
    services: {
      kicker: "Serviços em detalhe",
      title: "Dois serviços, com tudo o que está incluso",
      lead: "O que fazemos, em que ordem e as dúvidas mais comuns, cada um na sua página.",
    },
    process: {
      kicker: "Processo",
      title: "Quatro passos, e nenhum com letra miúda",
      stepLabel: "Passo",
      steps: [
        { title: "Você conta o problema", body: "Por telefone ou WhatsApp, de preferência com uma foto." },
        { title: "Preço aproximado e horário", body: "Passamos a faixa de preço, a taxa de visita e quando conseguimos ir." },
        { title: "Orçamento fechado", body: "Na sua casa, por escrito ou no WhatsApp. Você decide se a gente segue." },
        { title: "Nota e garantia", body: "Testamos tudo com você e deixamos os dois documentos." },
      ],
    },
    gallery: {
      kicker: "Serviços",
      title: "Cada foto tem uma nota fiscal por trás",
      note: "Fotos de exemplo",
      items: [
        { image: "fon-b-bath-shower", alt: "Box novo instalado no lugar da banheira", caption: "Banheira trocada por box", place: "Setor Marista" },
        { image: "fon-b-water-heater", alt: "Aquecedor novo instalado", caption: "Troca de aquecedor", place: "Setor Bueno" },
        { image: "fon-b-pipes-manifold", alt: "Tubulação nova instalada", caption: "Troca de tubulação", place: "Setor Oeste" },
        { image: "fon-b-sink-repair", alt: "Conserto do sifão embaixo da pia", caption: "Sifão e ralo da cozinha", place: "Vila Nova" },
        { image: "fon-b-bath-glass", alt: "Box de vidro instalado no banheiro", caption: "Box de vidro temperado", place: "Jardim Goiás" },
        { image: "fon-b-faucet", alt: "Torneira monocomando nova", caption: "Troca de torneira", place: "Aparecida de Goiânia" },
      ],
    },
    hours: {
      kicker: "Horário",
      title: "Quando você pode ligar",
      rows: [
        ["Segunda a sexta", "8h – 19h"],
        ["Sábado", "8h – 13h"],
        ["Emergência fora do horário", "liga pra gente"],
      ],
      note: "Horário de exemplo. A empresa confirma a disponibilidade real e qualquer acréscimo fora do horário.",
    },
    zones: {
      kicker: "Bairros",
      title: "Onde a gente atende",
      cityLabel: "Goiânia",
      city: ["Setor Bueno", "Setor Marista", "Setor Oeste", "Jardim Goiás", "Setor Universitário", "Setor Coimbra", "Vila Nova"],
      aroundLabel: "Região metropolitana",
      note: "Fora desses bairros, informamos a taxa de visita antes de ir.",
    },
    faq: {
      kicker: "Dúvidas",
      title: "Antes de ligar",
      items: [
        { q: "Vocês passam o preço antes de começar?", a: "Sim. Primeiro um preço aproximado por telefone ou WhatsApp e, na sua casa, o preço fechado por escrito. Se algo mudar durante o serviço, a gente para e pergunta." },
        { q: "Quanto custa a visita?", a: "Depende do bairro. Informamos na ligação, antes de sair, e ela aparece no orçamento como mais uma linha." },
        { q: "Vocês emitem nota para o seguro ou o condomínio?", a: "Sempre. Nota fiscal com material e mão de obra separados, e fotos do problema se você precisar para o seguro residencial." },
        { q: "Qual a garantia do conserto?", a: "A garantia da mão de obra e a do fabricante das peças vêm descritas na nota. Se algo der problema dentro do prazo, voltamos sem custo." },
        { q: "Aceitam Pix e cartão?", a: "Aceitamos Pix, débito e crédito. No Pix tem 5% de desconto, e serviço maior dá pra parcelar no cartão. Tudo combinado no orçamento." },
      ],
    },
    contact: {
      kicker: "Orçamento",
      title: "Peça o seu preço por escrito",
      lead: "Se for urgente, ligue direto. Para o resto, preencha o formulário ou chame no WhatsApp e respondemos com um orçamento.",
      call: "Ligar",
      form: {
        title: "Peça seu orçamento sem compromisso",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        options: ["Vazamento ou infiltração", "Desentupimento", "Caixa d’água", "Torneira ou descarga", "Reforma de banheiro", "Outro"],
        message: "Mensagem",
        placeholder: "O que aconteceu, desde quando e em qual bairro você está.",
        submit: "Pedir orçamento pelo WhatsApp",
        note: "O WhatsApp abre com a sua mensagem pronta. Só usamos seus dados para responder você.",
      },
    },
    mobileCall: "Ligar",
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Cuenta Clara · Fontanería en Málaga con precio por escrito",
    description: "Cuenta Clara, fontanería en Málaga con presupuesto desglosado antes de empezar: fugas, atascos, termos y baños. Factura con IVA y garantía por escrito.",
    services: [
      {
        slug: "deteccion-de-fugas",
        title: "Detección y reparación de fugas",
        summary: "Localizamos la fuga antes de abrir y la reparamos rompiendo lo mínimo.",
        intro: "Una mancha que crece o un contador que no para no siempre significa obra grande. Primero localizamos el punto exacto con equipos de detección; después te damos el presupuesto desglosado y reparamos solo esa zona.",
        includes: [
          "Revisión del contador y prueba de presión",
          "Localización con detector acústico o cámara térmica",
          "Apertura mínima en el punto de la fuga",
          "Reparación o sustitución del tramo de tubería",
          "Informe con fotos para tu seguro",
          "Factura con IVA y garantía por escrito",
        ],
        steps: [
          { title: "Prueba y localización", body: "Comprobamos el contador y buscamos el punto con el equipo adecuado." },
          { title: "Presupuesto desglosado", body: "Antes de abrir, te damos el precio de la reparación línea a línea." },
          { title: "Reparación y prueba", body: "Cambiamos el tramo dañado y probamos la presión contigo." },
          { title: "Informe y factura", body: "Fotos, informe y factura para el seguro o la comunidad." },
        ],
        priceFrom: "desde 50 €",
        image: "fon-b-pipe-wall",
        faq: [
          { q: "¿Cubre el seguro la detección de fugas?", a: "Muchas pólizas de hogar la cubren. Te damos un informe con fotos y la factura desglosada para que lo tramites." },
          { q: "¿Vais a romper mucho?", a: "Solo el punto de la fuga, una vez localizado. Normalmente una apertura de unos 30 × 30 cm." },
          { q: "¿Y si al abrir hay más daños?", a: "Paramos, te lo enseñamos y te damos el precio nuevo antes de seguir. Nada se añade sin tu permiso." },
        ],
      },
      {
        slug: "cambio-de-banera-por-ducha",
        title: "Cambio de bañera por plato de ducha",
        summary: "Más espacio y seguridad en el baño, con precio cerrado y en uno o dos días.",
        intro: "Quitamos la bañera, adaptamos el desagüe y la fontanería, colocamos el plato de ducha y la mampara y rematamos el alicatado. Te damos un presupuesto cerrado con cada partida desglosada tras una visita.",
        includes: [
          "Visita, medición y presupuesto desglosado",
          "Retirada de la bañera y los escombros",
          "Adaptación del desagüe y las tomas de agua",
          "Plato de ducha antideslizante a medida",
          "Mampara y grifería termostática",
          "Remate de azulejo en la zona afectada",
        ],
        steps: [
          { title: "Visita y medición", body: "Vemos el baño, elegimos contigo plato, mampara y grifo." },
          { title: "Presupuesto cerrado", body: "Cada partida por escrito: material, mano de obra y plazo." },
          { title: "Obra en uno o dos días", body: "Protegemos la casa, hacemos el cambio y dejamos todo limpio." },
        ],
        image: "fon-b-tub-removal",
        faq: [
          { q: "¿Cuánto tiempo estaré sin ducha?", a: "Normalmente uno o dos días. El plato se puede usar a las 24 horas del sellado." },
          { q: "¿Hace falta cambiar los azulejos?", a: "Solo rematamos la franja donde estaba la bañera. Si quieres cambiar el alicatado entero, te lo presupuestamos aparte." },
          { q: "¿Necesito permiso de la comunidad?", a: "No suele hacer falta para una obra interior de baño. Si afecta a bajantes comunes, te lo decimos antes." },
        ],
      },
    ],
  },
  en: {
    title: "Paper Trail Plumbing · Columbus plumber with written prices",
    description: "Paper Trail Plumbing, Columbus plumber with an itemized estimate before we start: leaks, drains and sewer lines, water heaters, sump pumps and bathrooms. Licensed & insured.",
    services: [
      {
        slug: "leak-detection",
        title: "Leak detection and repair",
        summary: "We pinpoint the leak before we open anything, then fix it with as little damage as possible.",
        intro: "A spreading stain or a water meter that won’t stop spinning doesn’t always mean a big tear-out. First we find the exact spot with leak detection equipment, then we give you an itemized estimate and repair just that section.",
        includes: [
          "Water meter check and pressure test",
          "Locating the leak with acoustic or thermal imaging equipment",
          "A small, clean opening right at the leak",
          "Repair or replacement of the damaged pipe",
          "Photo report for your insurance company",
          "Itemized invoice and written warranty",
        ],
        steps: [
          { title: "Test and locate", body: "We check the meter and track down the leak with the right equipment." },
          { title: "Itemized estimate", body: "Before we open anything, we price the repair line by line." },
          { title: "Repair and test", body: "We replace the damaged section and pressure-test it with you." },
          { title: "Report and invoice", body: "Photos, a written report and an invoice for your insurer or landlord." },
        ],
        priceFrom: "from $149",
        image: "fon-b-pipe-wall",
        faq: [
          { q: "Will my insurance cover leak detection?", a: "Many homeowners policies do. We give you a photo report and an itemized invoice so you can file the claim." },
          { q: "Are you going to tear up a lot of drywall?", a: "Only at the leak itself, once we’ve found it. Usually an opening about the size of a sheet of paper." },
          { q: "What if there’s more damage once you open it up?", a: "We stop, show you, and give you the new price before going any further. Nothing gets added without your OK." },
        ],
      },
      {
        slug: "tub-to-shower-conversion",
        title: "Tub-to-shower conversion",
        summary: "More room and a safer bathroom, at a fixed price and done in one or two days.",
        intro: "We pull out the tub, rework the drain and supply lines, set the shower pan and glass door, and patch the tile. After a free in-home estimate, you get a fixed price with every item listed.",
        includes: [
          "Free in-home estimate, measurements and itemized quote",
          "Tub removal and debris hauled away",
          "Drain and supply lines reworked for the shower",
          "Custom-fit, slip-resistant shower pan",
          "Glass shower door and thermostatic valve",
          "Tile patched around the new pan",
        ],
        steps: [
          { title: "Estimate and measure", body: "We look at the bathroom and pick the pan, door and valve with you." },
          { title: "Fixed quote", body: "Every item in writing: materials, labor and schedule." },
          { title: "Done in one or two days", body: "We protect your home, do the conversion and leave everything clean." },
        ],
        image: "fon-b-tub-removal",
        faq: [
          { q: "How long will I be without a shower?", a: "Usually one or two days. The pan can be used 24 hours after it’s sealed." },
          { q: "Does all the tile need replacing?", a: "We only patch the strip where the tub was. If you want the whole bathroom retiled, we’ll quote it separately." },
          { q: "Do I need a permit?", a: "If we move drains or supply lines, the City of Columbus usually requires a plumbing permit. We pull it and schedule the inspection, and it’s listed on your quote." },
        ],
      },
    ],
  },
  pt: {
    title: "Conta Limpa · Encanador em Goiânia com preço por escrito",
    description: "Conta Limpa, encanador em Goiânia com orçamento item por item antes de começar: vazamento, entupimento, caixa d’água e banheiro. Nota fiscal e garantia por escrito.",
    services: [
      {
        slug: "caca-vazamento",
        title: "Caça-vazamento e conserto",
        summary: "Achamos o vazamento antes de abrir e consertamos quebrando o mínimo.",
        intro: "Mancha que cresce ou conta de água que dispara nem sempre quer dizer obra grande. Primeiro achamos o ponto exato com geofone e câmera térmica; depois passamos o orçamento item por item e consertamos só aquele trecho.",
        includes: [
          "Teste no hidrômetro e teste de pressão",
          "Localização com geofone ou câmera térmica",
          "Abertura mínima no ponto do vazamento",
          "Conserto ou troca do trecho do cano",
          "Laudo com fotos para o seguro ou a Saneago",
          "Nota fiscal e garantia por escrito",
        ],
        steps: [
          { title: "Teste e localização", body: "Conferimos o hidrômetro e procuramos o ponto com o equipamento certo." },
          { title: "Orçamento item por item", body: "Antes de abrir, passamos o preço do conserto linha a linha." },
          { title: "Conserto e teste", body: "Trocamos o trecho danificado e testamos a pressão com você." },
          { title: "Laudo e nota", body: "Fotos, laudo e nota fiscal para o seguro ou o condomínio." },
        ],
        priceFrom: "a partir de R$ 180",
        image: "fon-b-pipe-wall",
        faq: [
          { q: "O seguro cobre o caça-vazamento?", a: "Muitos seguros residenciais cobrem. Entregamos laudo com fotos e a nota detalhada para você abrir o pedido." },
          { q: "Vão quebrar muita coisa?", a: "Só o ponto do vazamento, depois de localizado. Normalmente uma abertura do tamanho de um azulejo." },
          { q: "Dá pra pedir revisão da conta de água?", a: "Com o laudo do vazamento consertado, você pode pedir a revisão da fatura à Saneago. A gente explica como montar o pedido." },
        ],
      },
      {
        slug: "reforma-de-banheiro",
        title: "Reforma de banheiro",
        summary: "Box novo, louças e tubulação trocada, com preço fechado e prazo combinado.",
        intro: "Tiramos a banheira ou o box antigo, trocamos a tubulação, ajustamos o ralo e o ponto do chuveiro, instalamos o box e as louças e fazemos o acabamento do revestimento. Depois de uma visita, você recebe o orçamento fechado com cada item separado.",
        includes: [
          "Visita, medição e orçamento item por item",
          "Retirada da banheira ou do box antigo e do entulho",
          "Troca da tubulação e ajuste do ralo",
          "Ponto de chuveiro novo, elétrico ou a gás",
          "Box de vidro temperado e louças",
          "Acabamento do revestimento na área mexida",
        ],
        steps: [
          { title: "Visita e medição", body: "Vemos o banheiro e escolhemos com você o box, as louças e os metais." },
          { title: "Orçamento fechado", body: "Cada item por escrito: material, mão de obra e prazo." },
          { title: "Obra no prazo combinado", body: "Protegemos a casa, fazemos o serviço e deixamos tudo limpo." },
        ],
        image: "fon-b-tub-removal",
        faq: [
          { q: "Quanto tempo fico sem banheiro?", a: "Depende do tamanho da reforma. Uma troca de box com tubulação leva de dois a quatro dias, e o prazo vai escrito no orçamento." },
          { q: "Precisa trocar todo o revestimento?", a: "Não. Fazemos o acabamento só onde a gente mexeu. Se quiser trocar tudo, orçamos à parte." },
          { q: "Preciso avisar o condomínio?", a: "Em apartamento, sim: a maioria dos condomínios pede aviso ao síndico antes de obra. Mandamos o orçamento e a descrição do serviço se precisar." },
        ],
      },
    ],
  },
};
