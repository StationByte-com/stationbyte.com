import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import type { DemoBrand, DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--ea-display" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--ea-body" });

/* Palette of "Avería al momento", built from the business's brand: charcoal (secondary) with safety yellow (primary). */
const mix = (a: string, b: string, pct: number) => `color-mix(in srgb, ${a} ${pct}%, ${b})`;
function palette(brand: DemoBrand) {
  const bg = brand.secondary;
  return {
    bg,
    bg2: mix(bg, "#fff", 93),
    bg3: mix(bg, "#000", 70),
    line: mix(bg, "#fff", 86),
    line2: mix(bg, "#fff", 78),
    paper: brand.paper,
    y: brand.primary,
    onY: brand.onPrimary,
    ink: brand.ink,
    wa: "#25D366",
    muted: "#C9CCD1",
    soft: "#B9BCC2",
    gold: mix(brand.primary, "#000", 42),
  };
}
type Palette = ReturnType<typeof palette>;
const FD = "var(--ea-display), 'Barlow Condensed', sans-serif";

const kicker = (color: string): CSSProperties => ({ margin: "0 0 8px", color, fontWeight: 700, fontSize: 14, letterSpacing: ".14em", textTransform: "uppercase" });
const h2: CSSProperties = { fontFamily: FD, fontWeight: 800, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1, margin: 0, textTransform: "uppercase" };
const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto" };
const btn: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: 700, textDecoration: "none", borderRadius: 10 };

