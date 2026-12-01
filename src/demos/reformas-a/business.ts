import type { DemoBusiness, DemoLang } from "../types";

/** The three fictional businesses behind this demo: renovation firms in Valencia, Austin (Texas) and Curitiba (separate businesses). Numbers are never dialed. */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Cota Cero Reformas",
    tagline: "Precio cerrado, por escrito y por partidas",
    city: "Valencia",
    phoneDisplay: "600 000 035",
    rating: 4.8,
    reviews: 64,
    years: 12,
    areas: ["Valencia", "Paterna", "Burjassot", "Mislata", "Torrent", "Alboraya"],
    category: "Empresa de reformas",
    hours: "Lun–Vie 8:00–19:00",
    reviewSamples: [
      { name: "Mercedes P.", text: "El presupuesto del baño venía por partidas, con marcas y modelos. Lo que pagamos al final fue exactamente eso.", when: "hace 1 mes" },
      { name: "Jorge A.", text: "Reformaron la cocina en cuatro semanas, el día que ponía el contrato. El jefe de obra nos mandaba fotos cada viernes.", when: "hace 3 meses" },
      { name: "Laura C.", text: "Piso completo en Burjassot. Un solo interlocutor para todo y la fecha de entrega con penalización por escrito.", when: "hace 6 meses" },
    ],
    brand: { primary: "#B04A26", onPrimary: "#FFFFFF", secondary: "#E9A27F", ink: "#1E2A2F", paper: "#F4F1EA" },
  },
  en: {
    name: "Ledgerline Remodeling",
    tagline: "Fixed-price remodeling, in writing",
    city: "Austin, TX",
    phoneDisplay: "(512) 555-0134",
    rating: 4.9,
    reviews: 38,
    years: 9,
    areas: ["Austin", "Round Rock", "Cedar Park", "Pflugerville", "Lakeway", "Buda"],
    category: "General contractor",
    hours: "Mon–Fri 7am–6pm",
    reviewSamples: [
      { name: "Jennifer M.", text: "Our hall bath estimate listed every tile and fixture by model number, and the final invoice matched it to the dollar.", when: "1 month ago" },
      { name: "Marcus T.", text: "Kitchen remodel in Crestview finished in six weeks, right on the contract date. We got photo updates every Friday.", when: "3 months ago" },
      { name: "Ashley R.", text: "Whole-home remodel in Travis Heights with one project manager and a finish date in writing. They beat it by two days.", when: "6 months ago" },
    ],
    brand: { primary: "#8E3524", onPrimary: "#FFFFFF", secondary: "#D8A657", ink: "#2B2421", paper: "#F5EFE7" },
  },
  pt: {
    name: "Gabarito Reformas",
    tagline: "Preço fechado no contrato, item por item",
    city: "Curitiba",
    phoneDisplay: "(41) 90000-0027",
    rating: 4.7,
    reviews: 93,
    years: 11,
    areas: ["Curitiba", "São José dos Pinhais", "Pinhais", "Colombo", "Araucária", "Campo Largo"],
    category: "Empresa de reformas",
    hours: "Seg–Sex 8h–18h",
    reviewSamples: [
      { name: "Simone K.", text: "O orçamento do banheiro veio item por item, com marca e modelo. O valor final foi exatamente o combinado.", when: "há 1 mês" },
      { name: "Ricardo B.", text: "Reformaram a cozinha em quatro semanas, na data do contrato. O mestre de obras mandava fotos toda sexta.", when: "há 3 meses" },
      { name: "Daniela F.", text: "Apartamento completo no Batel com um só responsável e multa por atraso no contrato. Entregaram antes.", when: "há 6 meses" },
    ],
    brand: { primary: "#B23C3A", onPrimary: "#FFFFFF", secondary: "#F4A9A0", ink: "#22262B", paper: "#F1EEEC" },
  },
};
