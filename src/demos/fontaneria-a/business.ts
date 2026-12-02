import type { DemoBusiness, DemoLang } from "../types";

/** The three fictional businesses behind this demo: plumbers in Málaga, Phoenix and São Paulo (separate businesses). */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Junta Seca",
    tagline: "Fontanería urgente · Málaga",
    city: "Málaga",
    phoneDisplay: "600 000 031",
    rating: 4.8,
    reviews: 137,
    years: 18,
    areas: ["Málaga", "Torremolinos", "Benalmádena", "Rincón de la Victoria", "Alhaurín de la Torre"],
    category: "Fontanero",
    hours: "Lun–Sáb 8:00–21:00",
    reviewSamples: [
      { name: "Isabel C.", text: "Vino en una hora por la fuga del termo y cobró lo que dijo por WhatsApp. Ni un euro más.", when: "hace 2 semanas" },
      { name: "Manuel O.", text: "Teníamos el fregadero atascado un domingo por la mañana. Lo desatascaron con máquina y nos dejaron la cocina limpia.", when: "hace 1 mes" },
      { name: "Raquel D.", text: "Cambio de termo eléctrico de 80 litros en Torremolinos. Se llevaron el viejo y en tres horas teníamos agua caliente.", when: "hace 3 meses" },
    ],
    brand: { primary: "#C2410C", onPrimary: "#FFFFFF", secondary: "#12233A", ink: "#10202F", paper: "#F4F2EE" },
  },
  en: {
    name: "Sundog Plumbing",
    tagline: "Emergency plumbing · Phoenix",
    city: "Phoenix",
    phoneDisplay: "(602) 555-0147",
    rating: 4.9,
    reviews: 64,
    years: 11,
    areas: ["Phoenix", "Scottsdale", "Tempe", "Mesa", "Glendale", "Chandler"],
    category: "Plumber",
    hours: "Mon–Sat 7am–8pm",
    reviewSamples: [
      { name: "Mike R.", text: "Our water heater split open in the garage at 7pm in July. They had a new 50-gallon tank in by noon the next day, at the price they quoted on the phone.", when: "2 weeks ago" },
      { name: "Jessica T.", text: "Kitchen drain backed up the night before we had family coming. Cleared in 40 minutes, and they ran a camera to show us the line was clean.", when: "1 month ago" },
      { name: "Carlos M.", text: "Slab leak under our house in Tempe. They found it with acoustic gear and rerouted the line through the attic instead of jackhammering the floor.", when: "3 months ago" },
    ],
    brand: { primary: "#9A3412", onPrimary: "#FFFFFF", secondary: "#1E2F6E", ink: "#0D1830", paper: "#F3F4F7" },
  },
  pt: {
    name: "Registro Certo",
    tagline: "Encanador com preço fechado · São Paulo",
    city: "São Paulo",
    phoneDisplay: "(11) 90000-0038",
    rating: 4.7,
    reviews: 152,
    years: 13,
    areas: ["São Paulo", "Osasco", "Santo André", "São Caetano do Sul", "Guarulhos", "Taboão da Serra"],
    category: "Encanador",
    hours: "Seg–Sex 8h–19h · Sáb 8h–13h",
    reviewSamples: [
      { name: "Gabriela P.", text: "Vazamento embaixo da pia da cozinha. Chegaram em uma hora e cobraram exatamente o que passaram no WhatsApp.", when: "há 2 semanas" },
      { name: "Felipe M.", text: "Desentupiram a pia e o ralo da área de serviço lá em Osasco. Rápidos e deixaram tudo limpo.", when: "há 1 mês" },
      { name: "Renata O.", text: "Trocaram o aquecedor a gás do apartamento com nota fiscal e explicaram como regular a temperatura.", when: "há 3 meses" },
    ],
    brand: { primary: "#B45309", onPrimary: "#FFFFFF", secondary: "#14284F", ink: "#111C33", paper: "#F7F4EF" },
  },
};
