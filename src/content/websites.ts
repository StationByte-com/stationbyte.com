import { localePath, type Locale } from "@/i18n/locales";
import type { DemoLang } from "@/demos/types";
/**
 * The local-business websites offer (/websites): fixed prices per currency, matching the Stripe Prices tagged
 * `project=stationbyte-websites` (one Price per item, with `currency_options` for every currency below).
 * Amounts are final: StationByte LLC (USA) invoices them, and business clients self-assess any VAT.
 */
export const currencies = ["EUR", "BRL", "USD", "GBP"] as const;
export type Currency = (typeof currencies)[number];

type PriceSheet = {
  monthly: { essential: number; professional: number; complete: number };
  /** One-off part of the Complete pack. */
  completeOnce: number;
  extras: { page: number; language: number; google: number; brand: number };
};

export const websitePrices: Record<Currency, PriceSheet> = {
  EUR: { monthly: { essential: 25, professional: 29, complete: 29 }, completeOnce: 149, extras: { page: 19, language: 49, google: 49, brand: 149 } },
  BRL: { monthly: { essential: 79, professional: 99, complete: 99 }, completeOnce: 499, extras: { page: 59, language: 149, google: 149, brand: 499 } },
  USD: { monthly: { essential: 29, professional: 35, complete: 35 }, completeOnce: 179, extras: { page: 25, language: 59, google: 59, brand: 179 } },
  GBP: { monthly: { essential: 22, professional: 25, complete: 25 }, completeOnce: 129, extras: { page: 16, language: 42, google: 42, brand: 129 } },
};

/** Pages included in the Complete pack's one-off part. */
export const completeIncludedPages = 3;

export type WebsitePlan = keyof PriceSheet["monthly"];
export const websitePlans: WebsitePlan[] = ["essential", "professional", "complete"];

/** What the Complete pack's one-off contents would cost one by one. */
export const completeWorth = (c: Currency) => {
  const x = websitePrices[c].extras;
  return x.brand + x.google + completeIncludedPages * x.page;
};

