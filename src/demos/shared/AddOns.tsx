import type { ComponentType } from "react";
import Link from "next/link";
import type { DemoBrand, DemoBusiness, DemoContact, DemoLang, LogoProps } from "../types";
import { demoLangs, demoLanding, demoLocale } from "../types";
import { ui } from "./ui";

/**
 * The add-ons every demo shows switched on, drawn as the real thing would look on a client's site:
 * the language switcher (Segundo idioma), the Google profile card (Ficha de Google), reviews and WhatsApp.
 * Styled from the business's own brand; the logo comes from the demo (Imagen de marca).
 */

/** Brand colour for text on light backgrounds: the primary, unless it is too light to read (yellow, lime…). */
export function accentText(brand: DemoBrand) {
  const hex = brand.primary.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Against white (L = 1), 4.5:1 contrast needs L <= 0.183.
  return lum <= 0.183 ? brand.primary : brand.ink;
}

/** ES · EN switcher. `paths` maps each language to the same page in that language. */
export function LanguageSwitch({ lang, paths, tone = "light" }: { lang: DemoLang; paths: Record<DemoLang, string>; tone?: "light" | "dark" }) {
  const t = ui[lang];
  return (
    <nav aria-label={t.language} className="flex shrink-0 items-center gap-1 rounded-full p-1 max-[400px]:gap-0 max-[400px]:p-0.5" style={{ background: tone === "dark" ? "rgb(255 255 255 / 0.12)" : "rgb(0 0 0 / 0.06)" }}>
      {demoLangs.map((l) => (
        <Link
          key={l}
          href={paths[l]}
          hrefLang={demoLocale[l]}
          lang={demoLocale[l]}
          aria-current={l === lang ? "page" : undefined}
          data-active={l === lang ? "" : undefined}
          className="grid min-h-11 min-w-10 place-items-center rounded-full px-2.5 text-[13px] font-semibold uppercase transition-colors md:min-h-9 max-[400px]:min-w-8 max-[400px]:px-1.5 max-[400px]:text-[12px]"
          style={l === lang ? { background: tone === "dark" ? "#fff" : "#111", color: tone === "dark" ? "#111" : "#fff" } : { color: tone === "dark" ? "#fff" : "#111" }}
        >
          {l}
        </Link>
      ))}
    </nav>
  );
}

const Stars = ({ rating, color = "#f4b400", size = 16 }: { rating: number; color?: string; size?: number }) => (
  <span aria-hidden="true" className="inline-flex" style={{ gap: 1 }}>
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24">
        <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8Z" fill={i < Math.round(rating) ? color : "#d9d9d9"} />
      </svg>
    ))}
  </span>
);

const fmtRating = (lang: DemoLang, n: number) => n.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/**
 * The Google profile as a customer sees it in Maps: logo, name, rating, category, hours, the action buttons and a
 * stylised map with the pin. A mockup of the "Ficha de Google" add-on: no Google logo, no live data.
 */
