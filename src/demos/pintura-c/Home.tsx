import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import type { DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const display = bricolage.style.fontFamily;
const YEAR = new Date().getFullYear();

/** Colours come from the business's brand (set as CSS variables on the root), so each language shows its own palette. */
const TEAL = "var(--primary)";
const ON_TEAL = "var(--on-primary)";
const TEXT = "var(--ink)";
const BRICK = "var(--secondary)";
const MINT = "var(--paper)";
const MUTED = "color-mix(in srgb, var(--ink) 84%, #FFFFFF)";
const TINT = "color-mix(in srgb, var(--primary) 10%, #FFFFFF)";
const LINE = "color-mix(in srgb, var(--primary) 15%, #FFFFFF)";
const PALE = "color-mix(in srgb, #FFFFFF 80%, var(--primary))";
const ON_DARK = "color-mix(in srgb, #FFFFFF 92%, var(--primary))";

/** "Casa protegida": trust ledger and owner. Aubergine/plum with a warm accent. */
const css = `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-pintura-c .hdr-nav{display:none !important} }
/* Design links only: links inside the shared add-ons (Tailwind text-[…] colors) keep their own. */
.demo-pintura-c :where(a:not([class*="text-["] a)){color:${TEAL}}
.demo-pintura-c :where(a:not([class*="text-["] a)):hover{color:${BRICK}}
.demo-pintura-c .show-m{display:none}
.demo-pintura-c .wrap{width:100%;max-width:1200px;margin:0 auto;padding-left:32px;padding-right:32px}
.demo-pintura-c .mbar{display:none}
@media (max-width: 767px){ .demo-pintura-c .mbar{display:flex !important} }
.demo-pintura-c details>summary{list-style:none;cursor:pointer}
.demo-pintura-c details>summary::-webkit-details-marker{display:none}
@media (max-width:900px){
.demo-pintura-c .stack-t{grid-template-columns:1fr !important}
}
@media (max-width:720px){
.demo-pintura-c .wrap{padding-left:16px;padding-right:16px}
.demo-pintura-c .hide-m{display:none !important}
.demo-pintura-c .stack-m{grid-template-columns:1fr !important}
.demo-pintura-c .col-m{flex-direction:column !important;align-items:stretch !important}
.demo-pintura-c .pad-m{padding-top:56px !important;padding-bottom:56px !important}
.demo-pintura-c .full-m{width:100% !important;justify-content:center !important}
.demo-pintura-c .h-m{height:300px !important}
.demo-pintura-c .row-m{grid-template-columns:36px 1fr !important}
.demo-pintura-c .tag-m{grid-column:2 !important;justify-self:start !important}
.demo-pintura-c .mbar{display:flex !important}
.demo-pintura-c .head-m{gap:10px !important}
.demo-pintura-c .call-m span{display:none}
.demo-pintura-c .show-m{display:inline-flex !important}
}
/* Phones: a tighter ES/EN/PT switch (and a smaller logo for the longest names) so they never touch. */
@media (max-width: 480px){ .demo-pintura-c nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} .demo-pintura-c .hdr-logo[data-l="en"]{zoom:0.92} }
`;

const h2: CSSProperties = { fontFamily: display, fontWeight: 800, fontSize: "clamp(1.8rem, 3.4vw, 2.7rem)", lineHeight: 1.08, letterSpacing: "-.02em", color: TEAL, margin: 0 };
const btn: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 24px", borderRadius: 14, fontWeight: 700, fontSize: 17, textDecoration: "none", color: "#FFFFFF" };

const Svg = ({ size = 20, stroke = "currentColor", sw = 2, children }: { size?: number; stroke?: string; sw?: number; children: ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
);
const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <Svg size={size}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></Svg>
);
const ChatIcon = ({ size = 21 }: { size?: number }) => (
  <Svg size={size}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></Svg>
);

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const wa = contact.whatsapp;
  const tel = contact.call;
  const vars = { "--primary": brand.primary, "--on-primary": brand.onPrimary, "--secondary": brand.secondary, "--ink": brand.ink, "--paper": brand.paper } as CSSProperties;

  return (
    <div className={`demo-pintura-c ${figtree.className}`} style={{ ...vars, color: TEXT, background: "#FFFFFF", width: "100%", fontSize: 16, lineHeight: 1.6 }}>
      <style>{css}</style>

      {/* Header */}
      <header style={{ borderBottom: `1px solid ${LINE}` }}>
        <div className="wrap head-m" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minHeight: 76 }}>
          <a href={`#${t.ids.top}`} className="hdr-logo" data-l={lang} style={{ display: "flex", alignItems: "center", textDecoration: "none", minWidth: 0 }}>
            <span className="hide-m" style={{ display: "inline-flex" }}><Logo variant="full" size={42} /></span>
            <span className="show-m"><Logo variant="full" size={32} /></span>
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 26, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => <a key={n.href} href={n.href} style={{ textDecoration: "none" }}>{n.label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} target="_blank" rel="noopener" aria-label={`${t.headerCall} ${b.phoneDisplay}`} className="call-m" style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 16px", borderRadius: 12, background: BRICK, color: "#FFFFFF", fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
              <PhoneIcon size={18} />
              <span>{t.headerCall}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero: rating + owner */}
      <section id={t.ids.top} className="pad-m" style={{ background: MINT, padding: "64px 0 80px" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "7fr 5fr", gap: 48, alignItems: "center" }}>
          <div>
            <div className="col-m" style={{ display: "inline-flex", alignItems: "center", gap: 14, background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 16, padding: "12px 18px", marginBottom: 24 }}>
              <span style={{ fontFamily: display, fontWeight: 800, fontSize: 34, lineHeight: 1, color: TEAL }}>{t.hero.score}</span>
              <span style={{ lineHeight: 1.35 }}>
                <span style={{ color: "#9A6A12", letterSpacing: 1 }} aria-hidden="true">★★★★★</span>
                <br />
                <strong style={{ fontSize: 15 }}>{t.hero.ratingLine}</strong>
              </span>
            </div>
            <h1 style={{ fontFamily: display, fontWeight: 800, fontSize: "clamp(2.2rem, 4.8vw, 4rem)", lineHeight: 1.03, letterSpacing: "-.03em", color: TEAL, margin: "0 0 20px" }}>{t.hero.title}</h1>
            <p style={{ margin: "0 0 30px", fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)", color: MUTED, maxWidth: "33em" }}>{t.hero.body}</p>
            <div className="col-m" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a className="full-m" href={tel} target="_blank" rel="noopener" style={{ ...btn, background: BRICK }}>
                <PhoneIcon />
                {t.hero.call}
              </a>
              <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ ...btn, background: TEAL, color: ON_TEAL }}>
                <ChatIcon />
                {t.hero.whatsapp}
              </a>
            </div>
            <p style={{ margin: "18px 0 0", fontSize: 14, color: MUTED }}>{t.hero.note}</p>
          </div>
          <figure style={{ margin: 0, background: "#FFFFFF", borderRadius: 22, padding: 12, border: `1px solid ${LINE}` }}>
            <div className="h-m" style={{ position: "relative", width: "100%", height: 440, borderRadius: 14, overflow: "hidden" }}>
              <Image src="/images/demos/pin-c-ladder.webp" alt={t.hero.imageAlt} fill preload sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
            </div>
            <figcaption style={{ padding: "16px 8px 8px" }}>
              <p style={{ margin: "0 0 4px", fontFamily: display, fontWeight: 700, fontSize: 19, color: TEAL }}>{t.hero.quote}</p>
              <p style={{ margin: 0, fontSize: 14, color: MUTED }}>{t.hero.owner}</p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Written commitments */}
      <section id={t.ids.promise} className="pad-m" style={{ padding: "88px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "4fr 8fr", gap: 56, alignItems: "start" }}>
          <div>
            <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: BRICK }}>{t.promise.eyebrow}</p>
            <h2 style={{ ...h2, marginBottom: 14 }}>{t.promise.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.promise.body}</p>
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: `2px solid ${TEAL}` }}>
            {t.promise.items.map((it) => (
              <li key={it.title} className="row-m" style={{ display: "grid", gridTemplateColumns: "44px 1fr auto", gap: 16, alignItems: "center", padding: "20px 0", borderBottom: `1px solid ${LINE}` }}>
                <span style={{ display: "inline-flex", width: 36, height: 36, borderRadius: "50%", background: TINT, alignItems: "center", justifyContent: "center" }}>
                  <Svg size={18} stroke={TEAL} sw={2.6}><path d="M20 6L9 17l-5-5" /></Svg>
                </span>
                <div>
                  <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: TEAL }}>{it.title}</h3>
                  <p style={{ margin: "2px 0 0", color: MUTED, fontSize: 15 }}>{it.body}</p>
                </div>
                <span className="tag-m" style={{ fontSize: 13, fontWeight: 700, color: it.strong ? "#FFFFFF" : TEAL, background: it.strong ? BRICK : TINT, padding: "6px 12px", borderRadius: 999, whiteSpace: "nowrap" }}>{it.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* A home painted in 4 days */}
      <section className="pad-m" style={{ background: TEAL, color: ON_DARK, padding: "88px 0" }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 20, flexWrap: "wrap", marginBottom: 36 }}>
            <h2 style={{ ...h2, color: "#FFFFFF", maxWidth: "16em" }}>{t.week.title}</h2>
            <p style={{ margin: 0, color: PALE, maxWidth: "26em", fontSize: 15 }}>{t.week.body}</p>
          </div>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14 }}>
            {t.week.days.map((d) => (
              <li key={d.day} style={{ background: "#FFFFFF", color: TEXT, borderRadius: 16, overflow: "hidden" }}>
                <div style={{ background: BRICK, color: "#FFFFFF", padding: "10px 18px", fontWeight: 700, fontSize: 14, letterSpacing: ".04em" }}>{d.day}</div>
                <div style={{ padding: 18 }}>
                  <h3 style={{ margin: "0 0 6px", fontFamily: display, fontSize: 20, fontWeight: 700, color: TEAL }}>{d.title}</h3>
                  <p style={{ margin: 0, fontSize: 15, color: MUTED }}>{d.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prices */}
      <section id={t.ids.prices} className="pad-m" style={{ padding: "88px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 56, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 14 }}>{t.prices.title}</h2>
            <p style={{ margin: "0 0 24px", color: MUTED }}>{t.prices.body}</p>
            <div className="hide-m" style={{ position: "relative", width: "100%", height: 300, borderRadius: 18, overflow: "hidden" }}>
              <Image src="/images/demos/pin-c-roller.webp" alt={t.prices.imageAlt} fill sizes="(max-width: 900px) 100vw, 40vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 16 }}>
            <caption style={{ textAlign: "left", fontWeight: 700, fontSize: 14, color: MUTED, paddingBottom: 10 }}>{t.prices.caption}</caption>
            <thead>
              <tr style={{ borderBottom: `2px solid ${TEAL}`, textAlign: "left" }}>
                <th scope="col" style={{ padding: "10px 8px 10px 0", fontSize: 14 }}>{t.prices.colService}</th>
                <th scope="col" style={{ padding: "10px 0", fontSize: 14, textAlign: "right" }}>{t.prices.colFrom}</th>
              </tr>
            </thead>
            <tbody>
              {t.prices.rows.map((r) => (
                <tr key={r.name} style={{ borderBottom: `1px solid ${LINE}` }}>
                  <td style={{ padding: "16px 8px 16px 0" }}>
                    <strong style={{ color: TEAL }}>{r.name}</strong>
                    <br />
                    <span style={{ fontSize: 14, color: MUTED }}>{r.detail}</span>
                  </td>
                  {r.plain ? (
                    <td style={{ padding: "16px 0", textAlign: "right", fontWeight: 700 }}>{r.price}</td>
                  ) : (
                    <td style={{ padding: "16px 0", textAlign: "right", fontFamily: display, fontWeight: 800, fontSize: 22, whiteSpace: "nowrap" }}>{r.price}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Service pages */}
      <section id={t.ids.services} className="pad-m" style={{ background: MINT, padding: "88px 0" }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 8 }}>{u.servicesTitle}</h2>
          <p style={{ margin: "0 0 32px", color: MUTED }}>{t.servicesNote}</p>
          <ul className="stack-m" style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link href={href(s.slug)} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", height: "100%", background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 18, overflow: "hidden", textDecoration: "none", color: TEXT }}>
                  <div style={{ position: "relative", height: 240 }}>
                    {/* Same photo as the hero: not lazy, or Next mistakes the (eager) hero for a lazy LCP image. */}
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill loading={s.image === "pin-c-ladder" ? "eager" : undefined} sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 6 }}>
                    <h3 style={{ margin: 0, fontFamily: display, fontWeight: 800, fontSize: 23, color: TEAL }}>{s.title}</h3>
                    <p style={{ margin: 0, color: MUTED, fontSize: 15 }}>{s.summary}</p>
                    <p style={{ margin: "8px 0 0", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontWeight: 700 }}>
                      <span style={{ color: BRICK }}>{u.seeService} →</span>
                      {s.priceFrom && <span style={{ fontFamily: display, color: TEAL }}>{s.priceFrom}</span>}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews (shared add-on) */}
      <div id={t.ids.reviews}>
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Work */}
      <section id={t.ids.work} className="pad-m" style={{ padding: "88px 0", background: MINT }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 8 }}>{t.work.title}</h2>
          <p style={{ margin: "0 0 32px", color: MUTED }}>{t.work.body}</p>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            {[t.work.before, t.work.after].map((p) => (
              <figure key={p.image} style={{ margin: 0, border: `1px solid ${LINE}`, borderRadius: 18, overflow: "hidden", background: "#FFFFFF" }}>
                <div className="h-m" style={{ position: "relative", width: "100%", height: 340 }}>
                  <Image src={`/images/demos/${p.image}.webp`} alt={p.alt} fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ padding: "14px 18px", display: "flex", justifyContent: "space-between", gap: 12, fontSize: 15 }}>
                  <strong style={{ color: TEAL }}>{p.caption}</strong>
                  <span style={{ color: MUTED }}>{p.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            {t.work.gallery.map((p) => (
              <figure key={p.image} style={{ margin: 0 }}>
                <div style={{ position: "relative", height: 210, borderRadius: 14, overflow: "hidden" }}>
                  <Image src={`/images/demos/${p.image}.webp`} alt={p.alt} fill sizes="(max-width: 720px) 100vw, 25vw" style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ fontSize: 14, color: MUTED, paddingTop: 8 }}>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section id={t.ids.areas} className="pad-m" style={{ padding: "88px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 14 }}>{t.zones.title}</h2>
            <p style={{ margin: "0 0 20px", color: MUTED }}>{t.zones.body}</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px 16px", fontWeight: 600 }}>
              {t.zones.list.map((z) => <li key={z}>{z}</li>)}
            </ul>
          </div>
          <div style={{ background: MINT, borderRadius: 22, border: `1px solid ${LINE}`, padding: 20 }}>
            <svg viewBox="0 0 400 300" width="100%" role="img" aria-label={t.zones.mapLabel} style={{ display: "block" }}>
              <circle cx="200" cy="150" r="130" style={{ fill: "#FFFFFF", stroke: brand.primary, strokeOpacity: 0.3 }} strokeDasharray="4 6" />
              <circle cx="200" cy="150" r="72" style={{ fill: TINT, stroke: brand.primary, strokeOpacity: 0.3 }} />
              <circle cx="200" cy="150" r="10" style={{ fill: brand.secondary }} />
              <text x="200" y="182" textAnchor="middle" fontFamily="inherit" fontSize="16" fontWeight="700" style={{ fill: brand.primary }}>{t.zones.center}</text>
              {t.zones.towns.map(([name, cx, cy, tx, ty, anchor]) => (
                <g key={name}>
                  <circle cx={cx} cy={cy} r="5" style={{ fill: brand.primary }} />
                  <text x={tx} y={ty} textAnchor={anchor} fontFamily="inherit" fontSize="13" style={{ fill: brand.ink }}>{name}</text>
                </g>
              ))}
              <text x="330" y="270" textAnchor="middle" fontFamily="inherit" fontSize="12" style={{ fill: brand.ink }}>{t.zones.radius}</text>
            </svg>
          </div>
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.ids.areas} />

      {/* FAQ */}
      <section className="pad-m" style={{ padding: "88px 0" }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <h2 style={{ ...h2, marginBottom: 28 }}>{t.faq.title}</h2>
          <div style={{ display: "grid", gap: 10 }}>
            {t.faq.items.map((f, i) => (
              <details key={f.q} open={i === 0} style={{ background: MINT, borderRadius: 14, padding: "18px 20px" }}>
                <summary style={{ fontWeight: 700, fontSize: 18, color: TEAL }}>{f.q}</summary>
                <p style={{ margin: "10px 0 0", color: MUTED }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id={t.ids.contact} className="pad-m" style={{ background: TEAL, color: ON_DARK, padding: "88px 0" }}>
        <div className="wrap stack-t" style={{ display: "grid", gridTemplateColumns: "5fr 7fr", gap: 48, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, color: "#FFFFFF", marginBottom: 14 }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 26px", color: PALE }}>{t.contact.body}</p>
            <div style={{ display: "grid", gap: 12 }}>
              <a href={tel} target="_blank" rel="noopener" style={{ ...btn, display: "flex", gap: 12, padding: "0 20px", fontSize: 16, background: BRICK }}>
                <PhoneIcon />
                {t.contact.call}
              </a>
              <a href={wa} target="_blank" rel="noopener" style={{ ...btn, display: "flex", gap: 12, padding: "0 20px", fontSize: 16, background: "#FFFFFF", color: TEAL }}>
                <ChatIcon />
                {t.contact.whatsapp}
              </a>
            </div>
            <p style={{ margin: "22px 0 0", color: PALE, fontSize: 15 }}>{t.contact.hours}</p>
          </div>
          <QuoteForm t={t.contact.form} whatsapp={wa} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "color-mix(in srgb, var(--primary) 72%, #000000)", color: PALE, padding: "40px 0 32px", fontSize: 14 }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
            <div>
              <Logo variant="full" size={40} tone="dark" />
              <p style={{ margin: "14px 0 0" }}>{t.footer.tagline}</p>
            </div>
            <nav aria-label={t.footer.legalLabel} style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
              {u.legal.map((l) => <a key={l} href="#top" style={{ color: PALE, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{l}</a>)}
            </nav>
          </div>
          <p style={{ margin: "24px 0 0", paddingTop: 18, borderTop: "1px solid color-mix(in srgb, #FFFFFF 14%, var(--primary))", fontSize: 13 }}>© {YEAR} {b.name} · {u.rights}</p>
        </div>
      </footer>

      {/* Mobile sticky bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 30, gap: 8, padding: "10px 12px", background: "#FFFFFF", borderTop: `1px solid ${LINE}`, boxShadow: "0 -6px 18px color-mix(in srgb, var(--primary) 12%, transparent)" }}>
        <a href={tel} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 50, borderRadius: 14, background: BRICK, color: "#FFFFFF", fontWeight: 700, textDecoration: "none" }}>
          <PhoneIcon size={18} />
          {t.mobileBar.call}
        </a>
        <a href={wa} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 50, borderRadius: 14, background: TEAL, color: ON_TEAL, fontWeight: 700, textDecoration: "none" }}>
          <ChatIcon size={18} />
          {t.mobileBar.whatsapp}
        </a>
      </div>
    </div>
  );
}
