import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import type { DemoLang } from "@/demos/types";
import { demoLocale } from "@/demos/types";
import "../globals.css";

/**
 * Shared by the two root layouts under /demos (the index, and each demo in its own language): sample client
 * websites, outside the studio's own languages, header and footer. Every demo page is kept out of search engines;
 * prospects reach them through links we send or the offer page.
 */
export const demoMetadata: Metadata = {
  title: { default: "Demos · StationByte", template: "%s · Demo StationByte" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export const demoViewport: Viewport = { width: "device-width", initialScale: 1 };

/** The document, in the page's language (`lang` on <html>, so translation offers and screen readers get it right). */
export function DemoHtml({ lang, children }: { lang: DemoLang; children: React.ReactNode }) {
  return (
    <html lang={demoLocale[lang]} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-white">
        {/* Small phones (≤400 px): the header logo steps down a little so it never meets the ES/EN/PT switch. */}
        <style>{"@media (max-width:400px){header [role=img][aria-label]{zoom:.86}}@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important;scroll-behavior:auto!important}}"}</style>
        {children}
      </body>
    </html>
  );
}
