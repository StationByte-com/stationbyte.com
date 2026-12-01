import type { DemoBusiness, DemoLang } from "../types";

/** The three fictional businesses behind this demo: renovation firms in Valencia, Charleston (South Carolina) and Florianópolis (separate businesses). Numbers are never dialed. */
export const business: Record<DemoLang, DemoBusiness> = {
  es: {
    name: "Acebuche Reformas",
    tagline: "Cocinas, baños y casas que se notan al entrar",
    city: "Valencia",
    phoneDisplay: "600 000 067",
    rating: 4.7,
    reviews: 112,
    years: 18,
    areas: ["Valencia", "Burjassot", "Paterna", "Mislata", "Alboraya", "Torrent"],
    category: "Empresa de reformas",
    hours: "Lun–Vie 8:00–19:00",
    reviewSamples: [
      { name: "Inés R.", text: "Diseñaron la cocina con nosotros y la construyeron sin que tuviéramos que coordinar a nadie. Un solo contacto de principio a fin.", when: "hace 1 mes" },
      { name: "Miguel T.", text: "Reforma integral de un piso antiguo en Ruzafa. Respetaron las vigas y los suelos hidráulicos y el precio no se movió.", when: "hace 4 meses" },
      { name: "Clara S.", text: "El baño quedó precioso y nos lo entregaron limpio y con la garantía firmada.", when: "hace 7 meses" },
    ],
    brand: { primary: "#3D4A3A", onPrimary: "#FFFFFF", secondary: "#765A26", ink: "#23201D", paper: "#EEE9E1" },
  },
  en: {
    name: "Tabby & Pine",
    tagline: "Design-build renovations for Charleston homes",
    city: "Charleston, SC",
    phoneDisplay: "(843) 555-0167",
    rating: 5.0,
    reviews: 31,
    years: 17,
    areas: ["Charleston", "Mount Pleasant", "James Island", "Daniel Island", "Johns Island", "Summerville"],
    category: "Remodeler",
    hours: "Mon–Fri 7:30am–5pm",
    reviewSamples: [
      { name: "Caroline B.", text: "They designed our kitchen with us and built it without us chasing a single sub. One point of contact the whole way through.", when: "1 month ago" },
      { name: "David H.", text: "Whole-home renovation of an 1890s single house in Harleston Village. They saved the heart pine floors and the price never moved.", when: "4 months ago" },
      { name: "Megan L.", text: "Our primary bath came out beautiful, and they handed it over spotless with the warranty in writing.", when: "7 months ago" },
    ],
    brand: { primary: "#55602F", onPrimary: "#FFFFFF", secondary: "#855A36", ink: "#22231C", paper: "#EFEDE3" },
  },
  pt: {
    name: "Garapuvu Reformas",
    tagline: "Reformas com capricho, na Ilha e no Continente",
    city: "Florianópolis",
    phoneDisplay: "(48) 90000-0063",
    rating: 4.9,
    reviews: 57,
    years: 15,
    areas: ["Florianópolis", "São José", "Palhoça", "Biguaçu", "Santo Amaro da Imperatriz", "Governador Celso Ramos"],
    category: "Empresa de reformas",
    hours: "Seg–Sex 8h–18h",
    reviewSamples: [
      { name: "Letícia A.", text: "Projetaram a cozinha com a gente e executaram sem a gente ter que correr atrás de ninguém. Um só contato do início ao fim.", when: "há 1 mês" },
      { name: "André G.", text: "Reforma completa do apartamento no Itacorubi. O preço fechado no começo foi o que pagamos no fim.", when: "há 4 meses" },
      { name: "Júlia M.", text: "O banheiro ficou lindo e entregaram tudo limpo, com a garantia assinada.", when: "há 7 meses" },
    ],
    brand: { primary: "#4E6A2C", onPrimary: "#FFFFFF", secondary: "#7A5F14", ink: "#1F2419", paper: "#EEF0E6" },
  },
};
