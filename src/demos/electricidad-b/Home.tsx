import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import type { DemoBrand, DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--eb-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--eb-mono" });

/* Palette of "Ficha técnica", built from the business's brand: primary for accents, secondary for accents on the dark ink. */
const mix = (a: string, b: string, pct: number) => `color-mix(in srgb, ${a} ${pct}%, ${b})`;
function palette(brand: DemoBrand) {
  return {
    paper: brand.paper,
    paper2: mix(brand.ink, brand.paper, 6),
    ink: brand.ink,
    accent: brand.primary,
    onAccent: brand.onPrimary,
    soft: brand.secondary,
    wa: "#0E7A3E",
    line: mix(brand.ink, brand.paper, 18),
    line2: mix(brand.ink, brand.paper, 9),
    text2: "#3E4A53",
    mute: "#56616A",
    mute2: "#4A555E",
    dkText: "#D3D7DA",
    dkMute: "#C2C8CC",
    dkLine: mix(brand.ink, "#fff", 78),
  };
}
type Palette = ReturnType<typeof palette>;
const FM = "var(--eb-mono), 'IBM Plex Mono', monospace";

const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto" };
const kicker = (color: string): CSSProperties => ({ margin: "0 0 10px", fontFamily: FM, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color, fontWeight: 600 });
const h2: CSSProperties = { margin: 0, fontSize: "clamp(1.9rem, 3.6vw, 2.8rem)", lineHeight: 1.1, fontWeight: 700, letterSpacing: "-.02em" };
const h2s: CSSProperties = { ...h2, fontSize: "clamp(1.7rem, 3vw, 2.3rem)", lineHeight: 1.15, margin: "0 0 20px" };
const monoSm = (color: string): CSSProperties => ({ margin: 0, fontFamily: FM, fontSize: 13, color });
const btn: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, textDecoration: "none", fontWeight: 600, fontSize: 17, padding: "0 26px", minHeight: 54, borderRadius: 6 };

const css = (C: Palette) => `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-electricidad-b .hdr-nav{display:none !important} }
.demo-electricidad-b .dz a{color:${C.ink}}
.demo-electricidad-b .dz a:hover{color:${C.accent}}
.demo-electricidad-b .dk a{color:${C.paper}}
.demo-electricidad-b .dk a:hover{color:${C.soft}}
.demo-electricidad-b details summary{cursor:pointer;list-style:none}
.demo-electricidad-b details summary::-webkit-details-marker{display:none}
.demo-electricidad-b .svc-card:hover{border-color:${C.ink} !important}
@media (max-width: 960px){
  .demo-electricidad-b .g2{grid-template-columns:1fr !important}
  .demo-electricidad-b .trow{grid-template-columns:1fr 1fr !important}
  .demo-electricidad-b .trow .tc-wide{grid-column:1 / -1 !important}
  .demo-electricidad-b .thead{display:none !important}
}
@media (max-width: 720px){
  .demo-electricidad-b .hide-m{display:none !important}
  .demo-electricidad-b .sec{padding-top:56px !important;padding-bottom:56px !important}
  .demo-electricidad-b .px{padding-left:16px !important;padding-right:16px !important}
  .demo-electricidad-b .stack-m{flex-direction:column !important;align-items:stretch !important}
  .demo-electricidad-b .lrow{grid-template-columns:1fr !important;gap:2px !important}
  .demo-electricidad-b .band{height:240px !important}
  .demo-electricidad-b .hdr-tel{padding:0 12px !important}
}
@media (min-width: 768px){ .demo-electricidad-b .mbar{display:none !important} }
/* Phones: a tighter ES/EN/PT switch (and a smaller logo for the longest names) so they never touch. */
@media (max-width: 480px){ .demo-electricidad-b nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} .demo-electricidad-b .hdr-logo[data-l="es"]{zoom:0.92} }
`;

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

