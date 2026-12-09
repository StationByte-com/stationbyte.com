import type { Locale } from "@/i18n/locales";

/** Calenspot facts that don't change with language; the case study's prose is in messages `calenspot`. */
export const calenspot = {
  slug: "calenspot",
  name: "Calenspot",
  url: "https://calenspot.com",
  /** The product was called SkedEz (skedez.com, now a redirect) until 2026-11-23; kept so searches for the old name still find it. */
  formerName: "SkedEz",
  appStore: "https://apps.apple.com/app/id6792147747",
  googlePlay: "https://play.google.com/store/apps/details?id=com.calenspot.app",
};

/**
 * The published plans (Free, Pro, Teams) as one schema.org offer. Google rejects a Product with no offers,
 * review or rating ("product snippets"). Keep in step with the `calenspot.pricing` copy in messages.
 */
export const calenspotOffers = {
  "@type": "AggregateOffer",
  priceCurrency: "EUR",
  lowPrice: "0",
  highPrice: "24.90",
  offerCount: 3,
  url: calenspot.url,
} as const;

/** The app screens shown on the site, in this order (real screenshots from the app, with a sample business). */
export const appScreens = ["today", "calendar", "booking"] as const;
export type AppScreen = (typeof appScreens)[number];

/** The app ships in these languages; the others show the English screens. */
const appLocales: readonly Locale[] = ["en", "es", "pt-br", "fr", "de", "it"];

/** Path of an app screenshot (600 × 1304) in the visitor's language, or English when the app has no such language. */
export const appShot = (locale: Locale, screen: AppScreen) =>
  `/images/calenspot-app/${appLocales.includes(locale) ? locale : "en"}-${screen}.webp`;