const css = (C: Palette) => `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-electricidad-a .hdr-nav{display:none !important} }
.demo-electricidad-a .dz a{color:${C.paper}}
.demo-electricidad-a .dz a:hover{color:${C.y}}
.demo-electricidad-a .lt a{color:${C.ink}}
.demo-electricidad-a .lt a:hover{color:${C.gold}}
.demo-electricidad-a details summary{cursor:pointer;list-style:none}
.demo-electricidad-a details summary::-webkit-details-marker{display:none}
.demo-electricidad-a .svc-card:hover .svc-more{text-decoration:underline}
@media (max-width: 960px){
  .demo-electricidad-a .g2{grid-template-columns:1fr !important}
  .demo-electricidad-a .hero-img{min-height:300px !important}
}
@media (max-width: 720px){
  .demo-electricidad-a .hide-m{display:none !important}
  .demo-electricidad-a .sec{padding-top:56px !important;padding-bottom:56px !important}
  .demo-electricidad-a .px{padding-left:16px !important;padding-right:16px !important}
  .demo-electricidad-a .bigtel{font-size:2.6rem !important}
  .demo-electricidad-a .stack-m{flex-direction:column !important;align-items:stretch !important}
  .demo-electricidad-a .prow{grid-template-columns:1fr auto !important}
  .demo-electricidad-a .prow .pdesc{display:none !important}
  .demo-electricidad-a .hdr-tel{padding:0 12px !important}
}
@media (min-width: 768px){ .demo-electricidad-a .mbar{display:none !important} }
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-electricidad-a nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function ChatIcon({ size = 20, dots = false }: { size?: number; dots?: boolean }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
      {dots && <path d="M9 10h.01M12 10h.01M15 10h.01" />}
    </svg>
  );
}

const Icon = ({ children, size = 30, color }: { children: ReactNode; size?: number; color: string }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
    {children}
  </svg>
);

const triageIcons = [
  <g key="i0">
    <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    <path d="M4 4l16 16" />
  </g>,
  <g key="i1">
    <rect x="4" y="3" width="16" height="18" rx="2" />
    <path d="M9 8v4M15 8v4M8 16h8" />
  </g>,
  <path key="p0" d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z" />,
  <path key="p1" d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4" />,
];

const whyIcons = [
  <g key="i2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </g>,
  <g key="i3">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M9 14l2 2 4-4" />
  </g>,
  <g key="i4">
    <circle cx="12" cy="8" r="6" />
    <path d="M8.5 13 7 22l5-3 5 3-1.5-9" />
  </g>,
  <g key="i5">
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <path d="M3 10h18M7 15h4" />
  </g>,
];

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const mk = lang === "en" ? "us" : "eu";
  const u = ui[lang];
  const C = palette(b.brand);
  const tel = contact.call;
  const wa = contact.whatsapp;
  const ext = { target: "_blank", rel: "noopener" } as const;

  return (
    <div
      className={`demo-electricidad-a ${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--ea-body), Barlow, system-ui, sans-serif", color: C.paper, background: C.bg, width: "100%", fontSize: 17, lineHeight: 1.55 }}
    >
      <style>{css(C)}</style>

      {/* Header */}
      <header className="px dz" style={{ borderBottom: `1px solid ${C.line}`, padding: "0 32px", background: C.bg }}>
        <div style={{ ...wrap, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 72 }}>
          <a href={`#${t.ids.inicio}`} style={{ display: "flex", alignItems: "center", textDecoration: "none", minWidth: 0 }}>
            <Logo variant="full" size={40} tone="dark" />
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 28, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => (
              <a key={n.href} href={n.href} style={{ textDecoration: "none" }}>
                {n.label}
              </a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LanguageSwitch lang={lang} paths={paths} tone="dark" />
            <a
              className="hdr-tel"
              href={tel} {...ext}
              aria-label={`${t.callAria} ${b.phoneDisplay}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.y, color: C.onY, textDecoration: "none", fontWeight: 700, padding: "0 18px", minHeight: 46, borderRadius: 8, fontSize: 16 }}
            >
              <PhoneIcon />
              <span className="hide-m">{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id={t.ids.inicio} className="px sec dz" style={{ padding: "64px 32px 72px", background: C.bg }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <p style={{ display: "inline-flex", alignItems: "center", gap: 10, margin: "0 0 22px", padding: "8px 14px", border: `1px solid ${C.line2}`, borderRadius: 999, fontSize: 14, fontWeight: 600 }}>
              <span aria-hidden="true" style={{ width: 9, height: 9, borderRadius: "50%", background: C.wa, flex: "none" }} />
              {t.hero.pill}
            </p>
            <h1 style={{ fontFamily: FD, fontWeight: 800, fontSize: "clamp(2.7rem, 6.2vw, 5.4rem)", lineHeight: 0.95, letterSpacing: "-.01em", margin: "0 0 20px", textTransform: "uppercase" }}>
              {t.hero.h1a}
              <br />
              <span style={{ color: C.y }}>{t.hero.h1b}</span>
            </h1>
            <p style={{ fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)", color: C.muted, maxWidth: 560, margin: "0 0 28px" }}>{t.hero.lead}</p>
            <p style={{ margin: "0 0 6px", fontSize: 14, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase", color: C.soft }}>{t.hero.callLabel}</p>
            <a className="bigtel" href={tel} {...ext} style={{ display: "inline-block", fontFamily: FD, fontWeight: 800, fontSize: "4rem", lineHeight: 1, color: C.paper, textDecoration: "none", marginBottom: 24 }}>
              {b.phoneDisplay}
            </a>
            <div className="stack-m" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
              <a href={tel} {...ext} style={{ ...btn, background: C.y, color: C.onY, fontSize: 18, padding: "0 28px", minHeight: 56 }}>
                <PhoneIcon size={20} />
                {t.hero.callNow}
              </a>
              <a href={wa} {...ext} style={{ ...btn, background: C.wa, color: "#111316", fontSize: 18, padding: "0 28px", minHeight: 56 }}>
                <ChatIcon dots />
                {t.hero.waPhoto}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 22px", alignItems: "center", fontSize: 15, color: C.muted }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 8, padding: "8px 12px", color: C.paper, fontWeight: 600 }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill={C.y}>
                  <path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4-5.7-5 7.5-.6z" />
                </svg>
                {t.hero.rating}
              </span>
              <span>{t.hero.years}</span>
              <span>{t.hero.licence}</span>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div className="hero-img" style={{ position: "relative", minHeight: 520, borderRadius: 14, overflow: "hidden" }}>
              <Image src={`/images/demos/ele-${mk}-a-hero-install.webp`} alt={t.hero.imgAlt} fill preload sizes="(min-width: 960px) 46vw, 100vw" style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, background: C.bg, border: `1px solid ${C.line}`, borderRadius: 12, padding: "16px 18px", display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <div>
                <p style={{ margin: 0, fontSize: 13, color: C.soft, fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase" }}>{t.hero.feeLabel}</p>
                <p style={{ margin: 0, fontFamily: FD, fontSize: 30, fontWeight: 800, lineHeight: 1.1 }}>{t.hero.feePrice}</p>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: C.muted, maxWidth: 220 }}>{t.hero.feeNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Symptom triage */}
      <section id={t.ids.averias} className="px sec dz" style={{ padding: "88px 32px", background: C.bg2 }}>
        <div style={wrap}>
          <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 24, marginBottom: 36, flexWrap: "wrap" }}>
            <div>
              <p style={kicker(C.y)}>{t.triage.kicker}</p>
              <h2 style={h2}>{t.triage.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 440, color: C.muted }}>{t.triage.intro}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {t.triage.items.map((it, i) => (
              <article key={it.title} style={{ background: C.bg, border: `1px solid ${C.line}`, borderRadius: 12, padding: 26, display: "flex", flexDirection: "column", gap: 12 }}>
                <Icon color={C.y}>{triageIcons[i]}</Icon>
                <h3 style={{ fontFamily: FD, fontSize: 26, fontWeight: 700, margin: 0, lineHeight: 1.1 }}>{it.title}</h3>
                <p style={{ margin: 0, color: C.muted, fontSize: 16 }}>{it.body}</p>
                <a href={tel} {...ext} style={{ marginTop: "auto", fontWeight: 700, color: C.y, minHeight: 44, display: "inline-flex", alignItems: "center" }}>
                  {t.triage.cta}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Prices */}
      <section id={t.ids.precios} className="px sec dz lt" style={{ padding: "88px 32px", background: C.paper, color: C.ink }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 56, alignItems: "start" }}>
          <div>
            <p style={kicker(C.gold)}>{t.prices.kicker}</p>
            <h2 style={{ ...h2, margin: "0 0 18px" }}>{t.prices.title}</h2>
            <p style={{ margin: "0 0 24px", color: "#3D4148" }}>{t.prices.body}</p>
            <a href={wa} {...ext} style={{ ...btn, background: C.ink, color: C.paper, padding: "0 22px", minHeight: 50 }}>
              {t.prices.cta}
            </a>
            <p style={{ margin: "18px 0 0", fontSize: 14, color: "#4A4E55" }}>{t.prices.note}</p>
          </div>
          <div style={{ borderTop: `2px solid ${C.ink}` }}>
            {t.prices.rows.map((r) => (
              <div key={r.name} className="prow" style={{ display: "grid", gridTemplateColumns: "1.2fr 1.4fr auto", gap: 20, padding: "20px 0", borderBottom: "1px solid #CFCBBF", alignItems: "center" }}>
                <strong style={{ fontSize: 18 }}>{r.name}</strong>
                <span className="pdesc" style={{ color: "#4A4E55", fontSize: 15 }}>
                  {r.desc}
                </span>
                <span style={{ fontFamily: FD, fontWeight: 800, fontSize: 24, whiteSpace: "nowrap" }}>{r.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id={t.ids.servicios} className="px sec dz" style={{ padding: "88px 32px", background: C.bg }}>
        <div style={wrap}>
          <p style={kicker(C.y)}>{t.services.kicker}</p>
          <h2 style={{ ...h2, margin: "0 0 36px" }}>{t.services.title}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 1, background: C.line, border: `1px solid ${C.line}`, borderRadius: 12, overflow: "hidden" }}>
            {t.services.items.map((s, i) => (
              <div key={s.title} style={{ background: C.bg, padding: 28 }}>
                <p style={{ margin: "0 0 6px", fontFamily: FD, fontSize: 15, color: C.soft, fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</p>
                <h3 style={{ margin: "0 0 8px", fontFamily: FD, fontSize: 26, fontWeight: 700 }}>{s.title}</h3>
                <p style={{ margin: 0, color: C.muted, fontSize: 16 }}>{s.body}</p>
              </div>
            ))}
          </div>

          {/* Service pages */}
          <h3 style={{ ...kicker(C.y), margin: "48px 0 16px" }}>{u.servicesTitle}</h3>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 16 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={href(s.slug)}
                  className="svc-card"
                  style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", height: "100%", background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 12, overflow: "hidden", textDecoration: "none", color: C.paper }}
                >
                  <span style={{ position: "relative", display: "block", height: 220 }}>
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(min-width: 760px) 600px, 100vw" style={{ objectFit: "cover" }} />
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 8, padding: 26 }}>
                    <span style={{ fontFamily: FD, fontSize: 30, fontWeight: 800, lineHeight: 1.05, textTransform: "uppercase" }}>{s.title}</span>
                    <span style={{ color: C.muted, fontSize: 16 }}>{s.summary}</span>
                    <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, marginTop: 8, flexWrap: "wrap" }}>
                      <span className="svc-more" style={{ fontWeight: 700, color: C.y }}>
                        {u.seeService} →
                      </span>
                      {s.priceFrom && <span style={{ fontFamily: FD, fontWeight: 800, fontSize: 22 }}>{s.priceFrom}</span>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section className="px sec dz" style={{ padding: "0 32px 88px", background: C.bg }}>
        <div style={wrap}>
          <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
            <h2 style={{ ...h2, fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)" }}>{t.gallery.title}</h2>
            <p style={{ margin: 0, color: C.soft, fontSize: 15 }}>{t.gallery.note}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            {t.gallery.items.map((g) => (
              <figure key={g.img} style={{ margin: 0 }}>
                <div style={{ position: "relative", height: 260, borderRadius: 10, overflow: "hidden" }}>
                  <Image src={`/images/demos/${g.img}.webp`} alt={g.alt} fill sizes="(min-width: 1240px) 300px, (min-width: 720px) 50vw, 100vw" style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ marginTop: 8, fontSize: 15, color: C.muted }}>{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantees + process */}
      <section className="px sec dz" style={{ padding: "88px 32px", background: C.bg2 }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
          <div>
            <p style={kicker(C.y)}>{t.why.kicker}</p>
            <h2 style={{ ...h2, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 28px" }}>{t.why.title}</h2>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 18 }}>
              {t.why.items.map((w, i) => (
                <li key={w.title} style={{ display: "flex", gap: 14 }}>
                  <Icon size={26} color={C.y}>{whyIcons[i]}</Icon>
                  <div>
                    <strong style={{ fontSize: 18 }}>{w.title}</strong>
                    <p style={{ margin: "2px 0 0", color: C.muted, fontSize: 16 }}>{w.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p style={kicker(C.y)}>{t.process.kicker}</p>
            <h2 style={{ ...h2, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 28px" }}>{t.process.title}</h2>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 14 }}>
              {t.process.steps.map((s, i) => (
                <li key={s.title} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 16, background: C.bg, border: `1px solid ${C.line}`, borderRadius: 12, padding: 20 }}>
                  <span style={{ fontFamily: FD, fontSize: 40, fontWeight: 800, color: C.y, lineHeight: 1 }}>{i + 1}</span>
                  <div>
                    <strong style={{ fontSize: 18 }}>{s.title}</strong>
                    <p style={{ margin: "2px 0 0", color: C.muted, fontSize: 16 }}>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Reviews lang={lang} business={b} contact={contact} />

      {/* Zones */}
      <section id={t.ids.zonas} className="px sec dz" style={{ padding: "88px 32px", background: C.bg }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 48, alignItems: "center" }}>
          <div>
            <p style={kicker(C.y)}>{t.zones.kicker}</p>
            <h2 style={{ ...h2, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 16px" }}>{t.zones.title}</h2>
            <p style={{ margin: 0, color: C.muted }}>{t.zones.body}</p>
          </div>
          <div style={{ background: C.bg2, border: `1px solid ${C.line}`, borderRadius: 14, padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <Icon size={22} color={C.y}>
                <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </Icon>
              <strong style={{ fontSize: 18 }}>{t.zones.city}</strong>
            </div>
            <p style={{ margin: "0 0 22px", color: C.muted, fontSize: 16 }}>{t.zones.barrios}</p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {t.zones.towns.map((z) => (
                <li key={z} style={{ border: `1px solid ${C.line2}`, borderRadius: 999, padding: "8px 14px", fontSize: 15 }}>
                  {z}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px sec dz" style={{ padding: "0 32px 88px", background: C.bg }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{ ...h2, fontSize: "clamp(2rem, 4vw, 3rem)", margin: "0 0 24px" }}>{t.faq.title}</h2>
          {t.faq.items.map((f, i) => (
            <details key={f.q} open={i === 0} style={{ borderTop: `1px solid ${C.line}`, borderBottom: i === t.faq.items.length - 1 ? `1px solid ${C.line}` : undefined, padding: "18px 0" }}>
              <summary style={{ fontWeight: 700, fontSize: 19, minHeight: 44, display: "flex", alignItems: "center" }}>{f.q}</summary>
              <p style={{ margin: "8px 0 0", color: C.muted }}>{f.a.replace("{phone}", b.phoneDisplay)}</p>
            </details>
          ))}
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.ids.zonas} />

      {/* Contact */}
      <section id={t.ids.contacto} className="px sec dz lt" style={{ padding: "88px 32px", background: C.paper, color: C.ink, borderTop: "1px solid #DDD9CC" }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 56, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, margin: "0 0 16px" }}>
              {t.contact.title1}
              <br />
              {t.contact.title2}
            </h2>
            <p style={{ margin: "0 0 24px", color: "#3D4148" }}>{t.contact.body}</p>
            <a href={tel} {...ext} style={{ display: "block", fontFamily: FD, fontWeight: 800, fontSize: 44, lineHeight: 1.1, textDecoration: "none", marginBottom: 14 }}>
              {b.phoneDisplay}
            </a>
            <a href={wa} {...ext} style={{ ...btn, background: C.wa, color: "#111316", padding: "0 22px", minHeight: 52 }}>
              <ChatIcon />
              {t.contact.wa}
            </a>
            <p style={{ margin: "22px 0 0", fontSize: 15, color: "#3D4148" }}>{t.contact.address}</p>
          </div>
          <QuoteForm
            copy={t.contact.form}
            whatsapp={wa}
            styles={{
              form: { background: "#FFFFFF", border: "1px solid #DDD9CC", borderRadius: 14, padding: 28, display: "grid", gap: 16, minWidth: 0 },
              title: { margin: 0, fontFamily: FD, fontSize: 28, fontWeight: 800, textTransform: "uppercase" },
              label: { display: "grid", gap: 6, fontWeight: 600, fontSize: 15 },
              field: { font: "inherit", fontWeight: 400, minHeight: 48, padding: "0 14px", border: "1px solid #8A8E95", borderRadius: 8, background: "#FFFFFF", color: C.ink, width: "100%" },
              button: { font: "inherit", fontWeight: 700, fontSize: 18, minHeight: 54, border: 0, borderRadius: 10, background: C.ink, color: C.y, cursor: "pointer" },
              privacy: { margin: 0, fontSize: 13, color: "#4A4E55" },
            }}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="px" style={{ padding: "40px 32px 32px", background: C.bg3, color: C.soft, fontSize: 14 }}>
        <div style={{ ...wrap, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20 }}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <Logo variant="full" size={36} tone="dark" />
            </div>
            <p style={{ margin: "0 0 4px", color: C.paper, fontWeight: 700 }}>{t.footer.line1}</p>
            <p style={{ margin: 0 }}>{t.footer.line2}</p>
            <p style={{ margin: "4px 0 0" }}>
              © {b.name} · {u.rights}
            </p>
          </div>
          <ul aria-label={t.footer.legalLabel} style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "6px 18px" }}>
            {t.footer.legal.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 20, display: "flex", gap: 8, padding: "10px 12px", background: C.bg, borderTop: `1px solid ${C.line}` }}>
        <a href={tel} {...ext} style={{ ...btn, flex: 1, gap: 8, minHeight: 52, background: C.y, color: C.onY, fontSize: 17 }}>
          <PhoneIcon />
          {t.mbarCall} {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