const Icon = ({ children, stroke }: { children: ReactNode; stroke: string }) => (
  <svg aria-hidden="true" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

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
      className={`demo-electricidad-b ${sans.variable} ${mono.variable}`}
      style={{ fontFamily: "var(--eb-sans), 'IBM Plex Sans', system-ui, sans-serif", color: C.ink, background: C.paper, width: "100%", fontSize: 17, lineHeight: 1.6 }}
    >
      <style>{css(C)}</style>

      {/* Credential bar */}
      <div className="px" style={{ borderBottom: `1px solid ${C.line}`, padding: "0 32px", background: C.paper2 }}>
        <div style={{ ...wrap, display: "flex", flexWrap: "wrap", gap: "4px 28px", justifyContent: "space-between", padding: "8px 0", fontFamily: FM, fontSize: 12.5, color: C.text2, letterSpacing: ".02em" }}>
          {t.credentials.map((c, i) => (
            <span key={c} className={i > 0 ? "hide-m" : undefined}>
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className="px dz" style={{ padding: "0 32px", background: C.paper, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ ...wrap, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 76 }}>
          <a href={`#${t.ids.inicio}`} className="hdr-logo" data-l={lang} style={{ display: "flex", alignItems: "center", textDecoration: "none", minWidth: 0 }}>
            <Logo variant="full" size={38} />
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 26, fontSize: 15, fontWeight: 500 }}>
            {t.nav.map((n) => (
              <a key={n.href} href={n.href} style={{ textDecoration: "none" }}>
                {n.label}
              </a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a
              className="hdr-tel"
              href={tel} {...ext}
              aria-label={`${t.callAria} ${b.phoneDisplay}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, border: `1.5px solid ${C.ink}`, borderRadius: 6, padding: "0 16px", minHeight: 46, textDecoration: "none", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap" }}
            >
              <PhoneIcon size={17} />
              <span className="hide-m">{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id={t.ids.inicio} className="px sec dz" style={{ padding: "72px 32px 64px" }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 56, alignItems: "start" }}>
          <div>
            <p style={{ ...kicker(C.accent), margin: "0 0 18px" }}>{t.hero.kicker}</p>
            <h1 style={{ margin: "0 0 22px", fontSize: "clamp(2.3rem, 4.8vw, 4rem)", lineHeight: 1.06, fontWeight: 700, letterSpacing: "-.025em" }}>{t.hero.title}</h1>
            <p style={{ margin: "0 0 30px", fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)", color: C.text2, maxWidth: 580 }}>{t.hero.lead}</p>
            <div className="stack-m" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 22 }}>
              <a href={tel} {...ext} style={{ ...btn, background: C.accent, color: C.onAccent }}>
                <PhoneIcon size={19} />
                {t.hero.callTo} {b.phoneDisplay}
              </a>
              <a href={wa} {...ext} style={{ ...btn, background: C.wa, color: "#FFFFFF" }}>
                <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
                </svg>
                {t.hero.whatsapp}
              </a>
            </div>
            <a href={`#${t.ids.contacto}`} style={{ fontWeight: 600, fontSize: 16, minHeight: 44, display: "inline-flex", alignItems: "center" }}>
              {t.hero.written}
            </a>
          </div>

          {/* Company profile card */}
          <aside aria-label={t.ledger.label} style={{ background: "#FFFFFF", border: `1px solid ${C.line}`, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderBottom: `1px solid ${C.line}`, background: C.ink, color: C.paper, fontFamily: FM, fontSize: 12.5, letterSpacing: ".06em", textTransform: "uppercase" }}>
              <span>{t.ledger.label}</span>
              <span>{t.ledger.city}</span>
            </div>
            <dl style={{ margin: 0 }}>
              {t.ledger.rows.map((r, i) => (
                <div key={r.label} className="lrow" style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 16, padding: "14px 20px", borderBottom: i < t.ledger.rows.length - 1 ? `1px solid ${C.line2}` : undefined }}>
                  <dt style={{ fontFamily: FM, fontSize: 13, color: C.mute }}>{r.label}</dt>
                  <dd style={{ margin: 0, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                    {i === t.ledger.rows.length - 1 && (
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill={C.accent} style={{ flex: "none" }}>
                        <path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4-5.7-5 7.5-.6z" />
                      </svg>
                    )}
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p style={{ margin: 0, padding: "12px 20px", background: C.paper2, fontFamily: FM, fontSize: 12, color: C.mute2 }}>{t.ledger.note}</p>
          </aside>
        </div>
      </section>

      {/* Photo band */}
      <section className="px" style={{ padding: "0 32px" }}>
        <figure style={{ ...wrap, position: "relative" }}>
          <div className="band" style={{ position: "relative", height: 420, borderRadius: 8, overflow: "hidden" }}>
            <Image src={`/images/demos/ele-${mk}-b-panel-test.webp`} alt={t.band.alt} fill preload sizes="(min-width: 1240px) 1240px, 100vw" style={{ objectFit: "cover" }} />
          </div>
          <figcaption style={{ marginTop: 10, fontFamily: FM, fontSize: 13, color: C.mute2 }}>{t.band.caption}</figcaption>
        </figure>
      </section>

      {/* Reviews (shared add-on, replaces the design's sample reviews) */}
      <div style={{ marginTop: 88 }}>
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Certificates table */}
      <section id={t.ids.certificados} className="px sec dz" style={{ padding: "88px 32px", background: "#FFFFFF", borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}` }}>
        <div style={wrap}>
          <p style={kicker(C.accent)}>{t.certs.kicker}</p>
          <h2 style={{ ...h2, margin: "0 0 12px" }}>{t.certs.title}</h2>
          <p style={{ margin: "0 0 36px", color: C.text2, maxWidth: 680 }}>{t.certs.intro}</p>
          <div role="table" aria-label={t.certs.tableLabel} style={{ borderTop: `2px solid ${C.ink}` }}>
            <div className="thead trow" role="row" style={{ display: "grid", gridTemplateColumns: "1.1fr 1.6fr 1.4fr 140px", gap: 20, padding: "12px 0", borderBottom: `1px solid ${C.line}`, fontFamily: FM, fontSize: 12.5, color: C.mute, textTransform: "uppercase", letterSpacing: ".06em" }}>
              {t.certs.head.map((h) => (
                <span key={h} role="columnheader">
                  {h}
                </span>
              ))}
            </div>
            {t.certs.rows.map((r) => (
              <div key={r.name} className="trow" role="row" style={{ display: "grid", gridTemplateColumns: "1.1fr 1.6fr 1.4fr 140px", gap: 20, padding: "22px 0", borderBottom: `1px solid ${C.line}`, alignItems: "baseline" }}>
                <strong className="tc-wide" role="cell" style={{ fontSize: 18 }}>
                  {r.name}
                </strong>
                <span className="tc-wide" role="cell" style={{ color: C.text2, fontSize: 16 }}>
                  {r.when}
                </span>
                <span role="cell" style={{ fontSize: 16 }}>
                  {r.get}
                </span>
                <span role="cell" style={{ fontFamily: FM, fontWeight: 600, fontSize: 16 }}>
                  {r.price}
                </span>
              </div>
            ))}
          </div>
          <p style={{ margin: "18px 0 0", fontFamily: FM, fontSize: 12.5, color: C.mute2 }}>{t.certs.note}</p>
        </div>
      </section>

      {/* Installations */}
      <section id={t.ids.instalaciones} className="px sec dz" style={{ padding: "88px 32px" }}>
        <div style={wrap}>
          <p style={kicker(C.accent)}>{t.installs.kicker}</p>
          <h2 style={{ ...h2, margin: "0 0 36px" }}>{t.installs.title}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 20 }}>
            {t.installs.photo.map((p) => (
              <article key={p.title} style={{ background: "#FFFFFF", border: `1px solid ${C.line}`, borderRadius: 8, overflow: "hidden" }}>
                <div style={{ position: "relative", height: 200 }}>
                  <Image src={`/images/demos/${p.img}.webp`} alt={p.alt} fill sizes="(min-width: 1240px) 400px, (min-width: 760px) 50vw, 100vw" style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: 22 }}>
                  <h3 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 600 }}>{p.title}</h3>
                  <p style={{ margin: "0 0 12px", color: C.text2, fontSize: 16 }}>{p.body}</p>
                  <p style={monoSm(C.mute)}>{p.ref}</p>
                </div>
              </article>
            ))}
            <article className="dk" style={{ background: C.ink, color: C.paper, borderRadius: 8, padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              <Icon stroke={C.soft}>
                <rect x="5" y="2" width="10" height="20" rx="2" />
                <path d="M15 8h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-2-2M10 7l-2 4h4l-2 4" />
              </Icon>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{t.installs.ev.title}</h3>
              <p style={{ margin: 0, color: C.dkText, fontSize: 16 }}>{t.installs.ev.body}</p>
              <p style={{ ...monoSm(C.dkMute), marginTop: "auto" }}>{t.installs.ev.ref}</p>
            </article>
            <article style={{ background: C.paper2, border: `1px solid ${C.line}`, borderRadius: 8, padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              <Icon stroke={C.accent}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </Icon>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{t.installs.solar.title}</h3>
              <p style={{ margin: 0, color: C.text2, fontSize: 16 }}>{t.installs.solar.body}</p>
              <p style={{ ...monoSm(C.mute), marginTop: "auto" }}>{t.installs.solar.ref}</p>
            </article>
            <article style={{ background: C.paper2, border: `1px solid ${C.line}`, borderRadius: 8, padding: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              <Icon stroke={C.accent}>
                <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
              </Icon>
              <h3 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{t.installs.faults.title}</h3>
              <p style={{ margin: 0, color: C.text2, fontSize: 16 }}>{t.installs.faults.body}</p>
              <a href={tel} {...ext} style={{ marginTop: "auto", fontWeight: 600, minHeight: 44, display: "inline-flex", alignItems: "center" }}>
                {t.installs.faults.cta}
              </a>
            </article>
          </div>

          {/* Service pages */}
          <div style={{ marginTop: 64 }}>
            <p style={kicker(C.accent)}>{t.pages.kicker}</p>
            <h3 style={{ ...h2s, fontSize: "clamp(1.5rem, 2.6vw, 2rem)" }}>{t.pages.title}</h3>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 20 }}>
              {copy.services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={href(s.slug)}
                    className="svc-card"
                    style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", height: "100%", background: "#FFFFFF", border: `1px solid ${C.line}`, borderRadius: 8, overflow: "hidden", textDecoration: "none", color: C.ink }}
                  >
                    <span style={{ position: "relative", display: "block", height: 220 }}>
                      <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(min-width: 900px) 600px, 100vw" style={{ objectFit: "cover" }} />
                    </span>
                    <span style={{ display: "flex", flexDirection: "column", gap: 8, padding: 24 }}>
                      <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-.01em" }}>{s.title}</span>
                      <span style={{ color: C.text2, fontSize: 16 }}>{s.summary}</span>
                      <span style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap", alignItems: "baseline", marginTop: 8, paddingTop: 12, borderTop: `1px solid ${C.line2}` }}>
                        <span style={{ fontWeight: 600, color: C.accent }}>{u.seeService} →</span>
                        {s.priceFrom && <span style={{ fontFamily: FM, fontWeight: 600, fontSize: 15 }}>{s.priceFrom}</span>}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id={t.ids.proceso} className="px sec dk" style={{ padding: "88px 32px", background: C.ink, color: C.paper }}>
        <div style={wrap}>
          <p style={kicker(C.soft)}>{t.process.kicker}</p>
          <h2 style={{ ...h2, margin: "0 0 40px" }}>{t.process.title}</h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 0, borderTop: `1px solid ${C.dkLine}` }}>
            {t.process.steps.map((s, i) => (
              <li key={s.title} style={{ padding: "26px 24px 26px 0", borderBottom: `1px solid ${C.dkLine}` }}>
                <p style={{ margin: "0 0 14px", fontFamily: FM, fontSize: 14, color: C.soft }}>{String(i + 1).padStart(2, "0")}</p>
                <h3 style={{ margin: "0 0 8px", fontSize: 20, fontWeight: 600 }}>{s.title}</h3>
                <p style={{ margin: "0 0 14px", color: C.dkText, fontSize: 16 }}>{s.body}</p>
                <p style={monoSm(C.dkMute)}>{s.get}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery */}
      <section className="px sec dz" style={{ padding: "88px 32px" }}>
        <div style={wrap}>
          <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
            <h2 style={h2}>{t.gallery.title}</h2>
            <p style={monoSm(C.mute2)}>{t.gallery.note}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {t.gallery.items.map((g) => (
              <figure key={g.img} style={{ margin: 0 }}>
                <div style={{ position: "relative", height: 280, borderRadius: 8, overflow: "hidden" }}>
                  <Image src={`/images/demos/${g.img}.webp`} alt={g.alt} fill sizes="(min-width: 1240px) 400px, (min-width: 720px) 50vw, 100vw" style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ marginTop: 10, fontSize: 15 }}>
                  <strong>{g.title}</strong> <span style={{ color: C.mute2 }}>· {g.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent band */}
      <section className="px dz" style={{ padding: "0 32px" }}>
        <div className="stack-m" style={{ ...wrap, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 20, flexWrap: "wrap", border: `1.5px solid ${C.ink}`, borderRadius: 8, padding: "26px 28px", background: "#FFFFFF" }}>
          <div>
            <h2 style={{ margin: "0 0 4px", fontSize: 24, fontWeight: 700 }}>{t.urgent.title}</h2>
            <p style={{ margin: 0, color: C.text2 }}>{t.urgent.body}</p>
          </div>
          <a href={tel} {...ext} style={{ ...btn, background: C.accent, color: C.onAccent }}>
            {t.hero.callTo} {b.phoneDisplay}
          </a>
        </div>
      </section>

      {/* Zones + FAQ */}
      <section id={t.ids.zonas} className="px sec dz" style={{ padding: "88px 32px" }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64, alignItems: "start" }}>
          <div>
            <p style={kicker(C.accent)}>{t.zones.kicker}</p>
            <h2 style={h2s}>{t.zones.title}</h2>
            <dl style={{ margin: 0, borderTop: `1px solid ${C.ink}` }}>
              {t.zones.groups.map((g) => (
                <div key={g.label} style={{ padding: "14px 0", borderBottom: `1px solid ${C.line}` }}>
                  <dt style={{ fontFamily: FM, fontSize: 13, color: C.mute }}>{g.label}</dt>
                  <dd style={{ margin: "4px 0 0" }}>{g.value}</dd>
                </div>
              ))}
            </dl>
            <p style={{ margin: "14px 0 0", fontSize: 15, color: C.text2 }}>{t.zones.other}</p>
          </div>
          <div>
            <p style={kicker(C.accent)}>{t.faq.kicker}</p>
            <h2 style={h2s}>{t.faq.title}</h2>
            <div style={{ borderTop: `1px solid ${C.ink}` }}>
              {t.faq.items.map((f, i) => (
                <details key={f.q} open={i === 0} style={{ borderBottom: `1px solid ${C.line}`, padding: "14px 0" }}>
                  <summary style={{ fontWeight: 600, fontSize: 18, minHeight: 44, display: "flex", alignItems: "center" }}>{f.q}</summary>
                  <p style={{ margin: "6px 0 0", color: C.text2 }}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div style={{ borderTop: `1px solid ${C.line}` }}>
        <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.ids.zonas} />
      </div>

      {/* Contact */}
      <section id={t.ids.contacto} className="px sec dz" style={{ padding: "88px 32px", background: "#FFFFFF", borderTop: `1px solid ${C.line}` }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 64, alignItems: "start" }}>
          <div>
            <p style={kicker(C.accent)}>{t.contact.kicker}</p>
            <h2 style={{ ...h2, margin: "0 0 16px" }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 26px", color: C.text2 }}>{t.contact.body}</p>
            <dl style={{ margin: 0, borderTop: `1px solid ${C.ink}` }}>
              {[
                { k: t.contact.rows.phone, v: <a href={tel} {...ext} style={{ fontWeight: 600 }}>{b.phoneDisplay}</a> },
                { k: t.contact.rows.whatsapp, v: <a href={wa} {...ext} style={{ fontWeight: 600 }}>{t.contact.rows.waAction}</a> },
                { k: t.contact.rows.hours, v: t.contact.rows.hoursValue },
                { k: t.contact.rows.address, v: t.contact.rows.addressValue },
              ].map((r) => (
                <div key={r.k} className="lrow" style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 16, padding: "14px 0", borderBottom: `1px solid ${C.line}` }}>
                  <dt style={{ fontFamily: FM, fontSize: 13, color: C.mute }}>{r.k}</dt>
                  <dd style={{ margin: 0 }}>{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <QuoteForm
            copy={t.contact.form}
            whatsapp={wa}
            rows={5}
            styles={{
              form: { display: "grid", gap: 18, background: C.paper, border: `1px solid ${C.line}`, borderRadius: 8, padding: 30, minWidth: 0 },
              label: { display: "grid", gap: 6, fontWeight: 600, fontSize: 15 },
              field: { font: "inherit", fontWeight: 400, minHeight: 48, padding: "0 14px", border: "1px solid #7C858C", borderRadius: 6, background: "#FFFFFF", color: C.ink, width: "100%" },
              button: { font: "inherit", fontWeight: 600, fontSize: 17, minHeight: 54, border: 0, borderRadius: 6, background: C.ink, color: C.paper, cursor: "pointer" },
              privacy: { margin: 0, fontSize: 13, color: C.mute2 },
            }}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="px dk" style={{ padding: "40px 32px 32px", background: C.ink, color: C.dkMute, fontSize: 14 }}>
        <div style={{ ...wrap, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20 }}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <Logo variant="full" size={34} tone="dark" />
            </div>
            <p style={{ margin: "0 0 4px", color: C.paper, fontWeight: 600 }}>{t.footer.line1}</p>
            <p style={{ margin: 0, fontFamily: FM, fontSize: 12.5 }}>{t.footer.line2}</p>
            <p style={{ margin: "4px 0 0", fontFamily: FM, fontSize: 12.5 }}>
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
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 20, display: "flex", gap: 8, padding: "10px 12px", background: C.paper, borderTop: `1px solid ${C.line}` }}>
        <a href={tel} {...ext} style={{ ...btn, flex: 1, gap: 8, padding: 0, minHeight: 52, background: C.accent, color: C.onAccent }}>
          <PhoneIcon />
          {t.mbarCall} {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
