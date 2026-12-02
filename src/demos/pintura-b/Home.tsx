import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Manrope } from "next/font/google";
import { fraunces } from "./fonts";
import type { DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const manrope = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const serif = fraunces.style.fontFamily;
const sans = manrope.style.fontFamily;
const YEAR = new Date().getFullYear();

/** Colours come from the business's brand (set as CSS variables on the root), so each language shows its own palette. */
const INK = "var(--ink)";
const STONE = "var(--paper)";
const TERRA = "var(--primary)";
const ON_TERRA = "var(--on-primary)";
const BLUSH = "var(--secondary)";
const LIGHT = "color-mix(in srgb, var(--paper) 55%, #FFFFFF)";
const CARD = "color-mix(in srgb, var(--paper) 30%, #FFFFFF)";
const LINE = "color-mix(in srgb, var(--ink) 20%, var(--paper))";
const MUTED = "color-mix(in srgb, var(--ink) 86%, var(--paper))";
const SOFT = "color-mix(in srgb, var(--ink) 76%, var(--paper))";
const ON_DARK = "color-mix(in srgb, var(--paper) 80%, var(--ink))";

/** "Acabado de revista": premium editorial portfolio. Fraunces + Manrope on a warm stone, dusty rose and mauve accent. */
const css = `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-pintura-b .hdr-nav{display:none !important} }
/* Design links only: links inside the shared add-ons (Tailwind text-[…] colors) keep their own. */
.demo-pintura-b :where(a:not([class*="text-["] a)){color:${INK}}
.demo-pintura-b :where(a:not([class*="text-["] a)):hover{color:${TERRA}}
.demo-pintura-b .show-m{display:none}
.demo-pintura-b .wrap{width:100%;max-width:1280px;margin:0 auto;padding-left:40px;padding-right:40px}
.demo-pintura-b .mbar{display:none}
@media (max-width: 767px){ .demo-pintura-b .mbar{display:flex !important} }
.demo-pintura-b details>summary{list-style:none;cursor:pointer}
.demo-pintura-b details>summary::-webkit-details-marker{display:none}
@media (max-width:900px){
.demo-pintura-b .stack-t{grid-template-columns:1fr !important}
.demo-pintura-b .span-t{grid-column:auto !important;grid-row:auto !important}
.demo-pintura-b .rows-t{grid-template-rows:auto !important}
}
@media (max-width:720px){
.demo-pintura-b .wrap{padding-left:16px;padding-right:16px}
.demo-pintura-b .hide-m{display:none !important}
.demo-pintura-b .stack-m{grid-template-columns:1fr !important}
.demo-pintura-b .col-m{flex-direction:column !important;align-items:stretch !important}
.demo-pintura-b .pad-m{padding-top:56px !important;padding-bottom:56px !important}
.demo-pintura-b .full-m{width:100% !important;justify-content:center !important}
.demo-pintura-b .h-m{height:320px !important}
.demo-pintura-b .hs-m{height:240px !important}
.demo-pintura-b .mbar{display:flex !important}
.demo-pintura-b .head-m{gap:6px !important}
.demo-pintura-b .tools-m{gap:6px !important}
.demo-pintura-b .phone-m span{display:none}
.demo-pintura-b .phone-m{width:44px;padding:0 !important;justify-content:center}
.demo-pintura-b .show-m{display:inline-flex !important}
}
/* Phones: a tighter ES/EN/PT switch (and a smaller logo for the longest names) so they never touch. */
@media (max-width: 480px){ .demo-pintura-b nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} .demo-pintura-b .hdr-logo[data-l="en"]{zoom:0.93} }
`;

const h2: CSSProperties = { fontFamily: serif, fontWeight: 400, fontSize: "clamp(2rem, 3.8vw, 3.2rem)", lineHeight: 1.06, letterSpacing: "-.02em", margin: 0 };
const eyebrow: CSSProperties = { fontSize: 13, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase" };
const pill: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 26px", borderRadius: 999, fontWeight: 700, textDecoration: "none" };

const Svg = ({ size = 20, children }: { size?: number; children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const PhoneIcon = ({ size = 19 }: { size?: number }) => (
  <Svg size={size}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></Svg>
);
const ChatIcon = ({ size = 20 }: { size?: number }) => (
  <Svg size={size}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></Svg>
);
const num = (i: number) => String(i + 1).padStart(2, "0");

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const wa = contact.whatsapp;
  const tel = contact.call;
  const vars = { "--primary": brand.primary, "--on-primary": brand.onPrimary, "--secondary": brand.secondary, "--ink": brand.ink, "--paper": brand.paper } as CSSProperties;
  const [p0, p1, p2, p3] = t.portfolio.photos;

  return (
    <div className={`demo-pintura-b ${manrope.className}`} style={{ ...vars, color: INK, background: STONE, width: "100%", fontSize: 16, lineHeight: 1.6 }}>
      <style>{css}</style>

      {/* Header */}
      <header>
        <div className="wrap head-m" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minHeight: 80 }}>
          <a href={`#${t.ids.top}`} className="hdr-logo" data-l={lang} style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
            <span className="hide-m" style={{ display: "inline-flex" }}><Logo variant="full" size={44} /></span>
            <span className="show-m"><Logo variant="full" size={30} /></span>
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 32, fontSize: 15, fontWeight: 500 }}>
            {t.nav.map((n) => <a key={n.href} href={n.href} style={{ textDecoration: "none" }}>{n.label}</a>)}
          </nav>
          <div className="tools-m" style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} target="_blank" rel="noopener" aria-label={`${u.call} ${b.phoneDisplay}`} className="phone-m" style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 18px", borderRadius: 999, border: `1.5px solid ${INK}`, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>
              <PhoneIcon size={17} />
              <span>{t.headerCall}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Editorial hero */}
      <section id={t.ids.top} className="pad-m" style={{ padding: "40px 0 88px" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 56, alignItems: "end" }}>
          <div style={{ paddingBottom: 8 }}>
            <p style={{ ...eyebrow, margin: "0 0 20px", color: TERRA }}>{t.hero.eyebrow}</p>
            <h1 style={{ fontFamily: serif, fontWeight: 400, fontSize: "clamp(2.5rem, 5.2vw, 4.6rem)", lineHeight: 1.02, letterSpacing: "-.025em", margin: "0 0 24px" }}>
              {t.hero.titleBefore}
              <em style={{ fontStyle: "italic" }}>{t.hero.titleEm}</em>
              {t.hero.titleAfter}
            </h1>
            <p style={{ margin: "0 0 32px", fontSize: "clamp(1.05rem, 1.5vw, 1.18rem)", color: MUTED, maxWidth: "30em" }}>{t.hero.body}</p>
            <div className="col-m" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
              <a className="full-m" href={tel} target="_blank" rel="noopener" style={{ ...pill, background: INK, color: "#FFFFFF" }}>
                <PhoneIcon />
                {t.hero.call}
              </a>
              <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ ...pill, background: TERRA, color: ON_TERRA }}>
                <ChatIcon />
                {t.hero.whatsapp}
              </a>
            </div>
            <a href={`#${t.ids.reviews}`} style={{ display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none", padding: "10px 0" }}>
              <span style={{ fontFamily: serif, fontSize: 34, lineHeight: 1 }}>{t.hero.ratingValue}</span>
              <span style={{ fontSize: 14, lineHeight: 1.35 }}>
                <span style={{ color: "#9A6A12", letterSpacing: 1 }} aria-hidden="true">★★★★★</span>
                <br />
                <span style={{ fontWeight: 600 }}>{t.hero.ratingLine}</span>
              </span>
            </a>
          </div>
          <figure style={{ margin: 0 }}>
            <div className="h-m" style={{ position: "relative", width: "100%", height: 640 }}>
              <Image src="/images/demos/pin-b-hero-living.webp" alt={t.hero.imageAlt} fill preload sizes="(max-width: 900px) 100vw, 58vw" style={{ objectFit: "cover" }} />
            </div>
            <figcaption style={{ display: "flex", justifyContent: "space-between", gap: 12, fontSize: 13, color: SOFT, paddingTop: 10, borderBottom: `1px solid ${LINE}`, paddingBottom: 10 }}>
              <span>{t.hero.captionLeft}</span>
              <span>{t.hero.captionRight}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Service index */}
      <section aria-label={t.nav[2].label} style={{ borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}`, background: LIGHT }}>
        <div className="wrap">
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
            {t.index.map((x, i) => (
              <li key={x} style={{ padding: "22px 16px 22px 0" }}>
                <span style={{ fontFamily: serif, color: TERRA, fontSize: 15 }}>{num(i)}</span>
                <p style={{ margin: "4px 0 0", fontWeight: 700 }}>{x}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before and after */}
      <section id={t.ids.work} className="pad-m" style={{ padding: "104px 0 88px" }}>
        <div className="wrap">
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "end", marginBottom: 36 }}>
            <h2 style={h2}>{t.beforeAfter.title}</h2>
            <p style={{ margin: 0, color: MUTED, maxWidth: "32em" }}>{t.beforeAfter.body}</p>
          </div>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {[
              { ...t.beforeAfter.before, image: "pin-b-plaster" },
              { ...t.beforeAfter.after, image: "pin-b-scaffold" },
            ].map((p) => (
              <figure key={p.image} className="h-m" style={{ margin: 0, position: "relative", height: 520 }}>
                <Image src={`/images/demos/${p.image}.webp`} alt={p.alt} fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                <figcaption style={{ position: "absolute", left: 0, bottom: 0, background: STONE, padding: "10px 16px", fontSize: 14 }}>
                  <strong>{p.label}</strong> · {p.text}
                </figcaption>
              </figure>
            ))}
          </div>
          <p style={{ margin: "14px 0 0", fontSize: 14, color: SOFT }}>{t.beforeAfter.note}</p>
        </div>
      </section>

      {/* Colour advice */}
      <section id={t.ids.color} className="pad-m" style={{ background: INK, color: STONE, padding: "104px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "4fr 6fr", gap: 64, alignItems: "center" }}>
          <div>
            <p style={{ ...eyebrow, margin: "0 0 16px", color: BLUSH }}>{t.color.eyebrow}</p>
            <h2 style={{ ...h2, marginBottom: 20 }}>{t.color.title}</h2>
            <p style={{ margin: "0 0 28px", color: ON_DARK }}>{t.color.body}</p>
            <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ ...pill, minHeight: 52, padding: "0 24px", background: STONE, color: INK }}>{t.color.cta}</a>
          </div>
          <div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
              {t.color.chips.map((c) => (
                <li key={c.name} style={{ background: CARD, borderRadius: 4, padding: "8px 8px 12px" }}>
                  <div aria-hidden="true" style={{ height: 120, background: c.hex }} />
                  <p style={{ margin: "10px 4px 0", color: INK, fontWeight: 700, fontSize: 14 }}>{c.name}</p>
                  <p style={{ margin: "0 4px", color: SOFT, fontSize: 13 }}>{c.use}</p>
                </li>
              ))}
            </ul>
            <p style={{ margin: "14px 0 0", fontSize: 13, color: ON_DARK }}>{t.color.note}</p>
          </div>
        </div>
      </section>

      {/* Detailed services, prices, and the two service pages */}
      <section id={t.ids.services} className="pad-m" style={{ padding: "104px 0" }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 48, maxWidth: "16em" }}>{t.services.title}</h2>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 64 }}>
            {t.services.list.map((s, i) => (
              <div key={s.title} style={{ display: "grid", gridTemplateColumns: "48px minmax(0, 1fr) auto", gap: 16, padding: "24px 0", borderTop: `1px solid ${LINE}`, borderBottom: i >= t.services.list.length - 2 ? `1px solid ${LINE}` : undefined }}>
                <span style={{ fontFamily: serif, color: TERRA, fontSize: 18 }}>{num(i)}</span>
                <div>
                  <h3 style={{ margin: "0 0 4px", fontSize: 19, fontWeight: 700 }}>{s.title}</h3>
                  <p style={{ margin: 0, color: MUTED, fontSize: 15 }}>{s.body}</p>
                </div>
                <p style={{ margin: 0, fontFamily: serif, fontSize: 18, whiteSpace: "nowrap", textAlign: "right" }}>
                  {s.price}
                  {s.unit && <><br /><span style={{ fontFamily: sans, fontSize: 12, color: SOFT }}>{s.unit}</span></>}
                </p>
              </div>
            ))}
          </div>
          <p style={{ margin: "20px 0 0", fontSize: 14, color: SOFT }}>{t.services.note}</p>

          <h3 style={{ fontFamily: serif, fontWeight: 400, fontSize: "clamp(1.5rem, 2.4vw, 2rem)", letterSpacing: "-.01em", margin: "72px 0 24px" }}>{t.services.pagesTitle}</h3>
          <ul className="stack-m" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link href={href(s.slug)} style={{ display: "flex", flexDirection: "column", height: "100%", background: CARD, border: `1px solid ${LINE}`, textDecoration: "none" }}>
                  <div className="hs-m" style={{ position: "relative", height: 300 }}>
                    {/* Same photo as the hero: not lazy, or Next mistakes the (eager) hero for a lazy LCP image. */}
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill loading={s.image === "pin-b-hero-living" ? "eager" : undefined} sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: "24px clamp(20px, 3vw, 32px) 28px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                    <span style={{ fontFamily: serif, fontSize: 26, lineHeight: 1.15, letterSpacing: "-.01em" }}>{s.title}</span>
                    <span style={{ color: MUTED, fontSize: 15 }}>{s.summary}</span>
                    <span style={{ marginTop: "auto", paddingTop: 10, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontWeight: 700 }}>
                      <span style={{ color: TERRA }}>{u.seeService} →</span>
                      {s.priceFrom && <span style={{ fontFamily: serif, fontWeight: 400 }}>{s.priceFrom}</span>}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Portfolio */}
      <section className="pad-m" style={{ background: LIGHT, padding: "104px 0", borderTop: `1px solid ${LINE}` }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 36 }}>
            <h2 style={h2}>{t.portfolio.title}</h2>
            <p style={{ margin: 0, color: SOFT, fontSize: 14 }}>{t.portfolio.note}</p>
          </div>
          <div className="stack-t rows-t" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "300px 300px", gap: 12 }}>
            <figure className="span-t" style={{ margin: 0, gridColumn: 1, gridRow: "1 / span 2", position: "relative", minHeight: 300 }}>
              <Image src={`/images/demos/${p0.image}.webp`} alt={p0.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </figure>
            {[p1, p2].map((p) => (
              <figure key={p.image} className="hs-m" style={{ margin: 0, position: "relative", height: 300 }}>
                <Image src={`/images/demos/${p.image}.webp`} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 25vw" style={{ objectFit: "cover" }} />
              </figure>
            ))}
            <figure className="span-t hs-m" style={{ margin: 0, gridColumn: "2 / span 2", position: "relative", height: 300 }}>
              <Image src={`/images/demos/${p3.image}.webp`} alt={p3.alt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </figure>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, marginTop: 14, fontSize: 14, color: MUTED }}>
            {t.portfolio.captions.map((c) => (
              <p key={c.place} style={{ margin: 0 }}><strong style={{ color: INK }}>{c.place}</strong> · {c.detail}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id={t.ids.process} className="pad-m" style={{ padding: "104px 0" }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 48 }}>{t.process.title}</h2>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 32 }}>
            {t.process.steps.map((s, i) => (
              <li key={s.title} style={{ borderTop: `2px solid ${INK}`, paddingTop: 18 }}>
                <p aria-hidden="true" style={{ margin: "0 0 8px", fontFamily: serif, fontSize: 40, lineHeight: 1, color: TERRA }}>{i + 1}</p>
                <h3 style={{ margin: "0 0 6px", fontSize: 18, fontWeight: 700 }}>{s.title}</h3>
                <p style={{ margin: 0, color: MUTED, fontSize: 15 }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Care and guarantees, with photo */}
      <section className="pad-m" style={{ padding: "0 0 104px" }}>
        <div className="wrap">
          <div className="stack-t" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, background: LIGHT, border: `1px solid ${LINE}` }}>
            <div className="h-m" style={{ position: "relative", width: "100%", minHeight: 480 }}>
              <Image src="/images/demos/pin-b-couple.webp" alt={t.care.imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover" }} />
            </div>
            <div style={{ padding: "56px clamp(20px, 4vw, 56px)" }}>
              <h2 style={{ ...h2, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", lineHeight: 1.08, marginBottom: 28 }}>{t.care.title}</h2>
              <dl style={{ margin: 0, display: "grid", gap: 20 }}>
                {t.care.items.map((c) => (
                  <div key={c.title}>
                    <dt style={{ fontWeight: 700, fontSize: 17 }}>{c.title}</dt>
                    <dd style={{ margin: "2px 0 0", color: MUTED }}>{c.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews (shared add-on) */}
      <div id={t.ids.reviews}>
        <Reviews lang={lang} business={b} contact={contact} background={CARD} />
      </div>

      {/* Areas */}
      <section id={t.ids.areas} className="pad-m" style={{ padding: "96px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "4fr 8fr", gap: 56 }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 14 }}>{t.zones.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.zones.body}</p>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0 24px", fontSize: 17 }}>
            {t.zones.list.map((z) => <li key={z} style={{ padding: "12px 0", borderTop: `1px solid ${LINE}` }}>{z}</li>)}
          </ul>
        </div>
      </section>

      <div style={{ borderTop: `1px solid ${LINE}` }}>
        <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.ids.areas} />
      </div>

      {/* FAQ */}
      <section className="pad-m" style={{ background: LIGHT, padding: "96px 0", borderTop: `1px solid ${LINE}` }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "4fr 8fr", gap: 56 }}>
          <h2 style={h2}>{t.faq.title}</h2>
          <div>
            {t.faq.items.map((f, i) => (
              <details key={f.q} open={i === 0} style={{ borderTop: `1px solid ${LINE}`, borderBottom: i === t.faq.items.length - 1 ? `1px solid ${LINE}` : undefined, padding: "20px 0" }}>
                <summary style={{ fontWeight: 700, fontSize: 18 }}>{f.q}</summary>
                <p style={{ margin: "10px 0 0", color: MUTED }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id={t.ids.contact} className="pad-m" style={{ padding: "104px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 64, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, fontSize: "clamp(2.2rem, 4.2vw, 3.6rem)", lineHeight: 1.04, marginBottom: 18 }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 28px", color: MUTED }}>{t.contact.body}</p>
            <div style={{ display: "grid", gap: 10 }}>
              {[
                { href: tel, big: b.phoneDisplay, small: t.contact.callLabel },
                { href: wa, big: t.contact.whatsappLabel, small: t.contact.whatsappAction },
              ].map((l) => (
                <a key={l.small} href={l.href} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 60, padding: "0 4px", borderBottom: `1px solid ${LINE}`, textDecoration: "none", fontFamily: serif, fontSize: 24 }}>
                  <span>{l.big}</span>
                  <span style={{ fontFamily: sans, fontSize: 14, fontWeight: 700 }}>{l.small}</span>
                </a>
              ))}
            </div>
            <p style={{ margin: "20px 0 0", fontSize: 14, color: SOFT }}>{t.contact.hours}</p>
          </div>
          <QuoteForm t={t.contact.form} whatsapp={wa} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: INK, color: ON_DARK, padding: "48px 0 36px", fontSize: 14 }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
            <div>
              <Logo variant="full" size={40} tone="dark" />
              <p style={{ margin: "14px 0 0" }}>{t.footer.tagline}</p>
            </div>
            <nav aria-label={t.footer.legalLabel} style={{ display: "flex", flexWrap: "wrap", gap: "8px 22px" }}>
              {u.legal.map((l) => <a key={l} href="#top" style={{ color: ON_DARK, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{l}</a>)}
            </nav>
          </div>
          <p style={{ margin: "28px 0 0", paddingTop: 18, borderTop: "1px solid color-mix(in srgb, #FFFFFF 14%, var(--ink))", fontSize: 13 }}>© {YEAR} {b.name} · {u.rights}</p>
        </div>
      </footer>

      {/* Mobile sticky bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 30, gap: 8, padding: "10px 12px", background: STONE, borderTop: `1px solid ${LINE}` }}>
        <a href={tel} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 50, borderRadius: 999, background: INK, color: "#FFFFFF", fontWeight: 700, textDecoration: "none" }}>
          <PhoneIcon size={18} />
          {t.mobileBar.call}
        </a>
        <a href={wa} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 50, borderRadius: 999, background: TERRA, color: ON_TERRA, fontWeight: 700, textDecoration: "none" }}>
          <ChatIcon size={18} />
          {t.mobileBar.whatsapp}
        </a>
      </div>
    </div>
  );
}
