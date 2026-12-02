import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import { demoLocale, type DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--fb-grot" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--fb-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--fb-mono" });

// Colors come from the business's brand (set as CSS variables on the root), so each language shows its own palette.
const INK = "var(--fb-ink)";
const FOREST = "var(--fb-s)";
const GREEN = "var(--fb-p)";
const ON = "var(--fb-op)";
const MINT = "color-mix(in srgb, var(--fb-p) 40%, #fff)";
const TINT = "color-mix(in srgb, var(--fb-p) 10%, #fff)";
const DEEP = "color-mix(in srgb, var(--fb-p) 70%, #000)";
const SAND = "color-mix(in srgb, var(--fb-paper) 90%, var(--fb-ink))";
const PAPER = "var(--fb-paper)";
const LINE = "#D9D1C0";
const BODY = "#46514A";
const MUTED = "#59635C";

const css = `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-fontaneria-b .hdr-nav{display:none !important} }
.demo-fontaneria-b .fb-grot{font-family:var(--fb-grot),'Space Grotesk',sans-serif}
.demo-fontaneria-b .fb-mono{font-family:var(--fb-mono),'IBM Plex Mono',monospace}
.demo-fontaneria-b .fb-link{text-decoration:none;color:${INK}}
.demo-fontaneria-b .fb-link:hover{color:${GREEN}}
.demo-fontaneria-b .fb-card:hover{border-color:${INK} !important}
.demo-fontaneria-b details summary{cursor:pointer;list-style:none}
.demo-fontaneria-b details summary::-webkit-details-marker{display:none}
.demo-fontaneria-b details[open] .chev{transform:rotate(180deg)}
.demo-fontaneria-b .mbar{display:none}
@media (max-width: 767px){ .demo-fontaneria-b .mbar{display:flex !important} }
.demo-fontaneria-b .show-m{display:none}
@media (max-width: 720px){
  .demo-fontaneria-b .hide-m{display:none !important}
  .demo-fontaneria-b .stack-m{grid-template-columns:minmax(0,1fr) !important}
  .demo-fontaneria-b select{max-width:100%}
  .demo-fontaneria-b .pad-m{padding-left:16px !important;padding-right:16px !important}
  .demo-fontaneria-b .sec-m{padding-top:52px !important;padding-bottom:52px !important}
  .demo-fontaneria-b .hero-m{padding-top:32px !important;padding-bottom:44px !important}
  .demo-fontaneria-b .row-m{grid-template-columns:44px 1fr !important}
  .demo-fontaneria-b .row-m .rowtxt{grid-column:2 !important}
  .demo-fontaneria-b .price-m{grid-template-columns:1fr auto !important}
  .demo-fontaneria-b .price-m .fb-mono{white-space:normal !important}
  .demo-fontaneria-b .price-m .incl{display:none !important}
  .demo-fontaneria-b .full-m{width:100% !important;justify-content:center !important}
  .demo-fontaneria-b .rot-m{transform:none !important}
  .demo-fontaneria-b .mbar{display:flex}
  .demo-fontaneria-b .show-m{display:inline-flex}
}
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-fontaneria-b nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

const wrap = (padding: string, extra?: CSSProperties): CSSProperties => ({ maxWidth: 1200, margin: "0 auto", padding, ...extra });
const kicker = (color = GREEN): CSSProperties => ({ margin: "0 0 10px", fontSize: 13, color, fontWeight: 600, textTransform: "uppercase" });
const h2: CSSProperties = { fontWeight: 700, fontSize: "clamp(30px, 3.6vw, 44px)", lineHeight: 1.08, letterSpacing: "-.03em", margin: 0 };
const h2s: CSSProperties = { ...h2, fontSize: "clamp(28px, 3vw, 38px)", lineHeight: 1.1, margin: "0 0 20px" };

const Svg = ({ size = 20, children, style }: { size?: number; children: ReactNode; style?: CSSProperties }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {children}
  </svg>
);
const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <Svg size={size}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Svg>
);
const WaIcon = () => (
  <Svg>
    <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8.1 19.8L3 21z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
  </Svg>
);

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const tel = contact.call;
  const wa = contact.whatsapp;
  const vars = { "--fb-p": brand.primary, "--fb-op": brand.onPrimary, "--fb-s": brand.secondary, "--fb-ink": brand.ink, "--fb-paper": brand.paper } as CSSProperties;
  const rating = b.rating.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1 });
  const around = b.areas.filter((a) => a !== b.city);
  const row: CSSProperties = { display: "flex", justifyContent: "space-between", gap: 12, padding: "6px 0" };

  return (
    <div
      className={`demo-fontaneria-b ${grotesk.variable} ${plexSans.variable} ${plexMono.variable}`}
      style={{ ...vars, fontFamily: "var(--fb-sans), 'IBM Plex Sans', system-ui, sans-serif", color: INK, background: PAPER, fontSize: 17, lineHeight: 1.6, width: "100%" }}
    >
      <style>{css}</style>

      {/* Header */}
      <header style={{ borderBottom: `1px solid ${LINE}`, background: PAPER }}>
        <div className="pad-m" style={wrap("16px 32px", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 })}>
          <a href="#inicio" className="fb-link" style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
            <span className="hide-m" style={{ display: "inline-flex" }}><Logo variant="full" size={38} /></span>
            <span className="show-m"><Logo variant="full" size={28} /></span>
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 24, fontSize: 15, fontWeight: 500 }}>
            {t.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="fb-link">{n.label}</a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} target="_blank" rel="noopener" aria-label={`${t.callAria} ${b.phoneDisplay}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 14px", borderRadius: 6, background: INK, color: PAPER, textDecoration: "none", fontWeight: 600, fontSize: 15, whiteSpace: "nowrap" }}>
              <PhoneIcon size={17} />
              <span className="hide-m">{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero with receipt */}
      <section id="inicio">
        <div className="pad-m hero-m stack-m" style={wrap("72px 32px 88px", { display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 56, alignItems: "center" })}>
          <div style={{ minWidth: 0 }}>
            <p className="fb-mono" style={{ margin: "0 0 18px", fontSize: 13, color: GREEN, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase" }}>{t.hero.kicker}</p>
            <h1 className="fb-grot" style={{ fontWeight: 700, fontSize: "clamp(38px, 5.4vw, 68px)", lineHeight: 1.02, letterSpacing: "-.035em", margin: "0 0 22px" }}>{t.hero.title}</h1>
            <p style={{ margin: "0 0 30px", fontSize: "clamp(17px, 1.5vw, 19px)", color: BODY, maxWidth: 540 }}>{t.hero.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 34 }}>
              <a className="full-m" href={tel} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 26px", borderRadius: 8, background: GREEN, color: ON, textDecoration: "none", fontWeight: 600, fontSize: 18 }}>
                <PhoneIcon />
                {t.hero.call} {b.phoneDisplay}
              </a>
              <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 56, padding: "0 24px", borderRadius: 8, border: `1.5px solid ${INK}`, color: INK, textDecoration: "none", fontWeight: 600, fontSize: 18 }}>
                <WaIcon />
                {t.hero.wa}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "18px 28px", paddingTop: 22, borderTop: `1px solid ${LINE}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span className="fb-grot" style={{ fontWeight: 700, fontSize: 44, lineHeight: 1, letterSpacing: "-.03em" }}>{rating}</span>
                <span style={{ fontSize: 14, lineHeight: 1.35 }}>
                  <span style={{ color: "#9A6700", letterSpacing: 1 }} aria-hidden="true">★★★★★</span>
                  <br />
                  <strong>{b.reviews} {u.reviewsOnGoogle}</strong>
                </span>
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.35 }}>
                <strong className="fb-grot" style={{ fontSize: 22, display: "block" }}>{t.hero.yearsValue}</strong>
                {t.hero.yearsLabel}
              </div>
              <div style={{ fontSize: 14, lineHeight: 1.35 }}>
                <strong className="fb-grot" style={{ fontSize: 22, display: "block" }}>{t.hero.invoiceValue}</strong>
                {t.hero.invoiceLabel}
              </div>
            </div>
          </div>

          {/* Receipt */}
          <div style={{ position: "relative", minWidth: 0 }}>
            <div className="rot-m fb-mono" style={{ background: "#FFFFFF", borderRadius: 4, padding: "28px 28px 24px", boxShadow: `0 1px 0 ${LINE}, 0 24px 48px rgba(31,42,36,.12)`, fontSize: 14, transform: "rotate(-1.2deg)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 14 }}>
                <span style={{ fontWeight: 600, textTransform: "uppercase" }}>{t.receipt.label}</span>
                <span style={{ color: MUTED }}>{t.receipt.number}</span>
              </div>
              <p style={{ margin: "0 0 16px", fontFamily: "var(--fb-sans), sans-serif", fontSize: 16, fontWeight: 600 }}>{t.receipt.job}</p>
              <div style={{ borderTop: "1px dashed #B9B2A3", paddingTop: 10 }}>
                {t.receipt.lines.map(([k, v]) => (
                  <div key={k} style={row}><span>{k}</span><span style={{ whiteSpace: "nowrap" }}>{v}</span></div>
                ))}
              </div>
              <div style={{ borderTop: "1px dashed #B9B2A3", marginTop: 8, paddingTop: 10 }}>
                {t.receipt.totals.map(([k, v]) => (
                  <div key={k} style={{ ...row, padding: "4px 0", color: MUTED }}><span>{k}</span><span>{v}</span></div>
                ))}
                <div style={{ ...row, padding: "10px 0 0", fontSize: 20, fontWeight: 600 }}><span>{t.receipt.total[0]}</span><span>{t.receipt.total[1]}</span></div>
              </div>
              <p style={{ margin: "16px 0 0", padding: 12, background: TINT, borderRadius: 4, fontFamily: "var(--fb-sans), sans-serif", fontSize: 14, color: DEEP, lineHeight: 1.45 }}>{t.receipt.note}</p>
            </div>
            <span className="fb-mono" style={{ position: "absolute", top: -14, right: 18, background: GREEN, color: ON, fontSize: 12, fontWeight: 600, letterSpacing: ".06em", padding: "6px 10px", borderRadius: 4, transform: "rotate(3deg)", textTransform: "uppercase" }}>{t.receipt.stamp}</span>
          </div>
        </div>
      </section>

      {/* Commitments ledger */}
      <section id="compromisos" style={{ background: "#FFFFFF", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 48 }}>
            <div>
              <p className="fb-mono" style={kicker()}>{t.commitments.kicker}</p>
              <h2 className="fb-grot" style={{ ...h2, margin: "0 0 16px" }}>{t.commitments.title}</h2>
              <p style={{ margin: 0, color: BODY }}>{t.commitments.lead}</p>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {t.commitments.items.map((c, i) => (
                <li key={c.title} className="row-m" style={{ display: "grid", gridTemplateColumns: "56px 1fr 1.2fr", gap: "8px 20px", padding: "20px 0", borderTop: `1px solid ${i === 0 ? INK : LINE}`, borderBottom: i === t.commitments.items.length - 1 ? `1px solid ${LINE}` : undefined }}>
                  <span className="fb-mono" style={{ fontSize: 14, color: GREEN, fontWeight: 600, paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
                  <strong className="fb-grot" style={{ fontSize: 20, letterSpacing: "-.01em" }}>{c.title}</strong>
                  <span className="rowtxt" style={{ color: BODY, fontSize: 16 }}>{c.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews (shared add-on) */}
      <div id="opiniones">
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Price list */}
      <section id="tarifas" style={{ background: FOREST, color: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 32 }}>
            <div>
              <p className="fb-mono" style={kicker(MINT)}>{t.prices.kicker}</p>
              <h2 className="fb-grot" style={h2}>{t.prices.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 380, fontSize: 15, color: "#C9CFC9" }}>{t.prices.note}</p>
          </div>
          <div role="table" aria-label={t.prices.tableLabel} style={{ borderTop: "1px solid #4A564E" }}>
            {t.prices.rows.map((r) => (
              <div key={r.title} className="price-m" role="row" style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr minmax(140px, max-content)", gap: 20, padding: "22px 0", borderBottom: "1px solid #4A564E", alignItems: "baseline" }}>
                <span role="cell" className="fb-grot" style={{ fontWeight: 600, fontSize: 20 }}>{r.title}</span>
                <span role="cell" className="incl" style={{ color: "#C9CFC9", fontSize: 15 }}>{r.incl}</span>
                <span role="cell" className="fb-mono" style={{ fontSize: 17, textAlign: "right", whiteSpace: "nowrap" }}>{r.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services (extra pages) */}
      <section id="servicios" style={{ background: "#FFFFFF", borderBottom: `1px solid ${LINE}` }}>
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 32 }}>
            <div>
              <p className="fb-mono" style={kicker()}>{t.services.kicker}</p>
              <h2 className="fb-grot" style={h2}>{t.services.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 380, fontSize: 15, color: BODY }}>{t.services.lead}</p>
          </div>
          <ul className="stack-m" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
            {copy.services.map((s) => (
              <li key={s.slug} style={{ minWidth: 0 }}>
                <Link href={href(s.slug)} className="fb-card" style={{ display: "grid", gap: 0, height: "100%", background: PAPER, border: `1px solid ${LINE}`, borderRadius: 8, overflow: "hidden", textDecoration: "none", color: INK }}>
                  <span style={{ position: "relative", display: "block", aspectRatio: "16 / 9" }}>
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(max-width: 720px) 100vw, 580px" style={{ objectFit: "cover" }} />
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 8, padding: 26 }}>
                    <strong className="fb-grot" style={{ fontSize: 24, lineHeight: 1.15, letterSpacing: "-.02em" }}>{s.title}</strong>
                    <span style={{ color: BODY, fontSize: 16 }}>{s.summary}</span>
                    <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, marginTop: 8, paddingTop: 12, borderTop: "1px dashed #B9B2A3", fontWeight: 600, fontSize: 15 }}>
                      <span className="fb-mono">{s.priceFrom ?? t.prices.rows[t.prices.rows.length - 1].price}</span>
                      <span style={{ color: GREEN }}>{u.seeService} →</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section>
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <p className="fb-mono" style={kicker()}>{t.process.kicker}</p>
          <h2 className="fb-grot" style={{ ...h2, margin: "0 0 40px" }}>{t.process.title}</h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(230px, 100%), 1fr))", gap: 28 }}>
            {t.process.steps.map((s, i) => (
              <li key={s.title} style={{ borderTop: `3px solid ${GREEN}`, paddingTop: 18 }}>
                <span className="fb-mono" style={{ fontSize: 13, color: MUTED, textTransform: "uppercase" }}>{t.process.stepLabel} {i + 1}</span>
                <strong className="fb-grot" style={{ display: "block", fontSize: 21, margin: "6px 0" }}>{s.title}</strong>
                <span style={{ color: BODY, fontSize: 16 }}>{s.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ background: "#FFFFFF", borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 12, marginBottom: 28 }}>
            <div>
              <p className="fb-mono" style={kicker()}>{t.gallery.kicker}</p>
              <h2 className="fb-grot" style={h2}>{t.gallery.title}</h2>
            </div>
            <p className="fb-mono" style={{ margin: 0, fontSize: 12.5, color: MUTED }}>{t.gallery.note}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: 18 }}>
            {t.gallery.items.map((g) => (
              <figure key={g.image} style={{ margin: 0 }}>
                <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 6, overflow: "hidden" }}>
                  <Image src={`/images/demos/${g.image}.webp`} alt={g.alt} fill sizes="(max-width: 720px) 100vw, 380px" style={{ objectFit: "cover" }} />
                </div>
                <figcaption style={{ display: "flex", justifyContent: "space-between", gap: 12, paddingTop: 10, fontSize: 15 }}>
                  <span>{g.caption}</span>
                  <span className="fb-mono" style={{ color: MUTED, fontSize: 13, textAlign: "right" }}>{g.place}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Hours and zones */}
      <section id="zonas">
        <div className="pad-m sec-m stack-m" style={wrap("88px 32px 24px", { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 })}>
          <div>
            <p className="fb-mono" style={kicker()}>{t.hours.kicker}</p>
            <h2 className="fb-grot" style={h2s}>{t.hours.title}</h2>
            <dl className="fb-mono" style={{ margin: 0, background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 8, padding: "6px 22px", fontSize: 15 }}>
              {t.hours.rows.map(([d, h], i) => (
                <div key={d} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "14px 0", borderBottom: i < t.hours.rows.length - 1 ? "1px solid #ECE6D9" : undefined }}>
                  <dt>{d}</dt>
                  <dd style={{ margin: 0, textAlign: "right" }}>{h}</dd>
                </div>
              ))}
            </dl>
            <p style={{ margin: "12px 0 0", fontSize: 14, color: MUTED }}>{t.hours.note}</p>
          </div>
          <div>
            <p className="fb-mono" style={kicker()}>{t.zones.kicker}</p>
            <h2 className="fb-grot" style={h2s}>{t.zones.title}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {[
                { label: t.zones.cityLabel, items: t.zones.city },
                { label: t.zones.aroundLabel, items: around },
              ].map((g) => (
                <div key={g.label}>
                  <p style={{ margin: "0 0 8px", fontWeight: 600 }}>{g.label}</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none", color: BODY, fontSize: 16, lineHeight: 1.9 }}>
                    {g.items.map((z) => <li key={z}>{z}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>{t.zones.note}</p>
          </div>
        </div>
      </section>
      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} />

      {/* FAQ */}
      <section style={{ background: "#FFFFFF", borderTop: `1px solid ${LINE}` }}>
        <div className="pad-m sec-m stack-m" style={wrap("88px 32px", { display: "grid", gridTemplateColumns: "0.7fr 1.3fr", gap: 48 })}>
          <div>
            <p className="fb-mono" style={kicker()}>{t.faq.kicker}</p>
            <h2 className="fb-grot" style={h2}>{t.faq.title}</h2>
          </div>
          <div>
            {t.faq.items.map((f, i) => (
              <details key={f.q} style={{ borderTop: `1px solid ${i === 0 ? INK : LINE}`, borderBottom: i === t.faq.items.length - 1 ? `1px solid ${LINE}` : undefined }}>
                <summary className="fb-grot" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 60, fontWeight: 600, fontSize: 19 }}>
                  {f.q}
                  <svg className="chev" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", transition: "transform .2s" }}>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p style={{ margin: "0 0 20px", color: BODY }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section id="contacto" style={{ background: SAND }}>
        <div className="pad-m sec-m stack-m" style={wrap("88px 32px", { display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "start" })}>
          <div>
            <p className="fb-mono" style={kicker(DEEP)}>{t.contact.kicker}</p>
            <h2 className="fb-grot" style={{ ...h2, fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.04, letterSpacing: "-.035em", margin: "0 0 16px" }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 24px", color: "#3D4740" }}>{t.contact.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href={tel} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 20px", borderRadius: 8, background: GREEN, color: ON, textDecoration: "none", fontWeight: 600 }}>
                {t.contact.call} · {b.phoneDisplay}
              </a>
              <a href={wa} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 20px", borderRadius: 8, border: `1.5px solid ${INK}`, color: INK, textDecoration: "none", fontWeight: 600 }}>
                {u.whatsapp}
              </a>
            </div>
          </div>
          <QuoteForm t={t.contact.form} whatsapp={wa} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: FOREST, color: "#D3DAD5", fontSize: 14 }}>
        <div className="pad-m" style={wrap("36px 32px 44px", { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 })}>
          <div>
            <p style={{ margin: "0 0 12px" }}><Logo variant="full" size={34} tone="dark" /></p>
            <p style={{ margin: 0 }}>{b.city} · {b.phoneDisplay} · © {b.name}. {u.rights}</p>
          </div>
          <nav aria-label={u.legal[0]} style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px" }}>
            {u.legal.map((l) => (
              <a key={l} href="#inicio" style={{ color: "#DCE1DC", textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{l}</a>
            ))}
          </nav>
        </div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 30, gap: 8, padding: "10px 12px calc(10px + env(safe-area-inset-bottom)) 12px", background: PAPER, borderTop: `1px solid ${LINE}` }}>
        <a href={tel} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, borderRadius: 8, background: GREEN, color: ON, textDecoration: "none", fontWeight: 600, fontSize: 17 }}>
          <PhoneIcon size={19} />
          {t.mobileCall} · {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