export function GoogleProfile({ lang, business, Logo, contact, background, zonesId = "zonas" }: { lang: DemoLang; business: DemoBusiness; Logo: ComponentType<LogoProps>; contact: DemoContact; background?: string; /** Id of the service-area section on the page, which the directions button points to. */ zonesId?: string }) {
  const t = ui[lang];
  const { brand } = business;
  return (
    <section aria-label={t.googleTitle} style={{ background: background ?? brand.paper, color: brand.ink }} className="px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-[1120px] items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="flex flex-col gap-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: accentText(brand) }}>{t.googleNote}</p>
          <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.1] tracking-[-0.02em]">{t.googleTitle}</h2>
          <p className="flex items-center gap-2 text-[16px] opacity-80">
            <Stars rating={business.rating} />
            <strong>{fmtRating(lang, business.rating)}</strong> · {business.reviews} {t.reviewsOnGoogle}
          </p>
        </div>
        <div className="overflow-hidden rounded-[18px] border border-black/10 bg-white text-[#202124] shadow-[0_24px_60px_-30px_rgb(0_0_0/0.35)]">
          {/* Stylised map: streets, a river, and the pin. */}
          <svg viewBox="0 0 560 190" className="block w-full" aria-hidden="true">
            <rect width="560" height="190" fill="#e8eef0" />
            <path d="M-10 140 C 120 110, 200 170, 330 130 S 520 90, 580 120" stroke="#aad3df" strokeWidth="18" fill="none" />
            {[40, 120, 210, 300, 390, 480].map((x) => <path key={x} d={`M${x} -10 L${x + 40} 200`} stroke="#fff" strokeWidth="6" />)}
            {[30, 80, 160].map((y) => <path key={y} d={`M-10 ${y} L570 ${y + 20}`} stroke="#fff" strokeWidth="5" />)}
            <rect x="150" y="40" width="70" height="38" rx="4" fill="#d7e6cf" />
            <rect x="360" y="20" width="90" height="50" rx="4" fill="#d7e6cf" />
            <g transform="translate(280 52)">
              <path d="M0 52s-22-20-22-36a22 22 0 0 1 44 0c0 16-22 36-22 36Z" fill="#ea4335" />
              <circle cx="0" cy="16" r="8" fill="#a50e0e" />
            </g>
          </svg>
          <div className="flex flex-col gap-3 p-5">
            <div className="flex items-start gap-3">
              <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-black/10 bg-white">
                <Logo variant="mark" size={40} />
              </span>
              <div className="min-w-0">
                <p className="text-[20px] font-medium leading-tight">{business.name}</p>
                <p className="flex flex-wrap items-center gap-1.5 text-[14px] text-[#5f6368]">
                  <span>{fmtRating(lang, business.rating)}</span>
                  <Stars rating={business.rating} size={13} />
                  <span>({business.reviews})</span>
                  <span>· {business.category}</span>
                </p>
                <p className="text-[14px] text-[#5f6368]">{/* 24 h businesses already say "Abierto 24 horas": don't prefix a second "Abierto". */}
                  {business.hours.toLowerCase().startsWith(t.open.toLowerCase()) ? (
                    <span className="font-medium text-[#188038]">{business.hours}</span>
                  ) : (
                    <>
                      <span className="font-medium text-[#188038]">{t.open}</span> · {business.hours}
                    </>
                  )}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-[#e8eaed] pt-3 text-[13px] font-medium text-[#1a73e8]">
              {[
                { label: t.call, href: contact.call, d: "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1Z" },
                { label: t.directions, href: `#${zonesId}`, d: "M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4ZM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5Z" },
                { label: t.website, href: "#top", d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-2.9a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8ZM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4ZM4.3 14a8 8 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4Zm.8 2h2.9c.3 1.3.8 2.5 1.4 3.6A8 8 0 0 1 5.1 16ZM8 8H5.1a8 8 0 0 1 4.3-3.6C8.8 5.5 8.3 6.7 8 8Zm4 12c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4Zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4Zm.3 5.6c.6-1.1 1.1-2.3 1.4-3.6h2.9a8 8 0 0 1-4.3 3.6Zm1.8-5.6a16.5 16.5 0 0 0 0-4h3.4a8 8 0 0 1 0 4Z" },
              ].map((b) => (
                <a key={b.label} href={b.href} className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg hover:bg-[#f1f3f4]">
                  <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d={b.d} /></svg>
                  {b.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Three sample reviews with the overall rating, marked as examples. */
export function Reviews({ lang, business, contact, background = "#fff" }: { lang: DemoLang; business: DemoBusiness; contact: DemoContact; background?: string }) {
  const t = ui[lang];
  const { brand } = business;
  return (
    <section aria-label={t.reviewsTitle} className="px-5 py-20 md:px-10" style={{ background, color: brand.ink }}>
      <div className="mx-auto flex max-w-[1120px] flex-col gap-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em]" style={{ color: accentText(brand) }}>{t.reviewsNote}</p>
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold leading-[1.1] tracking-[-0.02em]">{t.reviewsTitle}</h2>
          </div>
          <p className="flex items-center gap-2 text-[16px]">
            <Stars rating={business.rating} size={18} />
            <strong>{fmtRating(lang, business.rating)}</strong>
            <span className="opacity-70">· {business.reviews} {t.reviewsOnGoogle}</span>
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {business.reviewSamples.map((r) => (
            <li key={r.name} className="flex flex-col gap-3 rounded-2xl border border-black/10 p-6">
              <Stars rating={5} />
              <p className="text-[16px] leading-relaxed">“{r.text}”</p>
              <p className="mt-auto text-[14px] opacity-70"><strong>{r.name}</strong> · {r.when}</p>
            </li>
          ))}
        </ul>
        <a href={contact.whatsapp} target="_blank" rel="noopener" className="w-fit rounded-full px-5 py-3 text-[15px] font-semibold" style={{ background: brand.primary, color: brand.onPrimary }}>
          {t.reviewLink}
        </a>
      </div>
    </section>
  );
}

/** Floating WhatsApp button, bottom right, on every demo page. Designs with their own mobile bar leave room for it. */
export function WhatsAppFloat({ lang, contact }: { lang: DemoLang; contact: DemoContact }) {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener"
      aria-label={ui[lang].whatsapp}
      className="fixed bottom-5 right-5 z-50 grid size-14 max-md:[body:has([data-demo-actionbar])_&]:hidden place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(0_0_0/0.45)] transition-transform hover:scale-105"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
      </svg>
    </a>
  );
}

/** Thin bar on top of every demo: it's a StationByte demo with a fictional business, and the way back to the offer. */
export function DemoBar({ lang }: { lang: DemoLang }) {
  const t = ui[lang];
  return (
    <div data-demo-bar className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#0a0a0b] px-4 py-2 text-center text-[13px] text-[#f6f6f4]">
      <span>{t.demoNote}</span>
      <Link href={demoLanding[lang]} className="inline-flex min-h-6 items-center font-semibold text-[#7c8cff] underline-offset-2 hover:underline">
        {t.demoCta} →
      </Link>
    </div>
  );
}
