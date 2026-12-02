import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Archivo, Source_Sans_3 } from "next/font/google";
import { demoLocale, type DemoHomeProps, type DemoLang } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

/** The main nav's accessible name, per language. */
const navLabel: Record<DemoLang, string> = { es: "Principal", en: "Main", pt: "Principal" };

const archivo = Archivo({ subsets: ["latin"], display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin"], display: "swap" });
const D = archivo.style.fontFamily;
const BODY = sourceSans.style.fontFamily;

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Mixes two #rrggbb colors: t = 0 gives `a`, t = 1 gives `b`. */
function mix(a: string, b: string, t: number) {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto", padding: "0 24px" };
const eyebrow: CSSProperties = { margin: "0 0 10px", fontFamily: D, fontWeight: 700, fontSize: 13, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--rust)" };
const h2: CSSProperties = { margin: 0, fontFamily: D, fontWeight: 800, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.05, letterSpacing: "-.02em" };
const bigBtn: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 26px", textDecoration: "none", fontWeight: 700, fontSize: 18 };

const css = `
.demo-reformas-a .lk{color:var(--ink)}
.demo-reformas-a .lk:hover{color:var(--rust)}
.demo-reformas-a input,.demo-reformas-a select,.demo-reformas-a textarea{font:inherit}
.demo-reformas-a input:focus,.demo-reformas-a select:focus,.demo-reformas-a textarea:focus{outline:3px solid var(--focus);outline-offset:1px}
.demo-reformas-a summary{cursor:pointer;list-style:none}
.demo-reformas-a summary::-webkit-details-marker{display:none}
.demo-reformas-a .faq-plus{transition:transform .2s}
.demo-reformas-a details[open] .faq-plus{transform:rotate(45deg)}
.demo-reformas-a .svc-card:hover .svc-more{text-decoration:underline}
@media (max-width: 1023px){
  .demo-reformas-a .hide-nav{display:none !important}
}
@media (max-width: 900px){
  .demo-reformas-a .stack{grid-template-columns:1fr !important}
}
@media (max-width: 720px){
  .demo-reformas-a .wrap{padding-left:16px !important;padding-right:16px !important}
  .demo-reformas-a .sec{padding-top:56px !important;padding-bottom:56px !important}
  .demo-reformas-a .mbar{display:flex !important}
  .demo-reformas-a .full-m{width:100% !important;justify-content:center}
  .demo-reformas-a .pad-m{padding:22px !important}
}
@media (max-width: 767px){ .demo-reformas-a .mbar{display:flex !important} }
@media (max-width: 480px){
  .demo-reformas-a .hdr-name{font-size:17px !important}
  .demo-reformas-a .hdr-tel{padding:0 13px !important}
  .demo-reformas-a .hdr-tel-txt{display:none}
  .demo-reformas-a .logo-tagline{display:none}
}
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-reformas-a nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

const PhoneIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ChatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.5L3 21z" />
    <path d="M9 10.5c.5 1.5 2 3 3.5 3.5l1.2-1.2 2 .8v1.6c-3.2.4-7.3-3.7-6.9-6.9h1.6l.8 2-1.2 1.2" />
  </svg>
);

const Check = ({ color }: { color: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" aria-hidden="true" style={{ flex: "none", marginTop: 3 }}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

/** A demo photo, cropped to a fixed height like the design. */
function Pic({ k, alt, h, sizes, preload }: { k: string; alt: string; h: number; sizes: string; preload?: boolean }) {
  return (
    <Image
      src={`/images/demos/${k}.webp`}
      alt={alt}
      width={1400}
      height={933}
      sizes={sizes}
      preload={preload}
      style={{ width: "100%", height: h, objectFit: "cover", display: "block" }}
    />
  );
}

/** Option A, "Precio Cerrado": architect's paper, a written-promise ledger and the quote form in the hero. */
export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const INK = brand.ink;
  const PAPER = brand.paper;
  const TERRA = brand.primary;
  const ON = brand.onPrimary;
  const RUST = mix(brand.primary, "#000000", 0.12);
  const PEACH = brand.secondary;
  const ON_RUST = mix(brand.primary, "#FFFFFF", 0.85);
  const vars = { "--ink": INK, "--rust": RUST, "--focus": mix(brand.primary, "#FFFFFF", 0.55) } as CSSProperties;
  const rating = b.rating.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1 });
  const ratingLine = `★ ${rating} · ${b.reviews} ${u.reviewsOnGoogle}`;
  const tel = contact.call;
  const wa = contact.whatsapp;
  const ext = { target: "_blank", rel: "noopener" } as const;

  return (
    <div className="demo-reformas-a" style={{ ...vars, fontFamily: BODY, color: INK, background: PAPER, fontSize: 17, lineHeight: 1.55, width: "100%" }}>
      <style>{css}</style>

      {/* Header */}
      <header style={{ background: PAPER, borderBottom: "1px solid #D9D2C3" }}>
        <div className="wrap" style={{ maxWidth: 1240, margin: "0 auto", padding: "14px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href={`#${t.anchors.top}`} style={{ display: "flex", alignItems: "center", textDecoration: "none", color: INK, minWidth: 0 }}>
            <Logo variant="full" size={38} />
          </a>
          <nav className="hide-nav" aria-label={navLabel[lang]} style={{ display: "flex", gap: 28, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="lk" style={{ textDecoration: "none" }}>{n.label}</a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "none" }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} {...ext} className="hdr-tel" aria-label={`${u.call} ${b.phoneDisplay}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 16px", background: INK, color: "#FFFFFF", textDecoration: "none", fontWeight: 700, fontSize: 15 }}>
              <PhoneIcon />
              <span className="hdr-tel-txt">{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero: promise + inline quote form */}
      <section id={t.anchors.top} className="sec" style={{ padding: "72px 0 80px", backgroundImage: "linear-gradient(#E6E0D3 1px, transparent 1px), linear-gradient(90deg, #E6E0D3 1px, transparent 1px)", backgroundSize: "48px 48px", backgroundColor: PAPER }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: 56, alignItems: "start" }}>
          <div>
            <p style={{ ...eyebrow, margin: "0 0 18px" }}>{t.hero.eyebrow}</p>
            <h1 style={{ margin: "0 0 22px", fontFamily: D, fontWeight: 800, fontSize: "clamp(36px, 5.4vw, 68px)", lineHeight: 1.02, letterSpacing: "-.025em" }}>{t.hero.title}</h1>
            <p style={{ margin: "0 0 28px", fontSize: "clamp(18px, 1.6vw, 21px)", maxWidth: 580, color: "#3A464B" }}>{t.hero.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
              <a href={tel} {...ext} className="full-m" style={{ ...bigBtn, background: TERRA, color: ON }}>
                <PhoneIcon size={20} />
                {t.hero.callPrefix} {b.phoneDisplay}
              </a>
              <a href={wa} {...ext} className="full-m" style={{ ...bigBtn, background: "#FFFFFF", color: INK, border: `2px solid ${INK}` }}>
                <ChatIcon />
                {t.hero.whatsapp}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 28px", paddingTop: 22, borderTop: "1px solid #CFC7B6" }}>
              <span style={{ fontWeight: 700 }}>{ratingLine}</span>
              <span style={{ fontWeight: 600, color: "#3A464B" }}>{t.hero.years}</span>
              <span style={{ fontWeight: 600, color: "#3A464B" }}>{t.hero.guarantee}</span>
            </div>
          </div>

          <div id={t.anchors.quote} style={{ background: "#FFFFFF", border: `1px solid ${INK}`, boxShadow: `10px 10px 0 ${INK}` }}>
            <div style={{ padding: "18px 26px", background: INK, color: "#FFFFFF", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
              <h2 style={{ margin: 0, fontFamily: D, fontWeight: 800, fontSize: 20 }}>{t.form.title}</h2>
              <span style={{ fontSize: 14, color: "#D8D2C4" }}>{t.form.free}</span>
            </div>
            <QuoteForm t={t.form} whatsapp={wa} display={D} brand={brand} />
          </div>
        </div>
      </section>

      {/* Commitments ledger */}
      <section id={t.anchors.promises} className="sec" style={{ padding: "88px 0", background: INK, color: PAPER }}>
        <div className="wrap" style={wrap}>
          <div className="stack" style={{ display: "grid", gridTemplateColumns: ".8fr 1.2fr", gap: 40, alignItems: "end", marginBottom: 48 }}>
            <h2 style={h2}>{t.commitments.title}</h2>
            <p style={{ margin: 0, fontSize: 18, color: "#C9C3B6", maxWidth: 560 }}>{t.commitments.lead}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", borderTop: "1px solid #3C4A50" }}>
            {t.commitments.items.map((c, i) => (
              <div key={c.title} style={{ padding: "28px 24px 32px 0", borderBottom: "1px solid #3C4A50" }}>
                <div aria-hidden="true" style={{ fontFamily: D, fontWeight: 800, fontSize: 44, color: PEACH, lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</div>
                <h3 style={{ margin: "16px 0 8px", fontFamily: D, fontWeight: 700, fontSize: 21 }}>{c.title}</h3>
                <p style={{ margin: 0, color: "#C9C3B6" }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Price-from */}
      <section id={t.anchors.prices} className="sec" style={{ padding: "96px 0" }}>
        <div className="wrap" style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 20, marginBottom: 40 }}>
            <div>
              <p style={eyebrow}>{t.prices.eyebrow}</p>
              <h2 style={h2}>{t.prices.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 420, color: "#4A5559", fontSize: 16 }}>{t.prices.note}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {t.prices.cards.map((c) => (
              <article key={c.title} style={{ background: "#FFFFFF", border: "1px solid #D9D2C3", display: "flex", flexDirection: "column" }}>
                <Pic k={c.image} alt={c.alt} h={240} sizes="(min-width: 1240px) 400px, (min-width: 720px) 50vw, 100vw" />
                <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  <h3 style={{ margin: 0, fontFamily: D, fontWeight: 700, fontSize: 22 }}>{c.title}</h3>
                  <p style={{ margin: 0, fontFamily: D, fontWeight: 800, fontSize: 34, letterSpacing: "-.02em" }}>{c.price}</p>
                  <p style={{ margin: 0, fontSize: 15, color: "#4A5559" }}>{c.meta}</p>
                  <ul style={{ margin: "4px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 8, fontSize: 16 }}>
                    {c.bullets.map((x) => (
                      <li key={x} style={{ display: "flex", gap: 10 }}><Check color={RUST} />{x}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Payments + financing */}
      <section className="sec" style={{ padding: "0 0 96px" }}>
        <div className="wrap" style={wrap}>
          <div className="stack pad-m" style={{ display: "grid", gridTemplateColumns: "1.2fr .8fr", gap: 48, background: "#E9E3D6", padding: 48, alignItems: "center" }}>
            <div>
              <h2 style={{ margin: "0 0 12px", fontFamily: D, fontWeight: 800, fontSize: "clamp(26px, 2.8vw, 36px)", letterSpacing: "-.02em" }}>{t.payments.title}</h2>
              <p style={{ margin: "0 0 26px", color: "#3A464B", maxWidth: 560 }}>{t.payments.lead}</p>
              <div style={{ display: "grid", gridTemplateColumns: "2fr 5fr 3fr", gap: 6, fontFamily: D }}>
                {t.payments.steps.map((s, i) => (
                  <div key={s.label} style={{ background: [INK, "#4E5C61", RUST][i], color: "#FFFFFF", padding: "14px 12px" }}>
                    <div style={{ fontWeight: 800, fontSize: 26 }}>{s.pct}</div>
                    <div style={{ fontSize: 13, color: ["#D8D2C4", "#EDE8DE", ON_RUST][i] }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "#FFFFFF", padding: 28, border: "1px solid #D9D2C3" }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={RUST} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>
              <h3 style={{ margin: "12px 0 8px", fontFamily: D, fontWeight: 700, fontSize: 21 }}>{t.payments.financeTitle}</h3>
              <p style={{ margin: "0 0 16px", color: "#3A464B", fontSize: 16 }}>{t.payments.financeBody}</p>
              <p style={{ margin: 0, fontSize: 13, color: "#5A6468" }}>{t.payments.financeNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services: one page each */}
      <section id={t.anchors.services} className="sec" style={{ padding: "96px 0", background: "#E9E3D6" }}>
        <div className="wrap" style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 20, marginBottom: 40 }}>
            <div>
              <p style={eyebrow}>{t.services.eyebrow}</p>
              <h2 style={h2}>{u.servicesTitle}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 420, color: "#4A5559", fontSize: 16 }}>{t.services.lead}</p>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link href={href(s.slug)} className="svc-card" style={{ height: "100%", background: "#FFFFFF", border: `1px solid ${INK}`, boxShadow: `6px 6px 0 ${INK}`, display: "flex", flexDirection: "column", color: INK, textDecoration: "none" }}>
                  <Pic k={s.image} alt="" h={260} sizes="(min-width: 1240px) 600px, (min-width: 720px) 50vw, 100vw" />
                  <span style={{ padding: 26, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                    <span style={{ fontFamily: D, fontWeight: 800, fontSize: 26, letterSpacing: "-.01em" }}>{s.title}</span>
                    {s.priceFrom && <span style={{ fontFamily: D, fontWeight: 700, fontSize: 18, color: RUST }}>{s.priceFrom}</span>}
                    <span style={{ color: "#3A464B", fontSize: 16 }}>{s.summary}</span>
                    <span className="svc-more" style={{ marginTop: "auto", paddingTop: 8, fontWeight: 700, color: RUST }}>{u.seeService} →</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work gallery */}
      <section id={t.anchors.work} className="sec" style={{ padding: "96px 0", background: "#FFFFFF", borderTop: "1px solid #D9D2C3" }}>
        <div className="wrap" style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 20, marginBottom: 36 }}>
            <div>
              <p style={eyebrow}>{t.work.eyebrow}</p>
              <h2 style={h2}>{t.work.title}</h2>
            </div>
            <a href={wa} {...ext} className="lk" style={{ fontWeight: 700, minHeight: 44, display: "inline-flex", alignItems: "center", textDecoration: "underline" }}>{t.work.moreLink}</a>
          </div>

          <div className="stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
            {[
              { k: "ref-a-kitchen-works", ...t.work.before, bg: INK },
              { k: "ref-a-kitchen-finished", ...t.work.after, bg: RUST },
            ].map((f) => (
              <figure key={f.k} style={{ margin: 0, position: "relative" }}>
                <Pic k={f.k} alt={f.alt} h={420} sizes="(min-width: 900px) 620px, 100vw" />
                <figcaption style={{ position: "absolute", left: 16, top: 16, background: f.bg, color: "#FFFFFF", fontFamily: D, fontWeight: 700, fontSize: 14, padding: "6px 12px", letterSpacing: ".06em", textTransform: "uppercase" }}>{f.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ margin: "0 0 28px", fontSize: 15, color: "#4A5559" }}>{t.work.pairNote}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 8 }}>
            {t.work.items.map((w) => (
              <figure key={w.title} style={{ margin: 0 }}>
                <Pic k={w.image} alt={w.alt} h={260} sizes="(min-width: 1240px) 300px, (min-width: 600px) 50vw, 100vw" />
                <figcaption style={{ padding: "10px 0 0", fontSize: 15 }}><strong>{w.title}</strong> · {w.place}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id={t.anchors.process} className="sec" style={{ padding: "96px 0" }}>
        <div className="wrap" style={wrap}>
          <p style={eyebrow}>{t.process.eyebrow}</p>
          <h2 style={{ ...h2, margin: "0 0 44px", maxWidth: 760 }}>{t.process.title}</h2>
          <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 0, borderTop: `3px solid ${INK}` }}>
            {t.process.steps.map((s) => (
              <li key={s.title} style={{ padding: "22px 20px 0 0" }}>
                <div style={{ fontFamily: D, fontWeight: 700, fontSize: 14, color: RUST }}>{s.when}</div>
                <h3 style={{ margin: "6px 0 8px", fontFamily: D, fontWeight: 700, fontSize: 20 }}>{s.title}</h3>
                <p style={{ margin: 0, color: "#3A464B", fontSize: 16 }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews lang={lang} business={b} contact={contact} />

      {/* Service areas */}
      <section id={t.anchors.areas} className="sec" style={{ padding: "96px 0", borderTop: "1px solid #D9D2C3" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <p style={eyebrow}>{t.zones.eyebrow}</p>
            <h2 style={{ ...h2, margin: "0 0 16px" }}>{t.zones.title}</h2>
            <p style={{ margin: "0 0 24px", color: "#3A464B" }}>{t.zones.lead}</p>
            <h3 style={{ margin: "0 0 10px", fontFamily: D, fontWeight: 700, fontSize: 17 }}>{t.zones.cityTitle}</h3>
            <ul style={{ margin: "0 0 22px", padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 8, fontSize: 15, fontWeight: 600 }}>
              {t.zones.city.map((z) => <li key={z} style={{ padding: "8px 14px", border: `1px solid ${INK}` }}>{z}</li>)}
            </ul>
            <h3 style={{ margin: "0 0 10px", fontFamily: D, fontWeight: 700, fontSize: 17 }}>{t.zones.townsTitle}</h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 8, fontSize: 15, fontWeight: 600 }}>
              {t.zones.towns.map((z) => <li key={z} style={{ padding: "8px 14px", background: "#E9E3D6" }}>{z}</li>)}
            </ul>
          </div>
          <div style={{ background: INK, padding: 24 }}>
            <svg viewBox="0 0 400 320" width="100%" role="img" aria-label={t.zones.mapLabel} style={{ display: "block", fontFamily: D }}>
              <rect x="0" y="0" width="400" height="320" fill={INK} />
              <path d="M330 0 C 320 80, 345 160, 330 320" fill="none" stroke="#4E6A73" strokeWidth="2" strokeDasharray="6 6" />
              <text x="352" y="160" fill="#8FA4AB" fontSize="12" transform="rotate(90 352 160)">{t.zones.sea}</text>
              <circle cx="200" cy="160" r="130" fill="none" stroke="#3C4A50" strokeWidth="1.5" />
              <circle cx="200" cy="160" r="70" fill="none" stroke="#3C4A50" strokeWidth="1.5" />
              <circle cx="200" cy="160" r="38" fill={TERRA} />
              <text x="200" y="165" textAnchor="middle" fill={ON} fontSize={t.zones.center.length > 8 ? 12 : 14} fontWeight="700">{t.zones.center}</text>
              {t.zones.points.map((p) => (
                <g key={p.n}>
                  <circle cx={p.cx} cy={p.cy} r="5" fill={PEACH} />
                  <text x={p.x} y={p.y} fill={PAPER} fontSize="13">{p.n}</text>
                </g>
              ))}
              <text x="200" y="314" textAnchor="middle" fill="#8FA4AB" fontSize="11">{t.zones.mapNote}</text>
            </svg>
          </div>
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.anchors.areas} />

      {/* FAQ */}
      <section id={t.anchors.faq} className="sec" style={{ padding: "96px 0", background: "#FFFFFF", borderTop: "1px solid #D9D2C3" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: ".7fr 1.3fr", gap: 48 }}>
          <div>
            <p style={eyebrow}>{t.faq.eyebrow}</p>
            <h2 style={{ ...h2, margin: "0 0 16px" }}>{t.faq.title}</h2>
            <p style={{ margin: 0, color: "#3A464B" }}>
              {t.faq.askPrefix} <a href={tel} {...ext} className="lk" style={{ fontWeight: 700, textDecoration: "underline" }}>{b.phoneDisplay}</a>.
            </p>
          </div>
          <div style={{ borderTop: `1px solid ${INK}` }}>
            {t.faq.items.map((f) => (
              <details key={f.q} style={{ borderBottom: "1px solid #D9D2C3" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 64, padding: "14px 0", fontFamily: D, fontWeight: 700, fontSize: 19 }}>
                  {f.q}
                  <span className="faq-plus" aria-hidden="true" style={{ fontSize: 28, color: RUST }}>+</span>
                </summary>
                <p style={{ margin: "0 0 20px", color: "#3A464B", maxWidth: 680 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="sec" style={{ padding: "80px 0", background: RUST, color: "#FFFFFF" }}>
        <div className="wrap" style={{ ...wrap, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 28 }}>
          <div style={{ maxWidth: 640 }}>
            <h2 style={{ ...h2, margin: "0 0 10px", fontSize: "clamp(28px, 3.4vw, 44px)" }}>{t.cta.title}</h2>
            <p style={{ margin: 0, fontSize: 18, color: ON_RUST }}>{t.cta.lead}</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a href={tel} {...ext} className="full-m" style={{ ...bigBtn, padding: "0 24px", background: "#FFFFFF", color: INK }}>{t.cta.callPrefix} {b.phoneDisplay}</a>
            <a href={wa} {...ext} className="full-m" style={{ ...bigBtn, padding: "0 24px", border: "2px solid #FFFFFF", color: "#FFFFFF" }}>{u.whatsapp}</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: INK, color: "#C9C3B6", fontSize: 15 }}>
        <div className="wrap" style={{ maxWidth: 1240, margin: "0 auto", padding: "56px 24px 32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32 }}>
          <div>
            <div style={{ marginBottom: 14 }}><Logo variant="full" size={40} tone="dark" /></div>
            <p style={{ margin: 0 }}>{t.footer.about}</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "#FFFFFF", marginBottom: 10 }}>{t.footer.contact}</div>
            <p style={{ margin: "0 0 6px" }}><a href={tel} {...ext} style={{ color: "#FFFFFF", textDecoration: "underline" }}>{b.phoneDisplay}</a></p>
            <p style={{ margin: "0 0 6px" }}><a href={wa} {...ext} style={{ color: "#FFFFFF", textDecoration: "underline" }}>{u.whatsapp}</a></p>
            <p style={{ margin: 0 }}>{t.footer.hours}</p>
          </div>
          <div>
            <div style={{ fontWeight: 700, color: "#FFFFFF", marginBottom: 10 }}>{t.footer.servicesTitle}</div>
            {copy.services.map((s) => (
              <p key={s.slug} style={{ margin: "0 0 6px" }}><Link href={href(s.slug)} style={{ color: "#FFFFFF", textDecoration: "underline" }}>{s.title}</Link></p>
            ))}
            <p style={{ margin: 0 }}>{t.footer.other}</p>
          </div>
        </div>
        <div className="wrap" style={{ maxWidth: 1240, margin: "0 auto", padding: "20px 24px 32px", borderTop: "1px solid #3C4A50", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12, fontSize: 14 }}>
          <span>© {b.name} · {b.city}</span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
            {u.legal.map((l) => <a key={l} href={`#${t.anchors.top}`} style={{ color: "#C9C3B6", textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{l}</a>)}
          </span>
        </div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ display: "none", position: "sticky", bottom: 0, zIndex: 20, gap: 8, padding: "10px 12px", background: PAPER, borderTop: "1px solid #CFC7B6" }}>
        <a href={tel} {...ext} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, background: TERRA, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 17 }}>
          <PhoneIcon />
          {t.callShort} · {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
