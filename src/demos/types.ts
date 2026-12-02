import type { ComponentType } from "react";
import type { ExampleTrade } from "@/content/websites";

/**
 * Demo client websites shown at /demos/<slug>/<lang>. Each demo is one design dressed as a complete, fictional
 * business per language (its own name, logo, palette and market), built the way a real client site would be,
 * with every add-on switched on: a second language, extra service pages, a Google profile, reviews and a brand.
 *
 * Nothing here is real: names are invented and checked to be unused, phone numbers are fictional (never dialled:
 * contact buttons open StationByte's WhatsApp instead), and there are no street addresses.
 */
export type DemoLang = "es" | "en" | "pt";
export const demoLangs: DemoLang[] = ["es", "en", "pt"];
/** BCP 47 tag per demo language: es is a Spanish business, en a US one, pt a Brazilian one. */
export const demoLocale: Record<DemoLang, string> = { es: "es-ES", en: "en-US", pt: "pt-BR" };
/** The StationByte landing page that matches each demo language. */
export const demoLanding: Record<DemoLang, string> = { es: "/es/websites", en: "/websites", pt: "/pt-br/websites" };

/** The fictional business behind a demo in one language: es is in Spain, en in the United States, pt in Brazil (separate businesses). */
export type DemoBusiness = {
  name: string;
  /** One-line brand promise used under the logo and in the Google card. */
  tagline: string;
  /** Town or city the business serves (no street address). */
  city: string;
  /** Fictional number as printed, e.g. "600 000 017", "(512) 555-0123" (US 555-01xx fiction range) or "(11) 90000-0017". Never dialed. */
  phoneDisplay: string;
  rating: number;
  reviews: number;
  years: number;
  /** Fictional owner's first name, if the design shows one. */
  owner?: string;
  areas: string[];
  /** Category as Google would show it, e.g. "Fontanero" / "Plumber". */
  category: string;
  /** Opening hours as the Google card prints them, matching the demo's own copy, e.g. "Lun–Vie 8:00–20:00". */
  hours: string;
  /** Three sample reviews written for this trade and market (shown as examples). */
  reviewSamples: { name: string; text: string; when: string }[];
  brand: DemoBrand;
};

export type DemoBrand = {
  /** Main brand colour (buttons, accents). */
  primary: string;
  /** Text colour on `primary`. */
  onPrimary: string;
  /** Second brand colour. */
  secondary: string;
  /** Dark ink for text. */
  ink: string;
  /** Page background. */
  paper: string;
};

/** The business's logo. `mark` is the symbol alone (favicon, avatar); `full` is symbol + wordmark. */
export type LogoProps = { variant?: "full" | "mark"; size?: number; tone?: "light" | "dark"; className?: string };

/** One extra page (the "Página extra" add-on): a service with its own URL. */
export type DemoService = {
  slug: string;
  title: string;
  /** One-line summary for cards and the meta description. */
  summary: string;
  intro: string;
  /** What the job includes. */
  includes: string[];
  /** Short steps for this service. */
  steps: { title: string; body: string }[];
  /** Optional "desde" price as printed, e.g. "desde 1.900 €". */
  priceFrom?: string;
  /** Image key from /images/demos (without extension), e.g. "ref-a-bath-shower". */
  image: string;
  faq: { q: string; a: string }[];
};

export type DemoCopy = {
  /** <title> and meta description. */
  title: string;
  description: string;
  services: DemoService[];
};

/** Where every call/WhatsApp button in a demo goes: StationByte's WhatsApp, saying which demo they saw. */
export type DemoContact = { whatsapp: string; call: string };

export type DemoHomeProps = {
  lang: DemoLang;
  copy: DemoCopy;
  meta: DemoMeta;
  business: DemoBusiness;
  Logo: ComponentType<LogoProps>;
  contact: DemoContact;
  /** Builds internal links: href() is the demo home, href("bano") a service page, both in the current language. */
  href: (page?: string) => string;
  /** The same page in each language, for the language switcher. */
  paths: Record<DemoLang, string>;
};

export type DemoMeta = {
  slug: string;
  trade: ExampleTrade;
  /** Design name shown in the demos index, e.g. "Precio Cerrado". */
  design: string;
};

export type DemoModule = {
  meta: DemoMeta;
  business: Record<DemoLang, DemoBusiness>;
  /** One logo component per language, since each language is its own business name. */
  logos: Record<DemoLang, ComponentType<LogoProps>>;
  copy: Record<DemoLang, DemoCopy>;
  /** The home page (the converted design). Service pages use the shared template. */
  Home: ComponentType<DemoHomeProps>;
};
