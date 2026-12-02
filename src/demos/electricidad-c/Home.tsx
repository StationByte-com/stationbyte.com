import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import type { DemoBrand, DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--ec-display" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--ec-body" });

/* Palette of "Tu electricista de barrio", built from the business's brand: deep slate (secondary) blocks with coral (primary) accents. */
const mix = (a: string, b: string, pct: number) => `color-mix(in srgb, ${a} ${pct}%, ${b})`;
function palette(brand: DemoBrand) {
  return {
    cream: brand.paper,
    card: mix(brand.paper, "#fff", 40),
    sand: mix(brand.primary, brand.paper, 16),
    green: brand.secondary,
    green2: mix(brand.secondary, "#fff", 86),
    ink: brand.ink,
    orange: brand.primary,
    onOrange: brand.onPrimary,
    peach: mix(brand.primary, "#fff", 45),
    wa: "#0E7A3E",
    text2: "#4D5560",
    text3: "#3E4550",
    onGreen: "#DCE2EA",
    star: mix(brand.primary, "#000", 70),
  };
}
type Palette = ReturnType<typeof palette>;
const FD = "var(--ec-display), 'Bricolage Grotesque', sans-serif";

const wrap: CSSProperties = { maxWidth: 1240, margin: "0 auto" };
const h2 = (size = "clamp(2rem, 4vw, 3rem)"): CSSProperties => ({ fontFamily: FD, fontWeight: 800, fontSize: size, lineHeight: 1.05, letterSpacing: "-.03em", margin: 0 });
const h3: CSSProperties = { fontFamily: FD, fontSize: 26, fontWeight: 700, margin: 0, letterSpacing: "-.02em" };
const kicker = (color: string): CSSProperties => ({ margin: "0 0 10px", fontSize: 14, fontWeight: 700, letterSpacing: ".08em", textTransform: "uppercase", color });
const pill: CSSProperties = { display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: 700, textDecoration: "none", borderRadius: 999 };
const more: CSSProperties = { marginTop: "auto", fontWeight: 700, minHeight: 44, display: "inline-flex", alignItems: "center" };

const css = (C: Palette) => `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-electricidad-c .hdr-nav{display:none !important} }
.demo-electricidad-c .dz a{color:${C.ink}}
.demo-electricidad-c .dz a:hover{color:${C.green}}
.demo-electricidad-c .gr a{color:${C.cream}}
.demo-electricidad-c .gr a:hover{color:${C.peach}}
.demo-electricidad-c details summary{cursor:pointer;list-style:none}
.demo-electricidad-c details summary::-webkit-details-marker{display:none}
.demo-electricidad-c .svc-card:hover .svc-more{text-decoration:underline}
@media (max-width: 960px){
  .demo-electricidad-c .g2{grid-template-columns:1fr !important}
  .demo-electricidad-c .bento{grid-template-columns:1fr 1fr !important}
  .demo-electricidad-c .bento .b-big{grid-column:1 / -1 !important;grid-row:auto !important;min-height:320px !important}
}
@media (max-width: 720px){
  .demo-electricidad-c .hide-m{display:none !important}
  .demo-electricidad-c .sec{padding-top:56px !important;padding-bottom:56px !important}
  .demo-electricidad-c .px{padding-left:16px !important;padding-right:16px !important}
  .demo-electricidad-c .stack-m{flex-direction:column !important;align-items:stretch !important}
  .demo-electricidad-c .bento{grid-template-columns:1fr !important}
  .demo-electricidad-c .card-pad{padding:24px !important}
  .demo-electricidad-c .gal3{grid-template-columns:1fr 1fr !important;grid-auto-rows:160px !important}
  .demo-electricidad-c .owner-img{height:380px !important}
  .demo-electricidad-c .hdr-tel{padding:0 12px !important}
}
@media (min-width: 768px){ .demo-electricidad-c .mbar{display:none !important} }
/* Phones: a tighter ES/EN/PT switch (and a smaller logo for the longest names) so they never touch. */
@media (max-width: 480px){ .demo-electricidad-c nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} .demo-electricidad-c .hdr-logo[data-l="es"]{zoom:0.88} .demo-electricidad-c .hdr-logo[data-l="en"]{zoom:0.95} }
`;

function PhoneIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
    </svg>
  );
}

function ChatIcon({ size = 19 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z" />
    </svg>
  );
}

const Icon = ({ children, stroke, size = 26, sw = "2" }: { children: ReactNode; stroke: string; size?: number; sw?: string }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
    {children}
  </svg>
);

