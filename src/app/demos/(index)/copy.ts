import type { ExampleTrade } from "@/content/websites";
import type { DemoLang } from "@/demos/types";

/**
 * Text of the demos index (/demos), once per demo language. The index sits outside [locale], so its copy lives here
 * rather than in messages/*.json. The three entries must keep the same shape.
 */
export type DemoIndexCopy = {
  title: string;
  description: string;
  /** Accessible name of the language switch. */
  language: string;
  eyebrow: string;
  heading: string;
  lede: string;
  /** Link to the StationByte plans and prices in the same language. */
  prices: string;
  /** Call to action under the header, opening StationByte's WhatsApp with `message`. */
  whatsappCta: string;
  message: string;
  trades: Record<ExampleTrade, string>;
  /** Design name per demo, shown after its letter. */
  designs: Record<string, string>;
};

export const demoIndexCopy: Record<DemoLang, DemoIndexCopy> = {
  es: {
    title: "Webs de ejemplo",
    description: "Doce webs de ejemplo para oficios, cada una como un negocio ficticio en España, Estados Unidos y Brasil.",
    language: "Idioma",
    eyebrow: "StationByte · Demos",
    heading: "Webs de ejemplo",
    lede: "Doce diseños, tres por oficio, cada uno como un negocio ficticio en España, Estados Unidos y Brasil, con todos los extras activados: varios idiomas, páginas de servicio, ficha de Google, reseñas e imagen de marca.",
    prices: "Ver planes y precios",
    whatsappCta: "¿Te gusta? Pídela por WhatsApp",
    message: "Hola, he visto las webs de ejemplo y quiero una para mi negocio: ",
    trades: { reformas: "Reformas", fontaneria: "Fontanería", electricidad: "Electricidad", pintura: "Pintura" },
    designs: {
      "reformas-a": "Precio Cerrado",
      "reformas-b": "Portfolio Editorial",
      "reformas-c": "Tu Jefe de Obra",
      "fontaneria-a": "Urgencia directa",
      "fontaneria-b": "Precio a la vista",
      "fontaneria-c": "Tu fontanero de barrio",
      "electricidad-a": "Avería al momento",
      "electricidad-b": "Ficha técnica",
      "electricidad-c": "Electricista de barrio",
      "pintura-a": "Presupuesto por foto",
      "pintura-b": "Acabado de revista",
      "pintura-c": "Casa protegida",
    },
  },
  en: {
    title: "Example websites",
    description: "Twelve example websites for local trades, each one a fictional business in Spain, the United States, and Brazil.",
    language: "Language",
    eyebrow: "StationByte · Demos",
    heading: "Example websites",
    lede: "Twelve designs, three per trade, each one a fictional business in Spain, the United States, and Brazil, with every extra switched on: several languages, service pages, a Google profile, reviews, and a brand identity.",
    prices: "See plans and prices",
    whatsappCta: "Like one? Ask for yours on WhatsApp",
    message: "Hi, I’ve seen the example websites and I’d like one for my business: ",
    trades: { reformas: "Remodeling", fontaneria: "Plumbing", electricidad: "Electrical", pintura: "Painting" },
    designs: {
      "reformas-a": "Fixed price",
      "reformas-b": "Editorial portfolio",
      "reformas-c": "Your site foreman",
      "fontaneria-a": "Direct emergency",
      "fontaneria-b": "Prices up front",
      "fontaneria-c": "Your neighborhood plumber",
      "electricidad-a": "Breakdowns, right away",
      "electricidad-b": "Spec sheet",
      "electricidad-c": "Neighborhood electrician",
      "pintura-a": "Quote from a photo",
      "pintura-b": "Magazine finish",
      "pintura-c": "Protected home",
    },
  },
  pt: {
    title: "Sites de exemplo",
    description: "Doze sites de exemplo para prestadores de serviço, cada um como um negócio fictício na Espanha, nos Estados Unidos e no Brasil.",
    language: "Idioma",
    eyebrow: "StationByte · Demos",
    heading: "Sites de exemplo",
    lede: "Doze designs, três por área, cada um como um negócio fictício na Espanha, nos Estados Unidos e no Brasil, com todos os extras ativados: vários idiomas, páginas de serviço, perfil do Google, avaliações e identidade visual.",
    prices: "Ver planos e preços",
    whatsappCta: "Gostou? Peça o seu pelo WhatsApp",
    message: "Olá, vi os sites de exemplo e quero um para o meu negócio: ",
    trades: { reformas: "Reformas", fontaneria: "Hidráulica", electricidad: "Elétrica", pintura: "Pintura" },
    designs: {
      "reformas-a": "Preço fechado",
      "reformas-b": "Portfólio editorial",
      "reformas-c": "Seu mestre de obras",
      "fontaneria-a": "Urgência direta",
      "fontaneria-b": "Preço transparente",
      "fontaneria-c": "Seu encanador do bairro",
      "electricidad-a": "Pane na hora",
      "electricidad-b": "Ficha técnica",
      "electricidad-c": "Eletricista do bairro",
      "pintura-a": "Orçamento pela foto",
      "pintura-b": "Acabamento de revista",
      "pintura-c": "Casa protegida",
    },
  },
};
