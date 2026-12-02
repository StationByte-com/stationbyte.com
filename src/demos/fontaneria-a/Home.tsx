import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { demoLocale, type DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--fa-body" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--fa-cond" });

// Colors come from the business's brand (set as CSS variables on the root), so each language shows its own palette.
const INK = "var(--fa-ink)";
const NAVY = "var(--fa-navy)";
const ORANGE = "var(--fa-p)";
const ON = "var(--fa-op)";
const PEACH = "color-mix(in srgb, var(--fa-p) 42%, #fff)";
const TINT = "color-mix(in srgb, var(--fa-p) 12%, #fff)";
const DEEP = "color-mix(in srgb, var(--fa-p) 72%, #000)";
const FOOT = "color-mix(in srgb, var(--fa-navy) 72%, #000)";
const MUTED = "#4A5763";
const PAPER = "var(--fa-paper)";

const css = `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-fontaneria-a .hdr-nav{display:none !important} }
.demo-fontaneria-a .fa-cond{font-family:var(--fa-cond),'Barlow Condensed',sans-serif}
.demo-fontaneria-a .fa-link{text-decoration:none;color:${INK}}
.demo-fontaneria-a .fa-link:hover{color:${ORANGE}}
.demo-fontaneria-a .fa-tile:hover{border-color:${ORANGE} !important}
.demo-fontaneria-a details summary{cursor:pointer;list-style:none}
.demo-fontaneria-a details summary::-webkit-details-marker{display:none}
.demo-fontaneria-a details[open] .plus{transform:rotate(45deg)}
.demo-fontaneria-a .mbar{display:none}
@media (max-width: 767px){ .demo-fontaneria-a .mbar{display:flex !important} }
.demo-fontaneria-a .show-m{display:none}
@media (max-width: 720px){
  .demo-fontaneria-a .hide-m{display:none !important}
  .demo-fontaneria-a .stack-m{grid-template-columns:minmax(0,1fr) !important}
  .demo-fontaneria-a select{max-width:100%}
  .demo-fontaneria-a .pad-m{padding-left:16px !important;padding-right:16px !important}
  .demo-fontaneria-a .hero-m{padding-top:28px !important;padding-bottom:36px !important}
  .demo-fontaneria-a .sec-m{padding-top:48px !important;padding-bottom:48px !important}
  .demo-fontaneria-a .two-m{grid-template-columns:1fr 1fr !important}
  .demo-fontaneria-a .full-m{width:100% !important;justify-content:center !important}
  .demo-fontaneria-a .mbar{display:flex}
  .demo-fontaneria-a .show-m{display:inline-flex}
}
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-fontaneria-a nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

const wrap = (padding: string, extra?: CSSProperties): CSSProperties => ({ maxWidth: 1240, margin: "0 auto", padding, ...extra });
const kicker = (color = ORANGE): CSSProperties => ({ margin: "0 0 6px", fontWeight: 700, fontSize: 14, letterSpacing: ".1em", color, textTransform: "uppercase" });
const h2: CSSProperties = { fontWeight: 800, fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1, margin: 0, textTransform: "uppercase" };

function Svg({ size = 22, stroke = "currentColor", width = 2, style, children }: { size?: number; stroke?: string; width?: number; style?: CSSProperties; children: ReactNode }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {children}
    </svg>
  );
}

const PhoneIcon = ({ size = 22 }: { size?: number }) => (
  <Svg size={size} width={2.2}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Svg>
);
const WaIcon = ({ stroke = "#1E8E4E" }: { stroke?: string }) => (
  <Svg width={2.2} stroke={stroke}>
    <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8.1 19.8L3 21z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
  </Svg>
);
const Check = ({ stroke = PEACH, size = 18, style }: { stroke?: string; size?: number; style?: CSSProperties }) => (
  <Svg size={size} stroke={stroke} width={size > 20 ? 2.2 : 2} style={style}>
    <path d="M20 6L9 17l-5-5" />
  </Svg>
);

const tileIcons = {
  drop: (
    <>
      <path d="M12 2.7C9 6.6 6 9.9 6 13.5a6 6 0 0 0 12 0c0-3.6-3-6.9-6-10.8z" />
      <path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  drain: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M7 12h10" />
    </>
  ),
  heater: (
    <>
      <rect x="6" y="2.5" width="12" height="17" rx="5" />
      <path d="M10 22h4M12 19.5V22M10 9c1-1 3-1 4 0" />
    </>
  ),
  tap: (
    <>
      <path d="M4 9h11a3 3 0 0 1 3 3v1" />
      <path d="M8 9V5h4v4" />
      <path d="M18 17v.5M18 20.5v.5" />
    </>
  ),
};

const whyIcons = {
  shield: (
    <>
      <path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M14 2v6h6M9 13h8M9 17h5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  wrench: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z" />,
};

const gallery = ["fon-a-pipe-wall", "fon-a-water-heater", "fon-a-sink-repair", "fon-a-faucet", "fon-a-toilet"];

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const tel = contact.call;
  const wa = contact.whatsapp;
  const vars = { "--fa-p": brand.primary, "--fa-op": brand.onPrimary, "--fa-navy": brand.secondary, "--fa-ink": brand.ink, "--fa-paper": brand.paper } as CSSProperties;
  const rating = b.rating.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1 });
  const around = b.areas.filter((a) => a !== b.city);

  return (
    <div
      className={`demo-fontaneria-a ${barlow.variable} ${barlowCondensed.variable}`}
      style={{ ...vars, fontFamily: "var(--fa-body), Barlow, system-ui, sans-serif", color: INK, background: PAPER, fontSize: 17, lineHeight: 1.55, width: "100%" }}
    >
      <style>{css}</style>

      {/* Header */}
      <header style={{ background: "#FFFFFF", borderBottom: "1px solid #E2DED6", position: "sticky", top: 0, zIndex: 20 }}>
        <div className="pad-m" style={wrap("12px 32px", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 })}>
          <a href="#inicio" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: INK, minWidth: 0 }}>
            <span className="hide-m" style={{ display: "inline-flex" }}><Logo variant="full" size={38} /></span>
            <span className="show-m"><Logo variant="full" size={28} /></span>
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 24, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="fa-link">{n.label}</a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} target="_blank" rel="noopener" aria-label={`${t.callAria} ${b.phoneDisplay}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 14px", borderRadius: 10, background: ORANGE, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 16, whiteSpace: "nowrap" }}>
              <PhoneIcon size={18} />
              <span className="hide-m">{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" style={{ background: NAVY, color: "#FFFFFF" }}>
        <div className="pad-m hero-m stack-m" style={wrap("64px 32px 72px", { display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 48, alignItems: "center" })}>
          <div style={{ minWidth: 0 }}>
            <p style={{ display: "inline-flex", alignItems: "center", gap: 8, margin: "0 0 20px", padding: "6px 12px", border: "1px solid #3A4B5C", borderRadius: 999, fontSize: 14, color: "#D5DCE3" }}>
              <Svg size={16} stroke={PEACH} style={{ flex: "none" }}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </Svg>
              {t.hero.hours}
            </p>
            <h1 className="fa-cond" style={{ fontWeight: 800, fontSize: "clamp(40px, 6.2vw, 76px)", lineHeight: 0.98, letterSpacing: "-.005em", margin: "0 0 20px", textTransform: "uppercase" }}>
              {t.hero.titleA}
              <span style={{ display: "block", color: PEACH }}>{t.hero.titleB}</span>
            </h1>
            <p style={{ fontSize: "clamp(17px, 1.6vw, 20px)", color: "#D5DCE3", maxWidth: 560, margin: "0 0 28px" }}>{t.hero.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 28 }}>
              <a className="full-m" href={tel} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 60, padding: "0 28px", borderRadius: 12, background: ORANGE, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 20 }}>
                <PhoneIcon />
                {t.hero.callNow} · {b.phoneDisplay}
              </a>
              <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 60, padding: "0 24px", borderRadius: 12, background: "#FFFFFF", color: INK, textDecoration: "none", fontWeight: 700, fontSize: 18 }}>
                <WaIcon />
                {t.hero.waPhoto}
              </a>
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "10px 24px", fontSize: 15, color: "#D5DCE3" }}>
              <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ color: "#FBBF24", letterSpacing: 1 }} aria-hidden="true">★★★★★</span>
                <strong style={{ color: "#FFFFFF" }}>{rating} · {b.reviews} {u.reviewsOnGoogle}</strong>
              </li>
              {t.hero.badges.map((x) => (
                <li key={x} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Check />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "4 / 4.4", borderRadius: 18, overflow: "hidden" }}>
              <Image src="/images/demos/fon-a-hero-plumber.webp" alt={t.hero.imageAlt} fill preload sizes="(max-width: 720px) 100vw, 520px" style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, background: "#FFFFFF", color: INK, borderRadius: 14, padding: "16px 18px", display: "grid", gridTemplateColumns: "auto 1fr", gap: 14, alignItems: "center", boxShadow: "0 10px 30px rgba(0,0,0,.25)" }}>
              <span style={{ width: 44, height: 44, borderRadius: "50%", background: TINT, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                <Svg stroke={ORANGE}>
                  <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="10" r="2.5" />
                </Svg>
              </span>
              <span style={{ fontSize: 15, lineHeight: 1.35 }}>
                <strong style={{ display: "block", fontSize: 17 }}>{t.hero.etaTitle}</strong>
                {t.hero.etaBody}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Triage tiles */}
      <section id="averias" style={{ background: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={wrap("72px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 28 }}>
            <div>
              <p style={kicker()}>{t.triage.kicker}</p>
              <h2 className="fa-cond" style={h2}>{t.triage.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 420, color: MUTED }}>{t.triage.lead}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: 14 }}>
            {t.triage.tiles.map((tile) => (
              <a key={tile.title} className="fa-tile" href={wa} target="_blank" rel="noopener" style={{ display: "flex", flexDirection: "column", gap: 10, padding: 22, border: "2px solid #E2DED6", borderRadius: 16, textDecoration: "none", background: "#FFFFFF", color: INK, minHeight: 150 }}>
                <Svg size={30} stroke={NAVY}>{tileIcons[tile.icon]}</Svg>
                <strong className="fa-cond" style={{ fontSize: 26, lineHeight: 1, textTransform: "uppercase" }}>{tile.title}</strong>
                <span style={{ color: MUTED, fontSize: 15 }}>{tile.body}</span>
                <span style={{ marginTop: "auto", fontWeight: 700, fontSize: 15, color: ORANGE }}>{tile.price}</span>
              </a>
            ))}
          </div>
          <p style={{ margin: "18px 0 0", fontSize: 14, color: "#55616D" }}>{t.triage.note}</p>
        </div>
      </section>

      {/* While we arrive */}
      <section style={{ background: TINT }}>
        <div className="pad-m sec-m stack-m" style={wrap("56px 32px", { display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 40, alignItems: "start" })}>
          <div>
            <p style={kicker(DEEP)}>{t.meanwhile.kicker}</p>
            <h2 className="fa-cond" style={{ ...h2, fontSize: "clamp(30px, 3.6vw, 44px)", margin: "0 0 12px" }}>{t.meanwhile.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.meanwhile.lead}</p>
          </div>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: 14 }}>
            {t.meanwhile.steps.map((s, i) => (
              <li key={s.title} style={{ background: "#FFFFFF", borderRadius: 14, padding: 20 }}>
                <span className="fa-cond" style={{ fontWeight: 800, fontSize: 36, color: ORANGE, lineHeight: 1 }}>{i + 1}</span>
                <strong style={{ display: "block", margin: "8px 0 4px", fontSize: 18 }}>{s.title}</strong>
                <span style={{ fontSize: 15, color: MUTED }}>{s.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prices */}
      <section id="precios" style={{ background: PAPER }}>
        <div className="pad-m sec-m" style={wrap("80px 32px")}>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "start" }}>
            <div>
              <p style={kicker()}>{t.prices.kicker}</p>
              <h2 className="fa-cond" style={{ ...h2, margin: "0 0 16px" }}>{t.prices.title}</h2>
              <p style={{ margin: "0 0 20px", color: MUTED }}>{t.prices.lead}</p>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
                {t.prices.points.map((p) => (
                  <li key={p} style={{ display: "flex", gap: 10 }}>
                    <Check stroke={ORANGE} size={22} style={{ flex: "none", marginTop: 2 }} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div style={{ background: "#FFFFFF", borderRadius: 18, padding: "8px 24px", border: "1px solid #E2DED6" }}>
              {t.prices.rows.map((r) => (
                <div key={r.title} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 12, padding: "18px 0", borderBottom: "1px solid #ECE8E1", alignItems: "baseline" }}>
                  <span>
                    <strong style={{ fontSize: 18 }}>{r.title}</strong>
                    <span style={{ display: "block", fontSize: 14, color: "#55616D" }}>{r.sub}</span>
                  </span>
                  <span className="fa-cond" style={{ fontWeight: 700, fontSize: 26, whiteSpace: "nowrap" }}>{r.price}</span>
                </div>
              ))}
              <p style={{ margin: 0, padding: "16px 0", fontSize: 13, color: "#55616D" }}>{t.prices.note}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services (extra pages) */}
      <section id="servicios" style={{ background: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={wrap("80px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 28 }}>
            <div>
              <p style={kicker()}>{t.services.kicker}</p>
              <h2 className="fa-cond" style={h2}>{t.services.title}</h2>
            </div>
            <p style={{ margin: 0, maxWidth: 420, color: MUTED }}>{t.services.lead}</p>
          </div>
          <ul className="stack-m" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {copy.services.map((s) => (
              <li key={s.slug} style={{ minWidth: 0 }}>
                <Link href={href(s.slug)} className="fa-tile" style={{ display: "flex", flexDirection: "column", height: "100%", border: "2px solid #E2DED6", borderRadius: 16, overflow: "hidden", textDecoration: "none", color: INK, background: "#FFFFFF" }}>
                  <span style={{ position: "relative", display: "block", aspectRatio: "16 / 9" }}>
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(max-width: 720px) 100vw, 600px" style={{ objectFit: "cover" }} />
                  </span>
                  <span style={{ display: "flex", flexDirection: "column", gap: 8, padding: 22, flex: 1 }}>
                    <strong className="fa-cond" style={{ fontSize: 30, lineHeight: 1, textTransform: "uppercase" }}>{s.title}</strong>
                    <span style={{ color: MUTED, fontSize: 16 }}>{s.summary}</span>
                    <span style={{ marginTop: "auto", paddingTop: 8, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8, fontWeight: 700, fontSize: 15 }}>
                      {s.priceFrom && <span>{s.priceFrom}</span>}
                      <span style={{ color: ORANGE }}>{u.seeService} →</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section style={{ background: NAVY, color: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={wrap("72px 32px")}>
          <p style={kicker(PEACH)}>{t.process.kicker}</p>
          <h2 className="fa-cond" style={{ ...h2, margin: "0 0 36px" }}>{t.process.title}</h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 2, background: "#2A3A4A", borderRadius: 16, overflow: "hidden" }}>
            {t.process.steps.map((s, i) => (
              <li key={s.title} style={{ background: NAVY, padding: "26px 24px" }}>
                <span className="fa-cond" style={{ fontWeight: 800, fontSize: 44, color: PEACH, lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</span>
                <strong style={{ display: "block", margin: "10px 0 6px", fontSize: 19 }}>{s.title}</strong>
                <span style={{ color: "#C3CDD6", fontSize: 15 }}>{s.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why us */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={wrap("80px 32px")}>
          <p style={kicker()}>{t.why.kicker}</p>
          <h2 className="fa-cond" style={{ ...h2, margin: "0 0 32px" }}>{t.why.title}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))", gap: 16 }}>
            {t.why.items.map((w) => (
              <div key={w.title} style={{ background: PAPER, borderRadius: 16, padding: 24 }}>
                <Svg size={30} stroke={ORANGE}>{whyIcons[w.icon]}</Svg>
                <strong style={{ display: "block", margin: "12px 0 6px", fontSize: 19 }}>{w.title}</strong>
                <span style={{ color: MUTED, fontSize: 15 }}>{w.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ background: PAPER }}>
        <div className="pad-m sec-m" style={wrap("80px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 12, marginBottom: 28 }}>
            <div>
              <p style={kicker()}>{t.gallery.kicker}</p>
              <h2 className="fa-cond" style={h2}>{t.gallery.title}</h2>
            </div>
            <p style={{ margin: 0, fontSize: 14, color: "#55616D" }}>{t.gallery.note}</p>
          </div>
          <div className="two-m" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {gallery.map((key, i) => (
              <figure key={key} style={{ margin: 0, position: "relative", borderRadius: 14, overflow: "hidden", ...(i === 0 ? { gridColumn: "span 2", gridRow: "span 2", minHeight: 260 } : { aspectRatio: "1" }) }}>
                <Image src={`/images/demos/${key}.webp`} alt={t.gallery.alts[i]} fill sizes={i === 0 ? "(max-width: 720px) 100vw, 620px" : "(max-width: 720px) 50vw, 300px"} style={{ objectFit: "cover" }} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews (shared add-on) */}
      <div id="opiniones">
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Zones */}
      <section id="zonas" style={{ background: PAPER }}>
        <div className="pad-m sec-m stack-m" style={wrap("72px 32px 24px", { display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 40, alignItems: "start" })}>
          <div>
            <p style={kicker()}>{t.zones.kicker}</p>
            <h2 className="fa-cond" style={{ ...h2, margin: "0 0 12px" }}>{t.zones.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.zones.lead}</p>
          </div>
          <div style={{ display: "grid", gap: 18 }}>
            {[
              { label: t.zones.cityLabel, items: t.zones.city },
              { label: t.zones.aroundLabel, items: around },
            ].map((g) => (
              <div key={g.label}>
                <p style={{ margin: "0 0 10px", fontWeight: 700 }}>{g.label}</p>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {g.items.map((z) => (
                    <li key={z} style={{ background: "#FFFFFF", border: "1px solid #DDD8CF", borderRadius: 999, padding: "8px 14px", fontSize: 15 }}>{z}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} />

      {/* FAQ */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={{ maxWidth: 920, margin: "0 auto", padding: "80px 32px" }}>
          <p style={kicker()}>{t.faq.kicker}</p>
          <h2 className="fa-cond" style={{ ...h2, margin: "0 0 24px" }}>{t.faq.title}</h2>
          {t.faq.items.map((f, i) => (
            <details key={f.q} style={{ borderTop: "1px solid #E2DED6", borderBottom: i === t.faq.items.length - 1 ? "1px solid #E2DED6" : undefined, padding: "4px 0" }}>
              <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 56, fontWeight: 700, fontSize: 18 }}>
                {f.q}
                <span className="plus" aria-hidden="true" style={{ fontSize: 26, color: ORANGE, transition: "transform .2s" }}>+</span>
              </summary>
              <p style={{ margin: "0 0 18px", color: MUTED }}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" style={{ background: NAVY, color: "#FFFFFF" }}>
        <div className="pad-m sec-m stack-m" style={wrap("80px 32px", { display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "start" })}>
          <div>
            <p style={kicker(PEACH)}>{t.contact.kicker}</p>
            <h2 className="fa-cond" style={{ ...h2, fontSize: "clamp(34px, 4.4vw, 56px)", margin: "0 0 16px" }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 24px", color: "#C3CDD6" }}>{t.contact.lead}</p>
            <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
              <a href={tel} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 60, padding: "0 20px", borderRadius: 12, background: ORANGE, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 20 }}>
                <PhoneIcon />
                {t.contact.call} · {b.phoneDisplay}
              </a>
              <a href={wa} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 60, padding: "0 20px", borderRadius: 12, background: "#FFFFFF", color: INK, textDecoration: "none", fontWeight: 700, fontSize: 18 }}>
                <WaIcon />
                {u.whatsapp} · {b.phoneDisplay}
              </a>
            </div>
          </div>
          <QuoteForm t={t.contact.form} whatsapp={wa} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: FOOT, color: "#A9B4BF", fontSize: 14 }}>
        <div className="pad-m" style={wrap("32px 32px 40px", { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 })}>
          <div>
            <p style={{ margin: "0 0 12px" }}><Logo variant="full" size={34} tone="dark" /></p>
            <p style={{ margin: 0 }}>{b.city} · {t.footer.line} {b.phoneDisplay} · © {b.name}. {u.rights}</p>
          </div>
          <nav aria-label={u.legal[0]} style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px" }}>
            {u.legal.map((l) => (
              <a key={l} href="#inicio" style={{ color: "#C3CDD6", textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{l}</a>
            ))}
          </nav>
        </div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 30, gap: 8, padding: "10px 12px calc(10px + env(safe-area-inset-bottom)) 12px", background: "#FFFFFF", borderTop: "1px solid #E2DED6", boxShadow: "0 -6px 20px rgba(16,32,47,.12)" }}>
        <a href={tel} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, borderRadius: 12, background: ORANGE, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 17 }}>
          <PhoneIcon size={20} />
          {t.mobileCall} · {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