const pathIcons = [
  <path key="p0" d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />,
  <g key="i0">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M9 15l2 2 4-4" />
  </g>,
  <path key="p1" d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />,
];

const pointIcons = [
  <g key="i1">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </g>,
  <g key="i2">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
  </g>,
  <g key="i3">
    <circle cx="12" cy="8" r="6" />
    <path d="M8.5 13 7 22l5-3 5 3-1.5-9" />
  </g>,
  <g key="i4">
    <path d="M3 21h18M5 21V10l7-6 7 6v11" />
    <path d="M9 21v-6h6v6" />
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
  const pathHrefs = [tel, wa, `#${t.ids.recarga}`];

  return (
    <div
      className={`demo-electricidad-c ${display.variable} ${body.variable}`}
      style={{ fontFamily: "var(--ec-body), Figtree, system-ui, sans-serif", color: C.ink, background: C.cream, width: "100%", fontSize: 17, lineHeight: 1.6 }}
    >
      <style>{css(C)}</style>

      {/* Header */}
      <header className="px dz" style={{ padding: "0 32px" }}>
        <div style={{ ...wrap, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minHeight: 80 }}>
          <a href={`#${t.ids.inicio}`} className="hdr-logo" data-l={lang} style={{ display: "flex", alignItems: "center", textDecoration: "none", minWidth: 0 }}>
            <Logo variant="full" size={42} />
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 28, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => (
              <a key={n.href} href={n.href} style={{ textDecoration: "none" }}>
                {n.label}
              </a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a className="hide-m" href={wa} {...ext} style={{ ...pill, gap: 8, border: `1.5px solid ${C.ink}`, padding: "0 18px", minHeight: 46, fontWeight: 600, fontSize: 15 }}>
              WhatsApp
            </a>
            <a
              className="hdr-tel"
              href={tel} {...ext}
              aria-label={`${t.callAria} ${b.phoneDisplay}`}
              style={{ ...pill, gap: 8, background: C.ink, color: C.cream, padding: "0 18px", minHeight: 46, fontWeight: 600, fontSize: 15 }}
            >
              <PhoneIcon size={17} />
              <span className="hide-m">{b.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id={t.ids.inicio} className="px sec dz" style={{ padding: "40px 32px 80px" }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 40, alignItems: "center" }}>
          <div>
            <p style={{ display: "inline-block", margin: "0 0 20px", background: C.sand, borderRadius: 999, padding: "6px 14px", fontSize: 14, fontWeight: 600, color: C.green }}>{t.hero.pill}</p>
            <h1 style={{ fontFamily: FD, fontWeight: 800, fontSize: "clamp(2.4rem, 5.4vw, 4.6rem)", lineHeight: 1.02, letterSpacing: "-.035em", margin: "0 0 22px" }}>{t.hero.title}</h1>
            <p style={{ margin: "0 0 30px", fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)", color: C.text2, maxWidth: 540 }}>{t.hero.lead}</p>
            <div className="stack-m" style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 26 }}>
              <a href={tel} {...ext} style={{ ...pill, background: C.orange, color: C.onOrange, fontSize: 18, padding: "0 28px", minHeight: 56 }}>
                <PhoneIcon size={19} />
                {t.hero.callNow}
              </a>
              <a href={wa} {...ext} style={{ ...pill, background: C.wa, color: "#FFFFFF", fontSize: 18, padding: "0 28px", minHeight: 56 }}>
                <ChatIcon />
                {t.hero.whatsapp}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px 20px", fontSize: 15, color: C.text2, alignItems: "center" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700, color: C.ink }}>
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill={C.star}>
                  <path d="M12 2l3 6.9 7.5.6-5.7 5 1.7 7.4L12 18l-6.5 3.9 1.7-7.4-5.7-5 7.5-.6z" />
                </svg>
                {t.hero.rating}
              </span>
              <span>{t.hero.licence}</span>
              <span>{t.hero.noObligation}</span>
            </div>
          </div>
          <div className="bento" style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gridTemplateRows: "auto auto", gap: 14 }}>
            <div className="b-big" style={{ gridRow: "1 / 3", position: "relative", borderRadius: 28, overflow: "hidden", minHeight: 500 }}>
              <Image src={`/images/demos/ele-${mk}-c-hero-install.webp`} alt={t.hero.imgAlt} fill preload sizes="(min-width: 960px) 32vw, 100vw" style={{ objectFit: "cover" }} />
              <span style={{ position: "absolute", left: 14, bottom: 14, background: C.card, borderRadius: 999, padding: "8px 14px", fontWeight: 700, fontSize: 14 }}>{t.hero.sample}</span>
            </div>
            <div style={{ background: C.green, color: C.cream, borderRadius: 28, padding: 26, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18, minHeight: 200 }}>
              <Icon stroke={C.peach} size={30}>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </Icon>
              <p style={{ margin: 0, fontFamily: FD, fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>{t.hero.today}</p>
            </div>
            <div style={{ background: C.orange, color: C.onOrange, borderRadius: 28, padding: 26, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18, minHeight: 200 }}>
              <Icon stroke={C.onOrange} size={30}>
                <rect x="3" y="6" width="18" height="14" rx="3" />
                <circle cx="12" cy="13" r="3.5" />
                <path d="M8 6l1.5-2h5L16 6" />
              </Icon>
              <p style={{ margin: 0, fontFamily: FD, fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>{t.hero.photo}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Paths + service pages */}
      <section id={t.ids.servicios} className="px sec dz" style={{ padding: "80px 32px", background: C.card }}>
        <div style={wrap}>
          <h2 style={{ ...h2("clamp(2rem, 4vw, 3.2rem)"), margin: "0 0 12px" }}>{t.paths.title}</h2>
          <p style={{ margin: "0 0 36px", color: C.text2, maxWidth: 560 }}>{t.paths.intro}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))", gap: 16 }}>
            {t.paths.items.map((p, i) => {
              const dark = i === 2;
              return (
                <article key={p.title} className={`card-pad${dark ? " gr" : ""}`} style={{ background: dark ? C.green : C.cream, color: dark ? C.cream : C.ink, borderRadius: 24, padding: 32, display: "flex", flexDirection: "column", gap: 14 }}>
                  <span style={{ width: 52, height: 52, borderRadius: 16, background: dark ? C.orange : C.ink, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon stroke={dark ? C.onOrange : C.cream}>{pathIcons[i]}</Icon>
                  </span>
                  <h3 style={h3}>{p.title}</h3>
                  <ul style={{ margin: 0, padding: "0 0 0 18px", listStyle: "disc", color: dark ? C.onGreen : C.text2, display: "grid", gap: 4 }}>
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <a href={pathHrefs[i]} {...(i < 2 ? ext : {})} style={more}>
                    {p.cta}
                  </a>
                </article>
              );
            })}
          </div>

          <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, flexWrap: "wrap", margin: "64px 0 24px" }}>
            <h3 style={h2("clamp(1.7rem, 3vw, 2.4rem)")}>{t.pages.title}</h3>
            <p style={{ margin: 0, color: C.text2, maxWidth: 460, fontSize: 16 }}>{t.pages.intro}</p>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 16 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={href(s.slug)}
                  className="svc-card"
                  style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", height: "100%", background: C.cream, borderRadius: 28, overflow: "hidden", textDecoration: "none", color: C.ink }}
                >
                  <span style={{ position: "relative", display: "block", height: 240 }}>
                    <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(min-width: 900px) 600px, 100vw" style={{ objectFit: "cover" }} />
                  </span>
                  <span className="card-pad" style={{ display: "flex", flexDirection: "column", gap: 8, padding: 30 }}>
                    <span style={h3}>{s.title}</span>
                    <span style={{ color: C.text2 }}>{s.summary}</span>
                    <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
                      <span className="svc-more" style={{ ...pill, background: C.green, color: C.cream, padding: "0 20px", minHeight: 46, fontSize: 16 }}>
                        {u.seeService} →
                      </span>
                      {s.priceFrom && <span style={{ fontWeight: 700, color: C.green }}>{s.priceFrom}</span>}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EV + LED feature */}
      <section id={t.ids.recarga} className="px sec dz" style={{ padding: "88px 32px" }}>
        <div style={{ ...wrap, display: "grid", gap: 16 }}>
          <div className="g2 gr" style={{ display: "grid", gridTemplateColumns: "1.15fr 1fr", gap: 0, background: C.green, color: C.cream, borderRadius: 28, overflow: "hidden" }}>
            <div className="card-pad" style={{ padding: 48 }}>
              <p style={kicker(C.peach)}>{t.ev.kicker}</p>
              <h2 style={{ ...h2("clamp(1.9rem, 3.6vw, 2.8rem)"), margin: "0 0 18px" }}>{t.ev.title}</h2>
              <ol style={{ listStyle: "none", margin: "0 0 26px", padding: 0, display: "grid", gap: 14 }}>
                {t.ev.steps.map((s, i) => (
                  <li key={s} style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 12, alignItems: "start" }}>
                    <span style={{ width: 32, height: 32, borderRadius: "50%", background: C.orange, color: C.onOrange, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
              <div className="stack-m" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <a href={wa} {...ext} style={{ ...pill, background: C.orange, color: C.onOrange, padding: "0 24px", minHeight: 52 }}>
                  {t.ev.cta}
                </a>
                <span style={{ fontSize: 15, color: C.onGreen }}>{t.ev.note}</span>
              </div>
            </div>
            <div style={{ position: "relative", minHeight: 320 }}>
              <Image src={`/images/demos/ele-${mk}-c-panel-screw.webp`} alt={t.ev.imgAlt} fill sizes="(min-width: 960px) 46vw, 100vw" style={{ objectFit: "cover" }} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16 }}>
            <article style={{ background: C.card, borderRadius: 28, overflow: "hidden", display: "grid" }}>
              <div style={{ position: "relative", height: 240 }}>
                <Image src="/images/demos/ele-c-kitchen-island.webp" alt={t.led.imgAlt} fill sizes="(min-width: 960px) 600px, 100vw" style={{ objectFit: "cover" }} />
              </div>
              <div className="card-pad" style={{ padding: 30 }}>
                <h3 style={{ ...h3, margin: "0 0 8px" }}>{t.led.title}</h3>
                <p style={{ margin: 0, color: C.text2 }}>{t.led.body}</p>
              </div>
            </article>
            <article className="card-pad" style={{ background: C.sand, borderRadius: 28, padding: 36, display: "flex", flexDirection: "column", gap: 12 }}>
              <Icon stroke={C.green} size={40} sw="1.8">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </Icon>
              <h3 style={h3}>{t.solar.title}</h3>
              <p style={{ margin: 0, color: C.text3 }}>{t.solar.body}</p>
              <a href={wa} {...ext} style={more}>
                {t.solar.cta}
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Owner / why us */}
      <section id={t.ids.nosotros} className="px sec dz" style={{ padding: "88px 32px", background: C.card }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56, alignItems: "center" }}>
          <div className="owner-img" style={{ position: "relative", height: 560, borderRadius: 28, overflow: "hidden" }}>
            <Image src="/images/demos/ele-c-worker-ladder.webp" alt={t.owner.imgAlt} fill sizes="(min-width: 960px) 40vw, 100vw" style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={kicker(C.green)}>{t.owner.kicker}</p>
            <h2 style={{ ...h2(), margin: "0 0 18px" }}>{t.owner.title}</h2>
            <p style={{ margin: "0 0 14px", color: C.text2 }}>{t.owner.p1}</p>
            <p style={{ margin: "0 0 28px", color: C.text2 }}>{t.owner.p2}</p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))", gap: 14 }}>
              {t.owner.points.map((p, i) => (
                <li key={p.title} style={{ display: "flex", gap: 12, alignItems: "flex-start", background: C.cream, borderRadius: 18, padding: 16 }}>
                  <Icon stroke={C.green} size={24}>
                    {pointIcons[i]}
                  </Icon>
                  <span>
                    <strong>{p.title}</strong>
                    <br />
                    <span style={{ color: C.text2, fontSize: 15 }}>{p.body}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px sec dz" style={{ padding: "88px 32px" }}>
        <div style={wrap}>
          <div className="stack-m" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
            <h2 style={h2()}>{t.gallery.title}</h2>
            <p style={{ margin: 0, color: C.text2, fontSize: 15 }}>{t.gallery.note}</p>
          </div>
          <div className="gal3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridAutoRows: 260, gap: 12 }}>
            {t.gallery.items.map((g) => (
              <div key={g.img} style={{ position: "relative", borderRadius: 20, overflow: "hidden" }}>
                <Image src={`/images/demos/${g.img}.webp`} alt={g.alt} fill sizes="(min-width: 720px) 33vw, 50vw" style={{ objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px sec dz" style={{ padding: "0 32px 88px" }}>
        <div className="card-pad" style={{ ...wrap, background: C.sand, borderRadius: 28, padding: 48 }}>
          <h2 style={{ ...h2("clamp(1.8rem, 3.4vw, 2.6rem)"), margin: "0 0 30px" }}>{t.process.title}</h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
            {t.process.steps.map((s, i) => (
              <li key={s.title}>
                <span style={{ fontFamily: FD, fontSize: 44, fontWeight: 800, color: C.green, lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</span>
                <h3 style={{ margin: "8px 0 4px", fontSize: 19, fontWeight: 700 }}>{s.title}</h3>
                <p style={{ margin: 0, color: C.text3, fontSize: 16 }}>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Reviews lang={lang} business={b} contact={contact} />

      {/* Zones + FAQ */}
      <section id={t.ids.zonas} className="px sec dz" style={{ padding: "88px 32px" }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: 40, alignItems: "start" }}>
          <div className="card-pad gr" style={{ background: C.green, color: C.cream, borderRadius: 28, padding: 40 }}>
            <Icon stroke={C.peach} size={34}>
              <path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z" />
              <circle cx="12" cy="10" r="2.5" />
            </Icon>
            <h2 style={{ ...h2("clamp(1.8rem, 3.2vw, 2.4rem)"), margin: "14px 0 12px" }}>{t.zones.title}</h2>
            <p style={{ margin: "0 0 22px", color: C.onGreen }}>{t.zones.body}</p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {t.zones.towns.map((z) => (
                <li key={z} style={{ background: C.green2, borderRadius: 999, padding: "8px 14px", fontSize: 15 }}>
                  {z}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 style={{ ...h2("clamp(1.8rem, 3.2vw, 2.4rem)"), margin: "0 0 18px" }}>{t.faq.title}</h2>
            <div style={{ display: "grid", gap: 10 }}>
              {t.faq.items.map((f, i) => (
                <details key={f.q} open={i === 0} style={{ background: C.card, borderRadius: 18, padding: "16px 22px" }}>
                  <summary style={{ fontWeight: 700, fontSize: 18, minHeight: 44, display: "flex", alignItems: "center" }}>{f.q}</summary>
                  <p style={{ margin: "4px 0 6px", color: C.text2 }}>{f.a.replace("{phone}", b.phoneDisplay)}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.ids.zonas} />

      {/* Contact */}
      <section id={t.ids.contacto} className="px sec dz" style={{ padding: "0 32px 88px" }}>
        <div className="g2" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 16 }}>
          <div className="card-pad" style={{ background: C.orange, color: C.onOrange, borderRadius: 28, padding: 44, display: "flex", flexDirection: "column", gap: 16 }}>
            <h2 style={{ ...h2("clamp(2rem, 4vw, 3rem)"), lineHeight: 1.02 }}>{t.contact.title}</h2>
            <p style={{ margin: 0, fontSize: 18 }}>{t.contact.body}</p>
            <a href={tel} {...ext} style={{ fontFamily: FD, fontWeight: 800, fontSize: "clamp(2rem, 4vw, 2.8rem)", letterSpacing: "-.02em", textDecoration: "none", color: C.onOrange, marginTop: 8 }}>
              {b.phoneDisplay}
            </a>
            <a href={wa} {...ext} style={{ ...pill, background: C.ink, color: C.cream, padding: "0 24px", minHeight: 54, alignSelf: "flex-start" }}>
              <ChatIcon />
              {t.contact.wa}
            </a>
            <p style={{ margin: "auto 0 0", fontSize: 15 }}>{t.contact.info}</p>
          </div>
          <QuoteForm
            copy={t.contact.form}
            whatsapp={wa}
            styles={{
              form: { background: C.card, borderRadius: 28, padding: 44, display: "grid", gap: 16, minWidth: 0 },
              title: { fontFamily: FD, fontWeight: 800, fontSize: 28, letterSpacing: "-.02em", margin: 0 },
              label: { display: "grid", gap: 6, fontWeight: 600, fontSize: 15 },
              field: { font: "inherit", fontWeight: 400, minHeight: 50, padding: "0 16px", border: "1.5px solid #8A909A", borderRadius: 14, background: "#FFFFFF", color: C.ink, width: "100%" },
              button: { font: "inherit", fontWeight: 700, fontSize: 18, minHeight: 56, border: 0, borderRadius: 999, background: C.green, color: C.cream, cursor: "pointer" },
              privacy: { margin: 0, fontSize: 13, color: C.text2 },
            }}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="px gr" style={{ padding: "40px 32px 32px", background: C.ink, color: "#C9CED6", fontSize: 14 }}>
        <div style={{ ...wrap, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 20 }}>
          <div>
            <div style={{ marginBottom: 16 }}>
              <Logo variant="full" size={38} tone="dark" />
            </div>
            <p style={{ margin: "0 0 4px", color: C.cream, fontWeight: 700 }}>{t.footer.line1}</p>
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
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 20, display: "flex", gap: 8, padding: "10px 12px", background: C.cream, borderTop: `1px solid ${C.sand}` }}>
        <a href={tel} {...ext} style={{ ...pill, flex: 1, gap: 8, minHeight: 52, background: C.orange, color: C.onOrange, fontSize: 17 }}>
          <PhoneIcon />
          {t.mbarCall} {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
