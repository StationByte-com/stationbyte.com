import type { DemoCopy, DemoLang } from "../types";

type Item = { title: string; body: string };

/** Every visible string on the "Urgencia directa" home page, per language. */
export type HomeCopy = {
  nav: { id: string; label: string }[];
  navLabel: string;
  callAria: string;
  hero: {
    hours: string;
    titleA: string;
    titleB: string;
    lead: string;
    callNow: string;
    waPhoto: string;
    badges: string[];
    imageAlt: string;
    etaTitle: string;
    etaBody: string;
  };
  triage: {
    kicker: string;
    title: string;
    lead: string;
    tiles: (Item & { price: string; icon: "drop" | "drain" | "heater" | "tap" })[];
    note: string;
  };
  meanwhile: { kicker: string; title: string; lead: string; steps: Item[] };
  prices: { kicker: string; title: string; lead: string; points: string[]; rows: { title: string; sub: string; price: string }[]; note: string };
  services: { kicker: string; title: string; lead: string };
  process: { kicker: string; title: string; steps: Item[] };
  why: { kicker: string; title: string; items: (Item & { icon: "shield" | "invoice" | "clock" | "wrench" })[] };
  gallery: { kicker: string; title: string; note: string; alts: string[] };
  zones: { kicker: string; title: string; lead: string; cityLabel: string; city: string[]; aroundLabel: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    call: string;
    form: {
      title: string;
      name: string;
      phone: string;
      type: string;
      options: string[];
      message: string;
      placeholder: string;
      submit: string;
      note: string;
    };
  };
  footer: { line: string };
  mobileCall: string;
};