/** Amount in the language's own format: "€25" (en), "25 €" (es), "R$ 79" (pt-BR), with cents only when there are any. */
const formatters = new Map<string, Intl.NumberFormat>();
/** Formats an amount in a currency; formatters are cached, since the rolling totals call this on every frame. */
export const formatMoney = (htmlLang: string, currency: Currency, amount: number) => {
  const cents = Number.isInteger(Math.round(amount * 100) / 100) ? 0 : 2;
  const key = `${htmlLang}|${currency}|${cents}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat(htmlLang, { style: "currency", currency, currencyDisplay: "narrowSymbol", minimumFractionDigits: cents, maximumFractionDigits: 2 });
    formatters.set(key, f);
  }
  // "$" alone is ambiguous outside English ("29 $" could be any dollar), so there USD is "US$" wherever the locale puts its symbol.
  const usDollar = currency === "USD" && !htmlLang.startsWith("en");
  return f.formatToParts(amount).map((p) => (usDollar && p.type === "currency" ? "US$" : p.value)).join("");
};

/** The currency each language opens with, before the visitor's time zone refines it. */
export const localeCurrency: Record<string, Currency> = {
  en: "USD",
  es: "EUR",
  "pt-br": "BRL",
  fr: "EUR",
  de: "EUR",
  it: "EUR",
  nl: "EUR",
  ja: "USD",
  ko: "USD",
};

// Euro-area time zones (IANA names), the UK, Brazil and the US; anything else keeps the language's currency.
// Bulgaria has used the euro since January 2026. Northern Cyprus (Asia/Famagusta) does not, so only Nicosia counts.
const EURO_ZONES = /^Europe\/(Madrid|Lisbon|Paris|Berlin|Rome|Amsterdam|Brussels|Luxembourg|Vienna|Dublin|Helsinki|Athens|Tallinn|Riga|Vilnius|Bratislava|Ljubljana|Zagreb|Malta|Monaco|Andorra|San_Marino|Vatican|Busingen|Sofia|Nicosia|Mariehamn|Podgorica)$|^Asia\/Nicosia$|^Atlantic\/(Canary|Madeira|Azores)$|^Africa\/Ceuta$|^America\/(Guadeloupe|Martinique|Cayenne)$|^Indian\/(Reunion|Mayotte)$/;
const UK_ZONES = /^Europe\/(London|Belfast|Guernsey|Jersey|Isle_of_Man|Gibraltar)$/;
const BR_ZONES = /^America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Maceio|Belem|Manaus|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Rio_Branco|Araguaina|Santarem|Noronha|Eirunepe)$/;
const US_ZONES = /^America\/(New_York|Chicago|Denver|Phoenix|Los_Angeles|Anchorage|Detroit|Boise|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+|Juneau|Sitka|Nome|Yakutat|Metlakatla|Adak|Menominee|Puerto_Rico|St_Thomas)$|^Pacific\/(Honolulu|Guam|Saipan|Pago_Pago)$/;

/** The visitor's likely currency from their device time zone: no IP lookup, no cookie. */
export function currencyFromTimeZone(timeZone: string | undefined): Currency | null {
  if (!timeZone) return null;
  if (EURO_ZONES.test(timeZone)) return "EUR";
  if (UK_ZONES.test(timeZone)) return "GBP";
  if (BR_ZONES.test(timeZone)) return "BRL";
  if (US_ZONES.test(timeZone)) return "USD";
  return null;
}

/** Real device geometry used by the mockups, in points (CSS px). */
export const devices = {
  /** MacBook Pro 14" at its default "looks like" resolution: the 37-point menu bar beside the notch, then Safari's 52-point toolbar. */
  macbook: { width: 1512, height: 982, menuBar: 37, toolbar: 52 },
  /** iPhone 16: 393 × 852 points, 54-point status bar, Dynamic Island 126 × 37 points, 11 points from the top. */
  iphone: { width: 393, height: 852, statusBar: 54, island: { width: 126, height: 37, top: 11 }, radius: 55 },
} as const;

export type ExampleTrade = "reformas" | "fontaneria" | "electricidad" | "pintura";
export const exampleTrades: ExampleTrade[] = ["reformas", "fontaneria", "electricidad", "pintura"];

/**
 * Example sites, three designs per trade, each one the demo at /demos/<id> as a fictional business per language
 * (Spain, United States, Brazil). Screenshots live in /images/websites/examples/<id>-<lang>-mac.webp (1512 × 930, shown below
 * the menu bar and Safari’s toolbar, cropped at the bottom) and <id>-<lang>-iphone.webp (393 × 798 at 2x, below the
 * status bar). `host` is the address shown in Safari: design A on a StationByte subdomain, B and C on own domains.
 * `bar` is the page's top colour, which iOS Safari also paints behind the status bar.
 */
type ExampleSite = { id: string; host: Record<DemoLang, string>; bar: Record<DemoLang, string> };

// EXAMPLES:START (generated by the demo screenshot script)
export const examples: Record<ExampleTrade, ExampleSite[]> = {
  reformas: [
    { id: "reformas-a", host: { es: "cotaceroreformas.stationbyte.com", en: "ledgerlineremodeling.stationbyte.com", pt: "gabaritoreformas.stationbyte.com" }, bar: { es: "#f4f1ea", en: "#f5efe7", pt: "#f1eeec" } },
    { id: "reformas-b", host: { es: "acebuchereformas.es", en: "tabbyandpine.com", pt: "garapuvureformas.com.br" }, bar: { es: "#eee9e1", en: "#efede3", pt: "#eef0e6" } },
    { id: "reformas-c", host: { es: "rajoletareformas.com", en: "salalremodeling.com", pt: "tramelareformas.com.br" }, bar: { es: "#fff8ee", en: "#f6f8f4", pt: "#f2f7f5" } },
  ],
  fontaneria: [
    { id: "fontaneria-a", host: { es: "juntaseca.stationbyte.com", en: "sundogplumbing.stationbyte.com", pt: "registrocerto.stationbyte.com" }, bar: { es: "#ffffff", en: "#ffffff", pt: "#ffffff" } },
    { id: "fontaneria-b", host: { es: "cuentaclara.es", en: "papertrailplumbing.com", pt: "contalimpa.com.br" }, bar: { es: "#f5f1e8", en: "#f1f4ef", pt: "#f4f2e9" } },
    { id: "fontaneria-c", host: { es: "lallaveazul.com", en: "porchlightplumbing.com", pt: "cacimbaencanamentos.com.br" }, bar: { es: "#f8f6f1", en: "#f3f7fa", pt: "#f5f8f7" } },
  ],
  electricidad: [
    { id: "electricidad-a", host: { es: "faseviva.stationbyte.com", en: "ampwatchelectric.stationbyte.com", pt: "voltajaeletricistas.stationbyte.com" }, bar: { es: "#14161a", en: "#1a1714", pt: "#181c22" } },
    { id: "electricidad-b", host: { es: "calibraelectricidad.es", en: "codeworthyelectric.com", pt: "tensaoexata.com.br" }, bar: { es: "#e6e6eb", en: "#e4e7ea", pt: "#e7e6ec" } },
    { id: "electricidad-c", host: { es: "luzdebarrio.com", en: "tidelightelectric.com", pt: "candeiaeletricistas.com.br" }, bar: { es: "#f7f2ec", en: "#f5f1ea", pt: "#f6f1ee" } },
  ],
  pintura: [
    { id: "pintura-a", host: { es: "linealimpia.stationbyte.com", en: "bluetapepaintingco.stationbyte.com", pt: "duasdemaospinturas.stationbyte.com" }, bar: { es: "#f6f4ef", en: "#f4f5f8", pt: "#f3f6f8" } },
    { id: "pintura-b", host: { es: "tallermalva.es", en: "rosewashpainting.com", pt: "ateliebuganvilia.com.br" }, bar: { es: "#f2ece9", en: "#f3edeb", pt: "#f6eef0" } },
    { id: "pintura-c", host: { es: "mantaybrocha.com", en: "tidyladderpainting.com", pt: "casacobertapinturas.com.br" }, bar: { es: "#ffffff", en: "#ffffff", pt: "#ffffff" } },
  ],
};
// EXAMPLES:END

/** Which demo market a landing-page language shows: Spain for Spanish, Brazil for Portuguese, the US for the rest. */
export const demoLangFor = (locale: string): DemoLang => (locale === "es" ? "es" : locale === "pt-br" ? "pt" : "en");

export const exampleShot = (id: string, lang: DemoLang, device: "mac" | "iphone") => `/images/websites/examples/${id}-${lang}-${device}.webp`;

/** Whether a top-bar colour needs light status-bar icons. */
export function isDarkBar(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 < 0.5;
}

/** The example shown in the page's hero. */
export const heroExample = examples.reformas[1];

/**
 * WhatsApp number every call to action on /websites opens (E.164 digits, no "+"), from the build environment so it
 * never lives in the repo. Without it, the buttons fall back to the contact page.
 */
export const websitesWhatsApp = (process.env.NEXT_PUBLIC_WEBSITES_WHATSAPP ?? "").replace(/\D/g, "");

/** A wa.me link with the message already written, or the contact page in the visitor's language when no number is configured. */
export const whatsappHref = (text: string, locale: Locale) =>
  websitesWhatsApp ? `https://wa.me/${websitesWhatsApp}?text=${encodeURIComponent(text)}` : localePath(locale, "/contact");
