import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo, Public_Sans } from "next/font/google";
import type { DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const archivo = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
const publicSans = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });
const display = archivo.style.fontFamily;
const YEAR = new Date().getFullYear();

/** Colours come from the business's brand (set as CSS variables on the root), so each language shows its own palette. */
const INK = "var(--ink)";
const PAPER = "var(--paper)";
const PRIMARY = "var(--primary)";
const ON_PRIMARY = "var(--on-primary)";
const YELLOW = "var(--secondary)";
const LINE = "color-mix(in srgb, var(--ink) 13%, var(--paper))";
const MUTED = "color-mix(in srgb, var(--ink) 84%, var(--paper))";
const ON_DARK = "color-mix(in srgb, #FFFFFF 78%, var(--ink))";
const DARK_CARD = "color-mix(in srgb, #FFFFFF 9%, var(--ink))";
const DEEP = "color-mix(in srgb, var(--ink) 82%, #000000)";

/** "Presupuesto por foto": direct, WhatsApp-led painter site. Navy with painter's-tape yellow. */
const css = `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-pintura-a .hdr-nav{display:none !important} }
/* Design links only: links inside the shared add-ons (Tailwind text-[…] colors) keep their own. */
.demo-pintura-a :where(a:not([class*="text-["] a)){color:${INK}}
.demo-pintura-a :where(a:not([class*="text-["] a)):hover{color:${PRIMARY}}
.demo-pintura-a .show-m{display:none}
.demo-pintura-a .wrap{width:100%;max-width:1240px;margin:0 auto;padding-left:32px;padding-right:32px}
.demo-pintura-a .mbar{display:none}
@media (max-width: 767px){ .demo-pintura-a .mbar{display:flex !important} }
.demo-pintura-a details>summary{list-style:none;cursor:pointer}
.demo-pintura-a details>summary::-webkit-details-marker{display:none}
@media (max-width:720px){
.demo-pintura-a .wrap{padding-left:16px;padding-right:16px}
.demo-pintura-a .hide-m{display:none !important}
.demo-pintura-a .stack-m{grid-template-columns:1fr !important}
.demo-pintura-a .col-m{flex-direction:column !important;align-items:stretch !important}
.demo-pintura-a .pad-m{padding-top:56px !important;padding-bottom:56px !important}
.demo-pintura-a .full-m{width:100% !important;justify-content:center !important}
.demo-pintura-a .h-m{height:300px !important}
.demo-pintura-a .mbar{display:flex !important}
.demo-pintura-a .card-m{position:relative !important;left:auto !important;bottom:auto !important;width:auto !important;margin-top:12px}
.demo-pintura-a .head-m{gap:10px !important}
.demo-pintura-a .phone-m span{display:none}
.demo-pintura-a .show-m{display:inline-flex !important}
}
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-pintura-a nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

const h2: CSSProperties = { fontFamily: display, fontWeight: 800, fontSize: "clamp(1.8rem, 3.4vw, 2.7rem)", lineHeight: 1.1, letterSpacing: "-.02em", margin: 0 };
const h3: CSSProperties = { fontFamily: display, fontSize: 20, fontWeight: 700, margin: "16px 0 6px" };
const btn: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 24px", borderRadius: 12, fontWeight: 700, fontSize: 17, textDecoration: "none" };
const chip: CSSProperties = { padding: "8px 14px", borderRadius: 999, background: PAPER, border: `1px solid ${LINE}`, fontSize: 15 };

const Svg = ({ size = 20, stroke = "currentColor", sw = 2, children, style }: { size?: number; stroke?: string; sw?: number; children: ReactNode; style?: CSSProperties }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>
    {children}
  </svg>
);
const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <Svg size={size}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></Svg>
);
const ChatIcon = ({ size = 22 }: { size?: number }) => (
  <Svg size={size}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></Svg>
);

const serviceIcons: Record<string, ReactNode> = {
  home: <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
  dots: <><rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8" cy="8" r="1" /><circle cx="13" cy="9" r="1" /><circle cx="9" cy="14" r="1" /><circle cx="15" cy="15" r="1" /></>,
  drop: <path d="M12 3c-3 4-6 6.5-6 10a6 6 0 0 0 12 0c0-3.5-3-6-6-10z" />,
  building: <><path d="M4 21V9l8-6 8 6v12" /><path d="M9 21v-4h6v4" /><path d="M9 11h.01M15 11h.01M9 14h.01M15 14h.01" /></>,
  facade: <><rect x="4" y="2" width="16" height="20" rx="1" /><path d="M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2M10 22v-4h4v4" /></>,
  shop: <><path d="M3 9l1.5-5h15L21 9" /><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z" /><path d="M5 13v8h14v-8" /></>,
};
const guaranteeIcons: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" /></>,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  clean: <><path d="M3 21h18M5 21V10l7-6 7 6v11" /><path d="M9 14l2 2 4-4" /></>,
  medal: <><circle cx="12" cy="8" r="6" /><path d="M8.2 13.2L7 22l5-3 5 3-1.2-8.8" /></>,
};

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const wa = contact.whatsapp;
  const tel = contact.call;
  const vars = { "--primary": brand.primary, "--on-primary": brand.onPrimary, "--secondary": brand.secondary, "--ink": brand.ink, "--paper": brand.paper } as CSSProperties;

  return (
    <div className={`demo-pintura-a ${publicSans.className}`} style={{ ...vars, color: INK, background: PAPER, width: "100%", fontSize: 16, lineHeight: 1.55 }}>
      <style>{css}</style>

      {/* Header */}
      <header style={{ background: PAPER, borderBottom: `1px solid ${LINE}` }}>
        <div className="wrap head-m" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, minHeight: 72 }}>
          <a href={`#${t.ids.top}`} style={{ display: "flex", alignItems: "center", textDecoration: "none", minWidth: 0 }}>
            <span className="hide-m" style={{ display: "inline-flex" }}><Logo variant="full" size={40} /></span>
            <span className="show-m"><Logo variant="full" size={32} /></span>
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 28, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => <a key={n.href} href={n.href} style={{ textDecoration: "none" }}>{n.label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} target="_blank" rel="noopener" aria-label={`${u.call} ${b.phoneDisplay}`} className="phone-m" style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 16px", borderRadius: 10, background: PRIMARY, color: ON_PRIMARY, fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
              <PhoneIcon size={18} />
              <span>{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id={t.ids.top} className="pad-m" style={{ padding: "64px 0 72px" }}>
        <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 56, alignItems: "center" }}>
          <div>
            <a href={`#${t.ids.reviews}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 8px", borderRadius: 999, background: "#FFFFFF", border: `1px solid ${LINE}`, textDecoration: "none", fontSize: 14, fontWeight: 600 }}>
              <span>{t.hero.badge}</span>
            </a>
            <h1 style={{ fontFamily: display, fontWeight: 800, fontSize: "clamp(2.2rem, 4.6vw, 3.9rem)", lineHeight: 1.04, letterSpacing: "-.025em", margin: "20px 0 18px" }}>
              {t.hero.titleBefore}
              <span style={{ background: YELLOW, padding: "0 .12em", borderRadius: 4 }}>{t.hero.titleHighlight}</span>
            </h1>
            <p style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.2rem)", color: MUTED, maxWidth: "34em", margin: "0 0 28px" }}>{t.hero.body}</p>
            <div className="col-m" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ ...btn, background: PRIMARY, color: ON_PRIMARY }}>
                <ChatIcon />
                {t.hero.whatsapp}
              </a>
              <a className="full-m" href={tel} target="_blank" rel="noopener" style={{ ...btn, background: "#FFFFFF", border: `2px solid ${INK}`, color: INK }}>
                <PhoneIcon />
                {t.hero.call}
              </a>
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "flex", flexWrap: "wrap", gap: "10px 24px", fontSize: 15, fontWeight: 600, color: MUTED }}>
              {t.hero.ticks.map((x) => (
                <li key={x} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Svg size={18} stroke={PRIMARY} sw={2.4}><path d="M20 6L9 17l-5-5" /></Svg>
                  {x}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ position: "relative" }}>
            <div className="h-m" style={{ position: "relative", width: "100%", height: 520, borderRadius: 20, overflow: "hidden" }}>
              <Image src="/images/demos/pin-a-hero-living.webp" alt={t.hero.imageAlt} fill preload sizes="(max-width: 720px) 100vw, 45vw" style={{ objectFit: "cover" }} />
            </div>
            <div className="card-m" style={{ position: "absolute", left: -28, bottom: -28, width: "min(330px, 88%)", background: "#FFFFFF", borderRadius: 16, padding: 16, border: `1px solid ${LINE}`, boxShadow: "0 18px 40px color-mix(in srgb, var(--ink) 16%, transparent)" }}>
              <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color: MUTED }}>{t.hero.card.label}</p>
              <div style={{ background: "#E7F3EA", borderRadius: "12px 12px 12px 4px", padding: "10px 12px", fontSize: 14, marginBottom: 8 }}>
                <div style={{ display: "flex", gap: 6, marginBottom: 8 }}>
                  {t.hero.card.thumbs.map((p) => (
                    <Image key={p.image} src={`/images/demos/${p.image}.webp`} alt={p.alt} width={52} height={52} style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 6 }} />
                  ))}
                </div>
                {t.hero.card.question}
              </div>
              <div style={{ background: PAPER, borderRadius: "12px 12px 4px 12px", padding: "10px 12px", fontSize: 14, marginLeft: 24 }}>{t.hero.card.answer}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Prices */}
      <section id={t.ids.prices} className="pad-m" style={{ background: INK, color: PAPER, padding: "72px 0" }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, flexWrap: "wrap", marginBottom: 32 }}>
            <div>
              <p style={{ margin: "0 0 8px", fontSize: 13, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: YELLOW }}>{t.prices.eyebrow}</p>
              <h2 style={h2}>{t.prices.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: "30em", color: ON_DARK, fontSize: 15 }}>{t.prices.note}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
            {t.prices.items.map((p, i) => {
              const last = i === t.prices.items.length - 1;
              return (
                <div key={p.label} style={{ background: last ? YELLOW : DARK_CARD, color: last ? INK : undefined, borderRadius: 14, padding: 22 }}>
                  <p style={{ margin: "0 0 4px", fontWeight: last ? 700 : 600, color: last ? undefined : ON_DARK }}>{p.label}</p>
                  <p style={{ margin: 0, fontFamily: display, fontWeight: 800, fontSize: 30 }}>{p.price}</p>
                </div>
              );
            })}
          </div>
          <div className="col-m" style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 28 }}>
            <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ ...btn, minHeight: 52, padding: "0 22px", fontSize: 16, background: YELLOW, color: INK }}>
              <Svg size={20}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></Svg>
              {t.prices.cta}
            </a>
            <p style={{ margin: 0, color: ON_DARK, fontSize: 14 }}>{t.prices.aside}</p>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="pad-m" style={{ padding: "88px 0" }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 12 }}>{t.process.title}</h2>
          <p style={{ margin: "0 0 40px", color: MUTED, maxWidth: "40em" }}>{t.process.body}</p>
          <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
            {t.process.steps.map((s, i) => (
              <li key={s.title} style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 16, padding: 24 }}>
                <span style={{ display: "inline-flex", width: 40, height: 40, borderRadius: 10, background: YELLOW, alignItems: "center", justifyContent: "center", fontFamily: display, fontWeight: 800, fontSize: 18 }}>{i + 1}</span>
                <h3 style={h3}>{s.title}</h3>
                <p style={{ margin: 0, color: MUTED, fontSize: 15 }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services: the two service pages, then everything we paint */}
      <section id={t.ids.services} className="pad-m" style={{ background: "#FFFFFF", padding: "88px 0", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 36 }}>{t.services.title}</h2>
          <ul className="stack-m" style={{ listStyle: "none", padding: 0, margin: "0 0 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link href={href(s.slug)} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", height: "100%", background: PAPER, border: `1px solid ${LINE}`, borderRadius: 16, overflow: "hidden", textDecoration: "none" }}>
                  <div style={{ position: "relative", height: 220 }}>
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 6 }}>
                    <h3 style={{ ...h3, margin: 0, fontSize: 22 }}>{s.title}</h3>
                    <p style={{ margin: 0, color: MUTED, fontSize: 15 }}>{s.summary}</p>
                    <p style={{ margin: "8px 0 0", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontWeight: 700 }}>
                      <span style={{ color: PRIMARY }}>{u.seeService} →</span>
                      {s.priceFrom && <span style={{ fontFamily: display }}>{s.priceFrom}</span>}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: 0, borderTop: `1px solid ${LINE}` }}>
            {t.services.list.map((s) => (
              <div key={s.title} style={{ display: "flex", gap: 16, padding: "24px 8px 24px 0", borderBottom: `1px solid ${LINE}` }}>
                <Svg size={28} stroke={PRIMARY} sw={1.8} style={{ flex: "none", marginTop: 2 }}>{serviceIcons[s.icon]}</Svg>
                <div>
                  <h3 style={{ fontFamily: display, fontSize: 19, fontWeight: 700, margin: "0 0 4px" }}>{s.title}</h3>
                  <p style={{ margin: 0, color: MUTED, fontSize: 15 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id={t.ids.work} className="pad-m" style={{ padding: "88px 0" }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", marginBottom: 32 }}>
            <h2 style={h2}>{t.work.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.work.note}</p>
          </div>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            {[t.work.before, t.work.after].map((p, i) => (
              <figure key={p.image} className="h-m" style={{ margin: 0, position: "relative", height: 400, borderRadius: 16, overflow: "hidden" }}>
                <Image src={`/images/demos/${p.image}.webp`} alt={p.alt} fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "cover" }} />
                <figcaption style={{ position: "absolute", left: 14, top: 14, background: i ? YELLOW : INK, color: i ? INK : "#FFFFFF", fontSize: 13, fontWeight: 700, padding: "6px 12px", borderRadius: 8 }}>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            {t.work.gallery.map((p) => (
              <figure key={p.image} style={{ margin: 0 }}>
                <div style={{ position: "relative", height: 220, borderRadius: 14, overflow: "hidden" }}>
                  <Image src={`/images/demos/${p.image}.webp`} alt={p.alt} fill sizes="(max-width: 720px) 100vw, 25vw" style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ fontSize: 14, color: MUTED, paddingTop: 8 }}>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="pad-m" style={{ background: YELLOW, padding: "80px 0" }}>
        <div className="wrap">
          <h2 style={{ ...h2, marginBottom: 36, maxWidth: "18em" }}>{t.guarantees.title}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28 }}>
            {t.guarantees.items.map((g) => (
              <div key={g.title}>
                <Svg size={32} stroke={INK}>{guaranteeIcons[g.icon]}</Svg>
                <h3 style={{ ...h3, margin: "12px 0 6px" }}>{g.title}</h3>
                <p style={{ margin: 0, fontSize: 15 }}>{g.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews (shared add-on) */}
      <div id={t.ids.reviews}>
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Areas */}
      <section id={t.ids.areas} className="pad-m" style={{ background: "#FFFFFF", padding: "80px 0", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 40, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 12 }}>{t.zones.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.zones.body}</p>
          </div>
          <div>
            <p style={{ margin: "0 0 10px", fontWeight: 700 }}>{t.zones.cityLabel}</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 22px", display: "flex", flexWrap: "wrap", gap: 8 }}>
              {t.zones.city.map((z) => <li key={z} style={chip}>{z}</li>)}
            </ul>
            <p style={{ margin: "0 0 10px", fontWeight: 700 }}>{t.zones.metroLabel}</p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {t.zones.metro.map((z) => <li key={z} style={chip}>{z}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.ids.areas} />

      {/* FAQ */}
      <section className="pad-m" style={{ padding: "88px 0", background: "#FFFFFF" }}>
        <div className="wrap" style={{ maxWidth: 880 }}>
          <h2 style={{ ...h2, marginBottom: 28 }}>{t.faq.title}</h2>
          {t.faq.items.map((f, i) => (
            <details key={f.q} open={i === 0} style={{ borderTop: `1px solid ${LINE}`, borderBottom: i === t.faq.items.length - 1 ? `1px solid ${LINE}` : undefined, padding: "18px 0" }}>
              <summary style={{ fontFamily: display, fontWeight: 700, fontSize: 19, minHeight: 28 }}>{f.q}</summary>
              <p style={{ margin: "10px 0 0", color: MUTED }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id={t.ids.contact} className="pad-m" style={{ background: INK, color: PAPER, padding: "88px 0" }}>
        <div className="wrap stack-m" style={{ display: "grid", gridTemplateColumns: ".9fr 1.1fr", gap: 48, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, marginBottom: 14 }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 28px", color: ON_DARK }}>{t.contact.body}</p>
            <div style={{ display: "grid", gap: 12 }}>
              <a href={wa} target="_blank" rel="noopener" style={{ ...btn, display: "flex", gap: 12, padding: "0 20px", fontSize: 16, background: YELLOW, color: INK }}>
                <ChatIcon />
                {t.contact.whatsapp}
              </a>
              <a href={tel} target="_blank" rel="noopener" style={{ ...btn, display: "flex", gap: 12, padding: "0 20px", fontSize: 16, background: "#FFFFFF", color: INK }}>
                <PhoneIcon />
                {t.contact.call}
              </a>
            </div>
            <p style={{ margin: "24px 0 0", color: ON_DARK, fontSize: 15 }}>{t.contact.hours}</p>
          </div>
          <QuoteForm t={t.contact.form} whatsapp={wa} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: DEEP, color: ON_DARK, padding: "40px 0 32px", fontSize: 14 }}>
        <div className="wrap">
          <div className="col-m" style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
            <div>
              <Logo variant="full" size={36} tone="dark" />
              <p style={{ margin: "12px 0 0" }}>{t.footer.tagline}</p>
            </div>
            <nav aria-label={t.footer.legalLabel} style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
              {u.legal.map((l) => <a key={l} href="#top" style={{ color: ON_DARK, minHeight: 44, display: "inline-flex", alignItems: "center" }}>{l}</a>)}
            </nav>
          </div>
          <p style={{ margin: "24px 0 0", paddingTop: 18, borderTop: `1px solid ${DARK_CARD}`, fontSize: 13 }}>© {YEAR} {b.name} · {u.rights}</p>
        </div>
      </footer>

      {/* Mobile sticky bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 30, gap: 8, padding: "10px 12px", background: PAPER, borderTop: `1px solid ${LINE}`, boxShadow: "0 -6px 18px color-mix(in srgb, var(--ink) 10%, transparent)" }}>
        <a href={tel} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 50, borderRadius: 12, background: PRIMARY, color: ON_PRIMARY, fontWeight: 700, textDecoration: "none" }}>
          <PhoneIcon size={18} />
          {t.mobileBar.call}
        </a>
        <a href={wa} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 50, borderRadius: 12, background: YELLOW, color: INK, fontWeight: 700, textDecoration: "none" }}>
          <ChatIcon size={18} />
          {t.mobileBar.whatsapp}
        </a>
      </div>
    </div>
  );
}