export const home: Record<DemoLang, HomeCopy> = {
  es: {
    navLabel: "Principal",
    nav: [
      { id: "averias", label: "Averías" },
      { id: "precios", label: "Precios" },
      { id: "servicios", label: "Servicios" },
      { id: "opiniones", label: "Opiniones" },
      { id: "zonas", label: "Zonas" },
      { id: "contacto", label: "Contacto" },
    ],
    callAria: "Llamar al",
    hero: {
      hours: "Horario de ejemplo: L–S 8:00–21:00 · urgencias según disponibilidad",
      titleA: "Fontanero en Málaga.",
      titleB: "Precio cerrado antes de empezar.",
      lead: "Fugas, atascos, termos y cisternas. Llámanos, cuéntanos qué pasa y te decimos cuándo podemos llegar y cuánto cuesta. Sin sorpresas en la factura.",
      callNow: "Llamar ahora",
      waPhoto: "WhatsApp con foto",
      badges: ["18 años en Málaga", "Factura con IVA"],
      imageAlt: "Fontanero sonriendo con una llave inglesa en un baño",
      etaTitle: "¿Cuándo llegáis?",
      etaBody: "Te damos una hora estimada en la misma llamada, según tu zona y la avería.",
    },
    triage: {
      kicker: "Paso 1 · Elige tu avería",
      title: "¿Qué te ha pasado?",
      lead: "Toca tu caso y escríbenos por WhatsApp. Añade una foto y te respondemos con precio orientativo.",
      tiles: [
        { icon: "drop", title: "Fuga o gotera", body: "Tuberías, manchas en el techo, humedad que crece.", price: "Desde 50 € · Escribir por WhatsApp" },
        { icon: "drain", title: "Atasco", body: "Fregadero, ducha, inodoro o bajante que no traga.", price: "Desde 60 € · Escribir por WhatsApp" },
        { icon: "heater", title: "Sin agua caliente", body: "Termo eléctrico o calentador que no funciona o gotea.", price: "Revisión desde 45 € · WhatsApp" },
        { icon: "tap", title: "Cisterna o grifo", body: "Cisterna que no para, grifo que gotea o está roto.", price: "Desde 45 € · Escribir por WhatsApp" },
      ],
      note: "Precios orientativos de ejemplo, IVA no incluido. El precio final, cerrado y por escrito, te lo damos tras ver la avería y antes de empezar.",
    },
    meanwhile: {
      kicker: "Mientras llegamos",
      title: "Tres cosas que puedes hacer ya",
      lead: "Si hay agua saliendo, cada minuto cuenta. Esto limita los daños y no te compromete a nada.",
      steps: [
        { title: "Cierra la llave de paso", body: "Suele estar en la cocina, el baño o junto al contador. Gírala hasta el tope." },
        { title: "Cuidado con la luz", body: "Si el agua llega a enchufes o electrodomésticos, baja el general del cuadro eléctrico." },
        { title: "Haz fotos", body: "Nos ayudan a darte precio por WhatsApp y te sirven para el seguro." },
      ],
    },
    prices: {
      kicker: "Precios claros",
      title: "Sabes lo que vas a pagar antes de que toquemos nada",
      lead: "Te damos un precio orientativo por teléfono. Al llegar, revisamos la avería y te damos el precio cerrado por escrito. Si no te convence, no seguimos.",
      points: [
        "El desplazamiento se dice antes de salir.",
        "Si hay recargo por urgencia o festivo, lo sabes por teléfono.",
        "Factura con IVA al terminar, también para tu seguro.",
      ],
      rows: [
        { title: "Desatasco de fregadero o ducha", sub: "Con máquina, sin obra", price: "desde 60 €" },
        { title: "Reparación de fuga visible", sub: "Tubería, llave o latiguillo a la vista", price: "desde 50 €" },
        { title: "Detección de fuga oculta", sub: "Localizamos el punto antes de abrir", price: "desde 90 €" },
        { title: "Cambio de termo eléctrico", sub: "Mano de obra y retirada del viejo", price: "desde 120 €" },
        { title: "Cambio de bañera por plato de ducha", sub: "Presupuesto cerrado tras visita", price: "a medida" },
      ],
      note: "Precios de ejemplo, IVA no incluido. El negocio confirma sus tarifas.",
    },
    services: {
      kicker: "Servicios",
      title: "Los trabajos que más nos piden",
      lead: "Qué incluye cada uno, cómo lo hacemos y cuánto cuesta, en su propia página.",
    },
    process: {
      kicker: "Cómo trabajamos",
      title: "De tu llamada a la factura, en 4 pasos",
      steps: [
        { title: "Llamas o escribes", body: "Nos cuentas la avería. Si puedes, manda una foto por WhatsApp." },
        { title: "Precio y hora estimada", body: "Te decimos el precio orientativo y cuándo podemos estar en tu casa." },
        { title: "Precio cerrado por escrito", body: "Revisamos y te damos el importe final. Empezamos solo si das el visto bueno." },
        { title: "Reparado y con factura", body: "Probamos contigo, recogemos y te dejamos la factura y la garantía." },
      ],
    },
    why: {
      kicker: "Por qué nosotros",
      title: "Lo que te garantizamos",
      items: [
        { icon: "shield", title: "Garantía por escrito", body: "Cada reparación sale con su garantía en la factura. Si falla, volvemos sin coste." },
        { icon: "invoice", title: "Factura siempre", body: "Con IVA y desglose de piezas y mano de obra. Válida para tu seguro de hogar." },
        { icon: "clock", title: "Hora de llegada real", body: "Te decimos una hora que podamos cumplir y te avisamos si algo cambia." },
        { icon: "wrench", title: "18 años de oficio", body: "Pisos antiguos del centro, urbanizaciones nuevas y locales. Lo hemos visto casi todo." },
      ],
    },
    gallery: {
      kicker: "Trabajos recientes",
      title: "Así dejamos las cosas",
      note: "Fotos de muestra",
      alts: ["Tubería nueva instalada en pared", "Termo eléctrico recién instalado", "Reparación bajo el fregadero", "Grifo nuevo en lavabo", "Inodoro reparado"],
    },
    zones: {
      kicker: "Zonas",
      title: "Málaga capital y alrededores",
      lead: "¿No ves tu zona? Llámanos y te decimos si llegamos y cuánto cuesta el desplazamiento.",
      cityLabel: "Málaga capital",
      city: ["Centro", "El Palo", "Teatinos", "Carretera de Cádiz", "Cruz de Humilladero", "Ciudad Jardín", "Puerto de la Torre", "Churriana"],
      aroundLabel: "Alrededores",
    },
    faq: {
      kicker: "Preguntas frecuentes",
      title: "Lo que nos preguntan al llamar",
      items: [
        { q: "¿Cuánto tardáis en llegar?", a: "Depende de la zona y del trabajo que tengamos en ese momento. Al llamar te damos una hora estimada que podamos cumplir. Si no podemos ir pronto, te lo decimos claro." },
        { q: "¿Cobráis el desplazamiento?", a: "Te decimos el coste del desplazamiento antes de salir, para que decidas con toda la información. Nunca aparece en la factura algo que no te hayamos dicho." },
        { q: "¿Atendéis urgencias por la noche o en festivo?", a: "Nuestro horario (de ejemplo) es de lunes a sábado, de 8:00 a 21:00. Fuera de ese horario, llámanos: si podemos atenderte, te decimos antes el recargo que se aplica." },
        { q: "¿Trabajáis con mi seguro de hogar?", a: "Te damos factura detallada y fotos de la avería para que las presentes a tu aseguradora. Si tu seguro prefiere mandar a su propio perito, te explicamos cómo funciona." },
        { q: "¿Puedo pediros un presupuesto para cambiar la bañera por ducha?", a: "Sí. Vamos a verlo, tomamos medidas y te damos un presupuesto cerrado con plazos. Normalmente el cambio se hace en uno o dos días." },
      ],
    },
    contact: {
      kicker: "Contacto",
      title: "¿Es urgente? Llama. ¿Puede esperar? Escríbenos.",
      lead: "Para fugas activas, mejor por teléfono. Para presupuestos y trabajos programados, el formulario o WhatsApp.",
      call: "Llamar",
      form: {
        title: "Pide presupuesto sin compromiso",
        name: "Nombre",
        phone: "Teléfono",
        type: "Tipo de trabajo",
        options: ["Fuga de agua", "Atasco", "Termo o calentador", "Cisterna o grifo", "Instalación o cambio de bañera por ducha", "Otro"],
        message: "Mensaje",
        placeholder: "Cuéntanos qué pasa y en qué barrio estás.",
        submit: "Enviar por WhatsApp",
        note: "Se abre WhatsApp con tu mensaje listo para enviar. Tus datos solo se usan para responderte.",
      },
    },
    footer: { line: "Tel. y WhatsApp" },
    mobileCall: "Llamar",
  },
  en: {
    navLabel: "Main",
    nav: [
      { id: "averias", label: "Problems" },
      { id: "precios", label: "Pricing" },
      { id: "servicios", label: "Services" },
      { id: "opiniones", label: "Reviews" },
      { id: "zonas", label: "Service area" },
      { id: "contacto", label: "Contact" },
    ],
    callAria: "Call",
    hero: {
      hours: "Sample hours: Mon–Sat 7am–8pm · emergency calls when a crew is free",
      titleA: "Phoenix plumber.",
      titleB: "Upfront price before we start.",
      lead: "Leaks, clogs, water heaters and running toilets. Call us, tell us what’s going on, and we’ll tell you when we can be there and what it’ll cost. No surprises on the bill.",
      callNow: "Call now",
      waPhoto: "Text us a photo",
      badges: ["11 years in Phoenix", "Licensed & insured"],
      imageAlt: "Plumber smiling with a wrench in a bathroom",
      etaTitle: "When can you get here?",
      etaBody: "We give you an arrival window on the same call, based on your part of town and the job.",
    },
    triage: {
      kicker: "Step 1 · Pick your problem",
      title: "What’s going on?",
      lead: "Tap your problem and message us on WhatsApp. Add a photo and we’ll reply with a ballpark price.",
      tiles: [
        { icon: "drop", title: "Leak or drip", body: "Burst pipes, ceiling stains, a slab leak or a water bill that jumped.", price: "From $149 · Message us on WhatsApp" },
        { icon: "drain", title: "Clogged drain", body: "Kitchen sink, shower, toilet or a main line that’s backing up.", price: "From $129 · Message us on WhatsApp" },
        { icon: "heater", title: "No hot water", body: "Tank or tankless water heater that quit, won’t light or is leaking.", price: "Diagnosis from $99 · WhatsApp" },
        { icon: "tap", title: "Toilet or faucet", body: "Toilet that keeps running, a dripping faucet or a broken shutoff.", price: "From $119 · Message us on WhatsApp" },
      ],
      note: "Sample starting prices. You get the final, fixed price in writing after we see the problem and before any work starts.",
    },
    meanwhile: {
      kicker: "Before we get there",
      title: "Three things you can do right now",
      lead: "If water is coming out, every minute counts. These steps limit the damage and don’t commit you to anything.",
      steps: [
        { title: "Shut off the main water valve", body: "In Phoenix it’s usually where the line enters the house, near the front hose bib or in the garage. Turn it clockwise until it stops." },
        { title: "Keep water away from electrical", body: "If water reaches outlets or appliances, flip the breaker off at the electrical panel." },
        { title: "Take photos", body: "They help us quote the job over WhatsApp, and your insurance company will want them." },
      ],
    },
    prices: {
      kicker: "Upfront pricing",
      title: "You know what you’ll pay before we touch a thing",
      lead: "We give you a ballpark price on the phone. Once we’re there, we diagnose the problem and put a fixed price in writing. If it doesn’t work for you, we don’t start.",
      points: [
        "The trip charge is quoted before we head out.",
        "Any after-hours, weekend or holiday rate is quoted on the phone.",
        "Itemized invoice when we’re done, ready for your insurance claim.",
      ],
      rows: [
        { title: "Drain cleaning, sink or shower", sub: "Snaked or hydro-jetted, no tearing anything out", price: "from $129" },
        { title: "Visible leak repair", sub: "Exposed pipe, shutoff valve or supply line", price: "from $149" },
        { title: "Leak detection, slab leaks included", sub: "We pinpoint the leak before we open anything", price: "from $249" },
        { title: "Water heater replacement", sub: "40-gal gas tank installed, old one hauled away", price: "from $1,450" },
        { title: "Tub-to-shower conversion", sub: "Fixed quote after a free estimate", price: "free estimate" },
      ],
      note: "Sample prices. The business confirms its own rates.",
    },
    services: {
      kicker: "Services",
      title: "The jobs we get called for most",
      lead: "What’s included, how we do it and what it costs, each on its own page.",
    },
    process: {
      kicker: "How it works",
      title: "From your call to the invoice, in 4 steps",
      steps: [
        { title: "You call or text", body: "Tell us what happened. If you can, send a photo on WhatsApp." },
        { title: "Ballpark price and arrival window", body: "We give you a price range and tell you when we can be at your place." },
        { title: "Fixed price in writing", body: "We diagnose it and confirm the final number. We only start once you say go." },
        { title: "Fixed, with an invoice", body: "We test it with you, clean up, and leave you the invoice and the warranty." },
      ],
    },
    why: {
      kicker: "Why Sundog",
      title: "What we guarantee",
      items: [
        { icon: "shield", title: "Written warranty", body: "Every repair comes with its warranty printed on the invoice. If it fails, we come back at no charge." },
        { icon: "invoice", title: "Itemized invoice, every time", body: "Parts and labor listed line by line. Ready to send to your homeowners insurance." },
        { icon: "clock", title: "Arrival windows we keep", body: "We give you a window we can actually make and text you if anything changes." },
        { icon: "wrench", title: "11 years in the trade", body: "1950s ranch homes in Arcadia, new builds in Laveen and everything in between. We’ve seen almost all of it." },
      ],
    },
    gallery: {
      kicker: "Recent jobs",
      title: "How we leave things",
      note: "Sample photos",
      alts: ["New pipe run along a wall", "Newly installed tank water heater", "Repair under a kitchen sink", "New faucet on a bathroom sink", "Repaired toilet"],
    },
    zones: {
      kicker: "Service area",
      title: "Phoenix and the East and West Valley",
      lead: "Don’t see your neighborhood? Give us a call and we’ll tell you if we cover it and what the trip charge is.",
      cityLabel: "Phoenix",
      city: ["Arcadia", "Ahwatukee", "Biltmore", "Encanto", "Maryvale", "Laveen", "North Mountain", "Deer Valley"],
      aroundLabel: "Around the Valley",
    },
    faq: {
      kicker: "FAQ",
      title: "What people ask when they call",
      items: [
        { q: "How fast can you get here?", a: "It depends on where you are and how busy we are at that moment. When you call, we give you an arrival window we can keep. If we can’t come soon, we’ll tell you straight." },
        { q: "Do you charge a trip fee?", a: "We quote the trip charge before we head out, so you can decide with all the facts. Nothing ever shows up on the invoice that we didn’t tell you about." },
        { q: "Do you take after-hours or holiday emergencies?", a: "Our regular sample hours are Mon–Sat 7am–8pm. Outside those hours, call anyway: if we can come out, we tell you the after-hours rate first." },
        { q: "Will you work with my homeowners insurance?", a: "We give you an itemized invoice and photos of the damage to send to your insurance company. If your insurer sends its own adjuster or contractor, we’ll walk you through how that works." },
        { q: "Can you quote a tub-to-shower conversion?", a: "Yes. We come out for a free estimate, take measurements and give you a fixed price with a schedule, permit included if the city requires one. Most conversions take one or two days." },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Urgent? Call. Can it wait? Message us.",
      lead: "For an active leak, calling is fastest. For estimates and scheduled jobs, use the form or WhatsApp.",
      call: "Call",
      form: {
        title: "Get a free estimate",
        name: "Name",
        phone: "Phone",
        type: "Type of job",
        options: ["Water leak", "Clogged drain", "Water heater", "Toilet or faucet", "Tub-to-shower conversion or new install", "Something else"],
        message: "Message",
        placeholder: "Tell us what’s going on and what part of town you’re in.",
        submit: "Send on WhatsApp",
        note: "WhatsApp opens with your message ready to send. We only use your info to get back to you.",
      },
    },
    footer: { line: "Call or WhatsApp" },
    mobileCall: "Call",
  },
  pt: {
    navLabel: "Principal",
    nav: [
      { id: "averias", label: "Problemas" },
      { id: "precios", label: "Preços" },
      { id: "servicios", label: "Serviços" },
      { id: "opiniones", label: "Avaliações" },
      { id: "zonas", label: "Regiões" },
      { id: "contacto", label: "Contato" },
    ],
    callAria: "Ligar para",
    hero: {
      hours: "Horário de exemplo: seg. a sex., 8h às 19h, e sáb., 8h às 13h · emergências conforme disponibilidade",
      titleA: "Encanador em São Paulo.",
      titleB: "Preço fechado antes de começar.",
      lead: "Vazamento, entupimento, aquecedor e descarga. Liga pra gente, conta o que aconteceu e a gente já diz quando consegue chegar e quanto vai custar. Sem surpresa na hora de pagar.",
      callNow: "Ligar agora",
      waPhoto: "Mandar foto no WhatsApp",
      badges: ["13 anos em São Paulo", "Nota fiscal sempre"],
      imageAlt: "Encanador sorrindo com uma chave inglesa em um banheiro",
      etaTitle: "Quando vocês chegam?",
      etaBody: "Na mesma ligação a gente passa um horário previsto, conforme o seu bairro e o tipo de problema.",
    },
    triage: {
      kicker: "Passo 1 · Escolha o problema",
      title: "O que aconteceu?",
      lead: "Toque no seu caso e chame a gente no WhatsApp. Mande uma foto e respondemos com um preço aproximado.",
      tiles: [
        { icon: "drop", title: "Vazamento", body: "Cano estourado, mancha no teto, infiltração que só aumenta.", price: "A partir de R$ 180 · Chamar no WhatsApp" },
        { icon: "drain", title: "Entupimento", body: "Pia, ralo do box, vaso ou coluna de esgoto que não escoa.", price: "A partir de R$ 220 · Chamar no WhatsApp" },
        { icon: "heater", title: "Sem água quente", body: "Aquecedor a gás que não acende ou chuveiro que parou de esquentar.", price: "Revisão a partir de R$ 160 · WhatsApp" },
        { icon: "tap", title: "Descarga ou torneira", body: "Caixa acoplada que não para de encher, válvula de descarga ou torneira pingando.", price: "A partir de R$ 150 · Chamar no WhatsApp" },
      ],
      note: "Preços aproximados de exemplo. O preço final, fechado e por escrito, a gente passa depois de ver o problema e antes de começar.",
    },
    meanwhile: {
      kicker: "Enquanto a gente chega",
      title: "Três coisas que você já pode fazer",
      lead: "Se tem água escorrendo, cada minuto conta. Isso diminui o estrago e não te compromete com nada.",
      steps: [
        { title: "Feche o registro geral", body: "Normalmente fica perto do hidrômetro, na área de serviço ou no corredor do andar. Gire até o fim." },
        { title: "Cuidado com a parte elétrica", body: "Se a água chegar em tomadas ou aparelhos, desligue o disjuntor no quadro de luz." },
        { title: "Tire fotos", body: "Ajudam a gente a passar o preço pelo WhatsApp e servem para o seguro residencial ou o condomínio." },
      ],
    },
    prices: {
      kicker: "Preço claro",
      title: "Você sabe quanto vai pagar antes de a gente mexer em qualquer coisa",
      lead: "Passamos um preço aproximado por telefone. Chegando aí, olhamos o problema e damos o preço fechado por escrito. Se não ficar bom pra você, a gente não segue.",
      points: [
        "A taxa de visita é combinada antes de sair.",
        "Se tiver acréscimo de noite, domingo ou feriado, você fica sabendo no telefone.",
        "Nota fiscal no final, que serve também para o seguro.",
      ],
      rows: [
        { title: "Desentupimento de pia ou ralo", sub: "Com máquina, sem quebrar nada", price: "a partir de R$ 220" },
        { title: "Conserto de vazamento aparente", sub: "Cano, registro ou flexível à vista", price: "a partir de R$ 180" },
        { title: "Caça-vazamento", sub: "Achamos o ponto com geofone antes de abrir", price: "a partir de R$ 350" },
        { title: "Troca de aquecedor a gás", sub: "Mão de obra e retirada do antigo", price: "a partir de R$ 380" },
        { title: "Troca de banheira por box", sub: "Orçamento fechado depois da visita", price: "sob consulta" },
      ],
      note: "Preços de exemplo. A empresa confirma os próprios valores.",
    },
    services: {
      kicker: "Serviços",
      title: "Os serviços mais pedidos",
      lead: "O que inclui, como a gente faz e quanto custa, cada um na sua página.",
    },
    process: {
      kicker: "Como funciona",
      title: "Da sua ligação à nota fiscal, em 4 passos",
      steps: [
        { title: "Você liga ou manda mensagem", body: "Conta o problema. Se puder, manda uma foto no WhatsApp." },
        { title: "Preço aproximado e horário", body: "A gente passa o valor aproximado e quando consegue chegar na sua casa." },
        { title: "Preço fechado por escrito", body: "Olhamos e passamos o valor final. Só começamos com o seu ok." },
        { title: "Resolvido e com nota", body: "Testamos junto com você, limpamos tudo e deixamos a nota e a garantia." },
      ],
    },
    why: {
      kicker: "Por que chamar a gente",
      title: "O que a gente garante",
      items: [
        { icon: "shield", title: "Garantia por escrito", body: "Todo serviço sai com 90 dias de garantia na nota. Se der problema, voltamos sem custo." },
        { icon: "invoice", title: "Nota fiscal sempre", body: "Com peças e mão de obra separadas. Vale para o seguro residencial e para o síndico." },
        { icon: "clock", title: "Horário que a gente cumpre", body: "Passamos um horário possível de verdade e avisamos se algo mudar no trânsito." },
        { icon: "wrench", title: "13 anos de profissão", body: "Prédio antigo no Centro, casa de vila na Mooca, apartamento novo na Zona Oeste. Já vimos de tudo." },
      ],
    },
    gallery: {
      kicker: "Serviços recentes",
      title: "É assim que a gente deixa",
      note: "Fotos de exemplo",
      alts: ["Cano novo instalado na parede", "Aquecedor recém-instalado", "Conserto embaixo da pia da cozinha", "Torneira nova no lavatório", "Vaso sanitário consertado"],
    },
    zones: {
      kicker: "Regiões",
      title: "São Paulo e Grande São Paulo",
      lead: "Não achou o seu bairro? Liga pra gente e dizemos se atendemos e quanto fica a visita.",
      cityLabel: "Capital",
      city: ["Pinheiros", "Vila Mariana", "Mooca", "Santana", "Tatuapé", "Butantã", "Lapa", "Ipiranga"],
      aroundLabel: "Grande São Paulo",
    },
    faq: {
      kicker: "Perguntas frequentes",
      title: "O que perguntam quando ligam",
      items: [
        { q: "Quanto tempo vocês levam pra chegar?", a: "Depende do bairro, do trânsito e da agenda do momento. Na ligação passamos um horário que dá pra cumprir. Se não der pra ir logo, a gente fala na hora." },
        { q: "Vocês cobram a visita?", a: "A taxa de visita é informada antes de sair, pra você decidir com tudo na mão. Nunca aparece na nota algo que não foi combinado." },
        { q: "Atendem emergência à noite ou no feriado?", a: "O horário de exemplo é de segunda a sexta, das 8h às 19h, e sábado, das 8h às 13h. Fora disso, liga: se der pra atender, avisamos antes o acréscimo." },
        { q: "Vocês atendem pelo meu seguro residencial?", a: "Entregamos nota fiscal detalhada e fotos do problema pra você mandar pra seguradora. Se o seguro mandar um técnico próprio, explicamos como funciona." },
        { q: "Dá pra pedir orçamento pra trocar a banheira por box?", a: "Dá. Vamos até aí, tiramos as medidas e passamos um orçamento fechado com prazo. Normalmente a troca leva um ou dois dias." },
      ],
    },
    contact: {
      kicker: "Contato",
      title: "É urgente? Liga. Pode esperar? Manda mensagem.",
      lead: "Vazamento ativo, melhor por telefone. Orçamento e serviço agendado, pelo formulário ou pelo WhatsApp.",
      call: "Ligar",
      form: {
        title: "Peça um orçamento sem compromisso",
        name: "Nome",
        phone: "Telefone",
        type: "Tipo de serviço",
        options: ["Vazamento", "Entupimento", "Aquecedor ou chuveiro", "Descarga ou torneira", "Instalação ou troca de banheira por box", "Outro"],
        message: "Mensagem",
        placeholder: "Conta o que aconteceu e em qual bairro você está.",
        submit: "Enviar pelo WhatsApp",
        note: "O WhatsApp abre com a sua mensagem pronta. Seus dados só são usados para responder você.",
      },
    },
    footer: { line: "Telefone e WhatsApp" },
    mobileCall: "Ligar",
  },
};

export const copy: Record<DemoLang, DemoCopy> = {
  es: {
    title: "Junta Seca · Fontanero en Málaga con precio cerrado",
    description: "Junta Seca, fontanero en Málaga: fugas, atascos, termos y cisternas. Precio cerrado antes de empezar, factura con IVA y 18 años de oficio.",
    services: [
      {
        slug: "desatascos",
        title: "Desatascos",
        summary: "Fregaderos, duchas, inodoros y bajantes, con máquina y sin obra.",
        intro: "Si el agua no traga, no hace falta romper nada. Localizamos el tapón con cámara si hace falta y lo eliminamos con máquina. Te decimos el precio antes de empezar y te dejamos la instalación probada.",
        includes: [
          "Diagnóstico del punto del atasco",
          "Desatasco con máquina eléctrica o de agua a presión",
          "Inspección con cámara si el atasco se repite",
          "Limpieza de sifones y botes sifónicos",
          "Prueba de evacuación delante de ti",
          "Factura con IVA y garantía por escrito",
        ],
        steps: [
          { title: "Nos cuentas qué no traga", body: "Por teléfono o WhatsApp, con foto si puedes. Te damos precio orientativo y hora." },
          { title: "Precio cerrado al llegar", body: "Vemos dónde está el tapón y te damos el importe final antes de empezar." },
          { title: "Desatascamos y probamos", body: "Quitamos el tapón, dejamos correr el agua contigo y limpiamos la zona." },
        ],
        priceFrom: "desde 60 €",
        image: "fon-a-sink-repair",
        faq: [
          { q: "¿Tenéis que romper algo?", a: "Casi nunca. La gran mayoría de atascos se resuelven con máquina desde el desagüe o el registro, sin obra." },
          { q: "¿Y si vuelve a atascarse?", a: "Si se repite en el periodo de garantía, volvemos sin coste. Si vemos un problema de fondo, como una pendiente mal hecha, te lo explicamos." },
          { q: "¿Atendéis bajantes de comunidad?", a: "Sí. Hacemos factura a nombre de la comunidad para que el administrador la tenga en el momento." },
        ],
      },
      {
        slug: "cambio-de-termo",
        title: "Cambio de termo eléctrico",
        summary: "El menor tiempo posible sin agua caliente: termo nuevo instalado y el viejo, fuera.",
        intro: "Si tu termo gotea, hace ruido o ya no calienta, te asesoramos sobre la capacidad que necesitas, lo instalamos con válvula de seguridad nueva y nos llevamos el viejo. Normalmente en el mismo día.",
        includes: [
          "Asesoramiento de capacidad (50, 80 o 100 litros)",
          "Desmontaje y retirada del termo viejo",
          "Instalación con válvula de seguridad y latiguillos nuevos",
          "Conexión eléctrica y comprobación de la toma",
          "Llenado, purgado y prueba de temperatura",
        ],
        steps: [
          { title: "Mándanos una foto del termo", body: "Con la etiqueta de la marca y la capacidad, te damos precio por WhatsApp." },
          { title: "Elegimos el termo contigo", body: "Te proponemos un par de modelos según tu casa y tu presupuesto." },
          { title: "Lo cambiamos en una visita", body: "Retiramos el viejo, instalamos el nuevo y lo dejamos calentando." },
          { title: "Factura y garantía", body: "Garantía del fabricante en el aparato y la nuestra en la instalación." },
        ],
        priceFrom: "desde 120 €",
        image: "fon-a-water-heater",
        faq: [
          { q: "¿El precio incluye el termo?", a: "El precio «desde» es la mano de obra y la retirada del viejo. El aparato depende del modelo; te damos el total cerrado antes de empezar." },
          { q: "¿Cuánto tarda la instalación?", a: "Entre dos y tres horas en un cambio sencillo. Si hay que mover tomas o reforzar la pared, te lo decimos antes." },
          { q: "¿Merece la pena reparar mi termo?", a: "Si tiene menos de ocho años y el fallo es la resistencia o el termostato, suele compensar reparar. Te lo decimos con sinceridad." },
        ],
      },
    ],
  },
  en: {
    title: "Sundog Plumbing · Phoenix plumber with upfront pricing",
    description: "Sundog Plumbing, Phoenix plumber for leaks, clogged drains, water heaters and toilets. Upfront price before we start, licensed & insured, 11 years in the Valley.",
    services: [
      {
        slug: "drain-cleaning",
        title: "Drain cleaning",
        summary: "Sinks, showers, toilets and main sewer lines, cleared by snake or hydro-jet with no digging.",
        intro: "If the water won’t go down, nothing needs to be torn out. We find the clog, with a sewer camera if needed, and clear it by machine. You get the price before we start, and we leave every drain tested.",
        includes: [
          "Pinpointing where the clog is",
          "Clearing with a drain snake or hydro-jetting",
          "Sewer camera inspection if the clog keeps coming back",
          "Cleaning out P-traps and cleanouts",
          "Flow test with you watching",
          "Itemized invoice and written warranty",
        ],
        steps: [
          { title: "Tell us what’s backing up", body: "By phone or WhatsApp, with a photo if you can. We give you a ballpark price and a time." },
          { title: "Fixed price on arrival", body: "We find the clog and confirm the final number before we start." },
          { title: "Cleared and tested", body: "We clear the line, run the water with you and clean up after ourselves." },
        ],
        priceFrom: "from $129",
        image: "fon-a-sink-repair",
        faq: [
          { q: "Will you have to tear anything out?", a: "Almost never. Most clogs clear by machine through the drain or a cleanout, with no digging or demolition." },
          { q: "What if it clogs again?", a: "If it comes back during the warranty period, we return at no charge. If there’s a bigger problem, like a sagging line or root intrusion, we’ll show you on camera." },
          { q: "Do you clear main sewer lines?", a: "Yes. If several drains back up at once, it’s usually the main line. We clear it from the cleanout and can run a camera all the way to the street." },
        ],
      },
      {
        slug: "water-heater-replacement",
        title: "Water heater replacement",
        summary: "Hot water back fast: a new tank or tankless unit installed and the old one hauled away.",
        intro: "If your water heater is leaking, making noise or just not keeping up, we help you pick the right size, install it to code with new valves, pull the permit and haul the old one away. Usually the same day.",
        includes: [
          "Sizing advice: 40, 50 or 75-gallon tank, or tankless",
          "Draining, removing and hauling away the old unit",
          "New shutoff valve, expansion tank and T&P relief valve",
          "Gas or electric hookup and venting check",
          "Permit pulled where the city requires one",
          "Filling, purging air and a temperature test",
        ],
        steps: [
          { title: "Send us a photo of your water heater", body: "With the label showing brand and size, we can quote it on WhatsApp." },
          { title: "Pick the unit together", body: "We suggest a couple of options for your home and budget, tank or tankless." },
          { title: "Swapped in one visit", body: "We take out the old one, install the new one and leave it heating." },
          { title: "Invoice and warranty", body: "Manufacturer’s warranty on the unit and our own warranty on the install." },
        ],
        priceFrom: "from $1,450",
        image: "fon-a-water-heater",
        faq: [
          { q: "Does the price include the water heater?", a: "Yes. The “from” price is a standard 40-gallon gas tank, installed and hauled away. Bigger tanks and tankless units cost more; you get the full fixed price before we start." },
          { q: "How long does installation take?", a: "Two to four hours for a like-for-like tank swap. Switching to tankless takes most of a day, since it usually needs a bigger gas line and new venting." },
          { q: "Is my water heater worth repairing?", a: "If it’s under eight years old and the problem is the thermostat, igniter or an element, a repair usually makes sense. Phoenix’s hard water wears tanks out faster, so we’ll give you an honest answer." },
        ],
      },
    ],
  },
  pt: {
    title: "Registro Certo · Encanador em São Paulo com preço fechado",
    description: "Registro Certo, encanador em São Paulo: vazamento, entupimento, aquecedor e descarga. Preço fechado antes de começar, nota fiscal e 13 anos de profissão.",
    services: [
      {
        slug: "desentupimento",
        title: "Desentupimento",
        summary: "Pia, ralo, vaso e coluna de esgoto, com máquina e sem quebra-quebra.",
        intro: "Se a água não desce, não precisa quebrar nada. A gente acha o ponto do entupimento, com câmera se precisar, e desentope com máquina. Você sabe o preço antes de começar e a gente deixa tudo testado.",
        includes: [
          "Diagnóstico do ponto do entupimento",
          "Desentupimento com máquina rotativa ou hidrojateamento",
          "Inspeção com câmera se o entupimento voltar",
          "Limpeza de sifão e caixa sifonada",
          "Teste de escoamento na sua frente",
          "Nota fiscal e garantia por escrito",
        ],
        steps: [
          { title: "Você conta o que não escoa", body: "Por telefone ou WhatsApp, com foto se puder. Passamos o preço aproximado e o horário." },
          { title: "Preço fechado ao chegar", body: "Vemos onde está o entupimento e passamos o valor final antes de começar." },
          { title: "Desentupimos e testamos", body: "Tiramos o que está travando, deixamos a água correr com você olhando e limpamos o local." },
        ],
        priceFrom: "a partir de R$ 220",
        image: "fon-a-sink-repair",
        faq: [
          { q: "Vão ter que quebrar alguma coisa?", a: "Quase nunca. A grande maioria dos entupimentos sai com máquina pelo ralo ou pela caixa de inspeção, sem obra." },
          { q: "E se entupir de novo?", a: "Se voltar dentro da garantia, voltamos sem custo. Se tiver um problema de fundo, como cano sem caimento, a gente explica." },
          { q: "Vocês atendem coluna de esgoto de prédio?", a: "Atendemos. Emitimos a nota em nome do condomínio, pro síndico ou a administradora já terem tudo certinho." },
        ],
      },
      {
        slug: "troca-de-aquecedor",
        title: "Troca de aquecedor a gás",
        summary: "Você fica o menor tempo possível sem banho quente: aquecedor novo instalado e o antigo retirado.",
        intro: "Se o seu aquecedor está apagando, fazendo barulho ou não esquenta mais, a gente indica a vazão certa pra sua casa, instala com conexões novas, testa a exaustão e leva o antigo embora. Normalmente no mesmo dia.",
        includes: [
          "Indicação da vazão certa (15, 20 ou 26 litros por minuto)",
          "Desmontagem e retirada do aquecedor antigo",
          "Instalação com flexíveis e registro novos",
          "Conferência da chaminé e da ventilação",
          "Teste de vazamento de gás e de temperatura",
        ],
        steps: [
          { title: "Mande uma foto do aquecedor", body: "Com a etiqueta da marca e o modelo, passamos o preço pelo WhatsApp." },
          { title: "Escolhemos o aparelho com você", body: "Sugerimos dois ou três modelos conforme a sua casa e o seu orçamento." },
          { title: "Trocamos em uma visita", body: "Tiramos o antigo, instalamos o novo e deixamos funcionando." },
          { title: "Nota e garantia", body: "Garantia do fabricante no aparelho e a nossa na instalação." },
        ],
        priceFrom: "a partir de R$ 380",
        image: "fon-a-water-heater",
        faq: [
          { q: "O preço inclui o aquecedor?", a: "O valor “a partir de” cobre a mão de obra e a retirada do antigo. O aparelho depende do modelo; passamos o total fechado antes de começar." },
          { q: "Quanto tempo leva a instalação?", a: "Entre duas e três horas numa troca simples. Se precisar mudar o ponto de gás ou a chaminé, avisamos antes." },
          { q: "Vale a pena consertar o meu aquecedor?", a: "Se ele tem menos de oito anos e o defeito é na placa ou no sensor, costuma compensar consertar. A gente fala com sinceridade." },
        ],
      },
    ],
  },
};
