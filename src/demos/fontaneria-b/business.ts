import type { DemoBusiness, DemoLang } from "../types";

/** The three fictional businesses behind this demo: plumbers in Málaga, Columbus and Goiânia (separate businesses). */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Cuenta Clara",
    tagline: "Fontanería con precio por escrito",
    city: "Málaga",
    phoneDisplay: "600 000 052",
    rating: 4.9,
    reviews: 88,
    years: 14,
    areas: ["Málaga", "Cártama", "Alhaurín de la Torre", "Torremolinos", "Mijas"],
    category: "Fontanero",
    hours: "Lun–Vie 8:00–20:00 · Sáb 9:00–14:00",
    reviewSamples: [
      { name: "Dolores A.", text: "Tenía una mancha de humedad en el pasillo. Localizaron la fuga sin romper media pared y el presupuesto venía desglosado línea a línea.", when: "hace 3 semanas" },
      { name: "Sergio B.", text: "Nos cambiaron la bañera por un plato de ducha en dos días. Mi padre ya entra sin miedo a resbalar.", when: "hace 2 meses" },
      { name: "Nuria E.", text: "Les pedí precio por una cisterna que no paraba de cargar. Me mandaron el presupuesto por escrito y fue exactamente eso.", when: "hace 5 meses" },
    ],
    brand: { primary: "#1E6B4E", onPrimary: "#FFFFFF", secondary: "#183A2C", ink: "#1F2A24", paper: "#F5F1E8" },
  },
  en: {
    name: "Paper Trail Plumbing",
    tagline: "Plumbing with the price in writing",
    city: "Columbus",
    phoneDisplay: "(614) 555-0163",
    rating: 4.7,
    reviews: 41,
    years: 9,
    areas: ["Columbus", "Upper Arlington", "Westerville", "Dublin", "Grove City", "Hilliard"],
    category: "Plumber",
    hours: "Mon–Fri 8am–6pm · Sat 9am–1pm",
    reviewSamples: [
      { name: "Karen S.", text: "Our water bill doubled and the meter kept spinning with everything off. They found the leak in the basement wall and only opened up one small patch of drywall.", when: "3 weeks ago" },
      { name: "Derek W.", text: "Tub ripped out and a walk-in shower installed in two days. The written quote listed every part, and the final invoice matched it to the dollar.", when: "2 months ago" },
      { name: "Priya N.", text: "Called about a leaky outdoor spigot and a toilet that kept running. Itemized estimate before they started, and both fixed in one visit.", when: "5 months ago" },
    ],
    brand: { primary: "#0B7A56", onPrimary: "#FFFFFF", secondary: "#0F3B33", ink: "#15241D", paper: "#F1F4EF" },
  },
  pt: {
    name: "Conta Limpa",
    tagline: "Encanador com o preço por escrito",
    city: "Goiânia",
    phoneDisplay: "(62) 90000-0057",
    rating: 4.9,
    reviews: 23,
    years: 7,
    areas: ["Goiânia", "Aparecida de Goiânia", "Trindade", "Senador Canedo", "Goianira"],
    category: "Encanador",
    hours: "Seg–Sex 8h–19h · Sáb 8h–13h",
    reviewSamples: [
      { name: "Vanessa D.", text: "A conta de água veio o dobro. Acharam o vazamento na parede do banheiro e só quebraram um azulejo.", when: "há 3 semanas" },
      { name: "Eduardo F.", text: "Fizeram a reforma do banheiro dos meus pais em Goiânia com orçamento item por item. Entregaram no prazo.", when: "há 2 meses" },
      { name: "Tatiane B.", text: "Limparam a caixa d’água e trocaram a boia. Mandaram fotos do antes e depois e a nota fiscal certinha.", when: "há 5 meses" },
    ],
    brand: { primary: "#2E7D32", onPrimary: "#FFFFFF", secondary: "#1F3D1E", ink: "#1B2A1A", paper: "#F4F2E9" },
  },
};
