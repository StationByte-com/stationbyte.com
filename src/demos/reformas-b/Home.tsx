import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Fraunces } from "next/font/google";
import { demoLocale, type DemoHomeProps, type DemoLang } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";
import { manrope } from "./fonts";

/** The main nav's accessible name, per language. */
const navLabel: Record<DemoLang, string> = { es: "Principal", en: "Main", pt: "Principal" };

const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz"], display: "swap" });
const SERIF = fraunces.style.fontFamily;
const SANS = manrope.style.fontFamily;

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Mixes two #rrggbb colors: t = 0 gives `a`, t = 1 gives `b`. */
function mix(a: string, b: string, t: number) {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}
const MUTED = "#4A443D";
const LABEL = "#5C554C";
const RULE = "#C9C0B2";

const wrap: CSSProperties = { maxWidth: 1280, margin: "0 auto", padding: "0 32px" };
const h2: CSSProperties = { margin: 0, fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(32px, 3.6vw, 50px)", letterSpacing: "-.02em", lineHeight: 1.1 };
const h2s: CSSProperties = { ...h2, fontSize: "clamp(30px, 3.2vw, 44px)" };
const pill: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 26px", borderRadius: 999, textDecoration: "none", fontWeight: 700, fontSize: 17 };
const smallCaps: CSSProperties = { fontSize: 13, letterSpacing: ".12em", textTransform: "uppercase", color: LABEL };
const sideGutter = "max(32px, calc((100vw - 1280px) / 2 + 32px))";

const css = `
.demo-reformas-b .lk{color:var(--ink)}
.demo-reformas-b .lk:hover{color:var(--brass)}
.demo-reformas-b input,.demo-reformas-b select,.demo-reformas-b textarea{font:inherit}
.demo-reformas-b input:focus,.demo-reformas-b select:focus,.demo-reformas-b textarea:focus{outline:2px solid var(--ink);outline-offset:2px}
.demo-reformas-b summary{cursor:pointer;list-style:none}
.demo-reformas-b summary::-webkit-details-marker{display:none}
.demo-reformas-b .faq-ico{transition:transform .2s}
.demo-reformas-b details[open] .faq-ico{transform:rotate(45deg)}
.demo-reformas-b .svc-card:hover .svc-more{color:var(--brass)}
@media (max-width: 1023px){
  .demo-reformas-b .hide-nav{display:none !important}
}
@media (max-width: 900px){
  .demo-reformas-b .stack{grid-template-columns:1fr !important}
  .demo-reformas-b .g12{grid-template-columns:1fr !important}
  .demo-reformas-b .g12 > *{grid-column:auto !important}
  .demo-reformas-b .row-m{grid-template-columns:48px 1fr !important}
  .demo-reformas-b .row-m .row-img{display:none !important}
}
@media (max-width: 720px){
  .demo-reformas-b .hide-m{display:none !important}
  .demo-reformas-b .wrap{padding-left:16px !important;padding-right:16px !important}
  .demo-reformas-b .sec{padding-top:64px !important;padding-bottom:64px !important}
  .demo-reformas-b .mbar{display:flex !important}
  .demo-reformas-b .hero-img{height:340px !important}
  .demo-reformas-b .hero-card{position:relative !important;left:auto !important;bottom:auto !important;margin:-72px 16px 0 !important;max-width:none !important;padding:26px 22px !important}
  .demo-reformas-b .full-m{width:100% !important;justify-content:center}
  .demo-reformas-b .pad-m{padding:28px 20px !important}
  .demo-reformas-b .tall-m{height:320px !important}
}
@media (max-width: 767px){ .demo-reformas-b .mbar{display:flex !important} }
@media (max-width: 480px){
  .demo-reformas-b .hdr-name{font-size:20px !important}
  .demo-reformas-b .hdr-tel{padding:0 14px !important}
  .demo-reformas-b .hdr-tel-txt{display:none}
  .demo-reformas-b .logo-tagline{display:none}
}
/* Phones: a tighter ES/EN/PT switch (and a smaller logo for the longest names) so they never touch. */
@media (max-width: 480px){ .demo-reformas-b nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} .demo-reformas-b .hdr-logo[data-l="en"]{zoom:0.82} }
`;

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ChatIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.5L3 21z" />
  </svg>
);

/** A demo photo, cropped to a fixed height like the design. */
function Pic({ k, alt, h, sizes, className, preload }: { k: string; alt: string; h: number; sizes: string; className?: string; preload?: boolean }) {
  return (
    <Image
      src={`/images/demos/${k}.webp`}
      alt={alt}
      width={1400}
      height={933}
      sizes={sizes}
      preload={preload}
      className={className}
      style={{ width: "100%", height: h, objectFit: "cover", display: "block" }}
    />
  );
}

const roman = ["I", "II", "III", "IV"];
const spans = [
  { span: 7, h: 440 },
  { span: 5, h: 440 },
  { span: 4, h: 320 },
  { span: 4, h: 320 },
  { span: 4, h: 320 },
];

/** Option B, "Portfolio Editorial": photo-led, serif headlines, a featured case study and magazine-style rows. */
export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const INK = brand.ink;
  const STONE = brand.paper;
  const OLIVE = brand.primary;
  const ON = brand.onPrimary;
  const BRASS = brand.secondary;
  const GOLD = mix(brand.secondary, "#FFFFFF", 0.5);
  const CARD = mix(brand.paper, "#FFFFFF", 0.55);
  const vars = { "--ink": INK, "--brass": BRASS } as CSSProperties;
  const rating = b.rating.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1 });
  const ratingLine = `★ ${rating} · ${b.reviews} ${u.reviewsOnGoogle}`;
  const tel = contact.call;
  const wa = contact.whatsapp;
  const ext = { target: "_blank", rel: "noopener" } as const;

  return (
    <div className="demo-reformas-b" style={{ ...vars, fontFamily: SANS, color: INK, background: STONE, fontSize: 17, lineHeight: 1.6, width: "100%" }}>
      <style>{css}</style>

      {/* Header */}
      <header style={{ background: STONE }}>
        <div className="wrap" style={{ maxWidth: 1280, margin: "0 auto", padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href={`#${t.anchors.top}`} className="hdr-logo" data-l={lang} style={{ textDecoration: "none", color: INK, display: "flex", alignItems: "center", minWidth: 0 }}>
            <Logo variant="full" size={42} />
          </a>
          <nav className="hide-nav" aria-label={navLabel[lang]} style={{ display: "flex", gap: 32, fontSize: 15, fontWeight: 500 }}>
            {t.nav.map((n) => <a key={n.id} href={`#${n.id}`} className="lk" style={{ textDecoration: "none" }}>{n.label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "none" }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} {...ext} className="hdr-tel" aria-label={`${u.call} ${b.phoneDisplay}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, padding: "0 20px", borderRadius: 999, background: OLIVE, color: ON, textDecoration: "none", fontWeight: 600, fontSize: 15 }}>
              <PhoneIcon />
              <span className="hdr-tel-txt">{t.callShort}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero: full-bleed photo with overlapping editorial card */}
      <section id={t.anchors.top} style={{ position: "relative" }}>
        <Pic k="ref-b-hero-kitchen" alt={t.hero.alt} h={760} sizes="100vw" className="hero-img" preload />
        <div className="hero-card" style={{ position: "absolute", left: "max(32px, calc((100% - 1280px) / 2 + 32px))", bottom: 56, maxWidth: 600, background: CARD, padding: "44px 48px", boxShadow: "0 30px 60px rgba(35,32,29,.18)" }}>
          <p style={{ margin: "0 0 16px", fontSize: 12, fontWeight: 700, letterSpacing: ".2em", textTransform: "uppercase", color: BRASS }}>{t.hero.eyebrow}</p>
          <h1 style={{ margin: "0 0 18px", fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(34px, 4.4vw, 60px)", lineHeight: 1.04, letterSpacing: "-.02em" }}>{t.hero.title}</h1>
          <p style={{ margin: "0 0 26px", fontSize: 18, color: MUTED }}>{t.hero.lead}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 22 }}>
            <a href={tel} {...ext} className="full-m" style={{ ...pill, background: OLIVE, color: ON }}>
              <PhoneIcon />
              {t.hero.callPrefix} {b.phoneDisplay}
            </a>
            <a href={wa} {...ext} className="full-m" style={{ ...pill, border: `1.5px solid ${INK}`, color: INK }}>
              <ChatIcon />
              {u.whatsapp}
            </a>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px", alignItems: "center", fontSize: 15 }}>
            <span style={{ fontWeight: 700 }}>{ratingLine}</span>
            <a href={`#${t.anchors.contact}`} className="lk" style={{ fontWeight: 600, textDecoration: "underline" }}>{t.hero.quoteLink}</a>
          </div>
        </div>
      </section>

      {/* Editorial intro */}
      <section className="sec" style={{ padding: "120px 0 96px" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 64, alignItems: "end" }}>
          <p style={{ margin: 0, fontFamily: SERIF, fontWeight: 400, fontSize: "clamp(26px, 3vw, 40px)", lineHeight: 1.25, letterSpacing: "-.01em" }}>{t.intro.statement}</p>
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px 24px", borderTop: `1px solid ${INK}`, paddingTop: 28 }}>
            {t.intro.facts.map((f) => (
              <div key={f.dt}>
                <dt style={smallCaps}>{f.dt}</dt>
                <dd style={{ margin: "6px 0 0", fontFamily: SERIF, fontSize: 34 }}>{f.dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Featured project case study */}
      <section id={t.anchors.projects} className="sec" style={{ padding: "0 0 112px" }}>
        <div className="wrap" style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: 16, marginBottom: 32, borderBottom: `1px solid ${RULE}`, paddingBottom: 18 }}>
            <h2 style={h2}>{t.featured.title}</h2>
            <span style={{ ...smallCaps, letterSpacing: ".14em" }}>{t.featured.sample}</span>
          </div>
          <div className="stack" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 40, alignItems: "start" }}>
            <div>
              <Pic k="ref-b-kitchen-island" alt={t.featured.mainAlt} h={560} sizes="(min-width: 900px) 760px, 100vw" className="tall-m" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                {[
                  { k: "ref-b-kitchen-works", ...t.featured.before },
                  { k: "ref-b-kitchen-finished", ...t.featured.after },
                ].map((f) => (
                  <figure key={f.k} style={{ margin: 0 }}>
                    <Pic k={f.k} alt={f.alt} h={220} sizes="(min-width: 900px) 380px, 50vw" />
                    <figcaption style={{ fontSize: 14, color: MUTED, paddingTop: 8 }}><strong style={{ color: INK }}>{f.label}</strong> · {f.note}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div>
              <h3 style={{ margin: "0 0 14px", fontFamily: SERIF, fontWeight: 500, fontSize: 32, lineHeight: 1.15 }}>{t.featured.name}</h3>
              <p style={{ margin: "0 0 26px", color: MUTED }}>{t.featured.story}</p>
              <dl style={{ margin: "0 0 30px", display: "grid", gap: 0, borderTop: `1px solid ${RULE}` }}>
                {t.featured.specs.map((s) => (
                  <div key={s.dt} style={{ display: "flex", justifyContent: "space-between", gap: 16, padding: "14px 0", borderBottom: `1px solid ${RULE}` }}>
                    <dt style={{ color: LABEL }}>{s.dt}</dt>
                    <dd style={{ margin: 0, fontWeight: 600, textAlign: "right" }}>{s.dd}</dd>
                  </div>
                ))}
              </dl>
              <a href={wa} {...ext} className="lk" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 48, fontWeight: 700, textDecoration: "none", borderBottom: `1.5px solid ${INK}` }}>{t.featured.cta}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="sec" style={{ padding: "0 0 112px" }}>
        <div className="wrap" style={wrap}>
          <h2 style={{ ...h2, margin: "0 0 28px", fontSize: "clamp(28px, 3vw, 40px)" }}>{t.portfolio.title}</h2>
          <div className="g12" style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 16 }}>
            {t.portfolio.items.map((p, i) => (
              <figure key={p.title} style={{ margin: 0, gridColumn: `span ${spans[i].span}` }}>
                <Pic k={p.image} alt={p.alt} h={spans[i].h} sizes={`(min-width: 900px) ${Math.round((spans[i].span / 12) * 1216)}px, 100vw`} />
                <figcaption style={{ paddingTop: 10, fontSize: 15 }}>
                  <span style={{ fontFamily: SERIF, fontSize: 19 }}>{p.title}</span> <span style={{ color: LABEL }}>· {p.meta}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Services as editorial rows */}
      <section id={t.anchors.services} className="sec" style={{ padding: "112px 0", background: INK, color: STONE }}>
        <div className="wrap" style={wrap}>
          <div className="stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "end", marginBottom: 48 }}>
            <h2 style={h2}>{t.offer.title}</h2>
            <p style={{ margin: 0, color: "#C8C0B3" }}>{t.offer.lead}</p>
          </div>
          <div style={{ borderTop: `1px solid ${MUTED}` }}>
            {t.offer.rows.map((r, i) => (
              <div key={r.title} className="row-m" style={{ display: "grid", gridTemplateColumns: "72px 1.2fr 1fr 220px", gap: 24, alignItems: "center", padding: "28px 0", borderBottom: `1px solid ${MUTED}` }}>
                <span aria-hidden="true" style={{ fontFamily: SERIF, fontSize: 22, color: GOLD }}>{roman[i]}</span>
                <div>
                  <h3 style={{ margin: "0 0 6px", fontFamily: SERIF, fontWeight: 400, fontSize: 30 }}>{r.title}</h3>
                  <p style={{ margin: 0, color: "#C8C0B3", fontSize: 16 }}>{r.body}</p>
                </div>
                <p style={{ margin: 0, fontSize: 16 }}><span style={{ color: "#C8C0B3" }}>{t.offer.from}</span> <span style={{ fontFamily: SERIF, fontSize: 30 }}>{r.price}</span></p>
                <div className="row-img"><Pic k={r.image} alt={r.alt} h={120} sizes="220px" /></div>
              </div>
            ))}
          </div>
          <p style={{ margin: "28px 0 0", color: "#C8C0B3", fontSize: 15 }}>{t.offer.finance}</p>
        </div>
      </section>

      {/* Service pages */}
      <section className="sec" style={{ padding: "112px 0 0" }}>
        <div className="wrap" style={wrap}>
          <div className="stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "end", marginBottom: 40, borderBottom: `1px solid ${RULE}`, paddingBottom: 18 }}>
            <div>
              <p style={{ margin: "0 0 10px", fontSize: 13, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: BRASS }}>{t.services.eyebrow}</p>
              <h2 style={h2}>{u.servicesTitle}</h2>
            </div>
            <p style={{ margin: 0, color: MUTED }}>{t.services.lead}</p>
          </div>
          <ul className="stack" style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link href={href(s.slug)} className="svc-card" style={{ display: "flex", flexDirection: "column", gap: 14, color: INK, textDecoration: "none" }}>
                  <Pic k={s.image} alt={s.title} h={380} sizes="(min-width: 900px) 600px, 100vw" className="tall-m" />
                  <span style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "4px 16px" }}>
                    <span style={{ fontFamily: SERIF, fontSize: 32, lineHeight: 1.15 }}>{s.title}</span>
                    {s.priceFrom && <span style={{ color: LABEL, fontSize: 16 }}>{s.priceFrom}</span>}
                  </span>
                  <span style={{ color: MUTED, fontSize: 16 }}>{s.summary}</span>
                  <span className="svc-more" style={{ alignSelf: "flex-start", fontWeight: 700, borderBottom: `1.5px solid currentColor`, minHeight: 32 }}>{u.seeService} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method: guarantees + process */}
      <section id={t.anchors.method} className="sec" style={{ padding: "112px 0" }}>
        <div className="wrap" style={wrap}>
          <div className="stack" style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64, alignItems: "start" }}>
            <div>
              <h2 style={{ ...h2, margin: "0 0 18px" }}>{t.method.title}</h2>
              <p style={{ margin: "0 0 28px", color: MUTED }}>{t.method.lead}</p>
              <Pic k="ref-b-crew-protected" alt={t.method.imageAlt} h={380} sizes="(min-width: 900px) 480px, 100vw" className="tall-m" />
            </div>
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "0 40px", marginBottom: 64 }}>
                {t.method.promises.map((p) => (
                  <div key={p.title} style={{ padding: "24px 0", borderTop: `1px solid ${INK}` }}>
                    <h3 style={{ margin: "0 0 8px", fontFamily: SERIF, fontWeight: 500, fontSize: 23 }}>{p.title}</h3>
                    <p style={{ margin: 0, color: MUTED, fontSize: 16 }}>{p.body}</p>
                  </div>
                ))}
              </div>
              <h3 style={{ margin: "0 0 24px", fontSize: 13, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", color: BRASS }}>{t.method.howTitle}</h3>
              <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 0 }}>
                {t.method.steps.map((s, i) => (
                  <li key={s.title} style={{ display: "grid", gridTemplateColumns: "64px 1fr", gap: 16, padding: "18px 0", borderTop: `1px solid ${RULE}`, borderBottom: i === t.method.steps.length - 1 ? `1px solid ${RULE}` : undefined }}>
                    <span aria-hidden="true" style={{ fontFamily: SERIF, fontSize: 28, lineHeight: 1, color: BRASS }}>{String(i + 1).padStart(2, "0")}</span>
                    <div><strong style={{ fontSize: 18 }}>{s.title}</strong><p style={{ margin: "4px 0 0", color: MUTED, fontSize: 16 }}>{s.body}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <div id={t.anchors.reviews}>
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Areas */}
      <section id={t.anchors.areas} className="sec" style={{ padding: "96px 0" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 2fr", gap: 48 }}>
          <div>
            <h2 style={{ ...h2s, margin: "0 0 14px" }}>{t.areas.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.areas.lead}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0 32px" }}>
            {t.areas.columns.map((col) => (
              <ul key={col[0]} style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {col.map((z) => <li key={z} style={{ padding: "12px 0", borderBottom: `1px solid ${RULE}`, fontFamily: SERIF, fontSize: 20 }}>{z}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.anchors.areas} />

      {/* FAQ */}
      <section className="sec" style={{ padding: "96px 0 112px" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 2fr", gap: 48 }}>
          <h2 style={h2s}>{t.faq.title}</h2>
          <div style={{ borderTop: `1px solid ${INK}` }}>
            {t.faq.items.map((f) => (
              <details key={f.q} style={{ borderBottom: `1px solid ${RULE}` }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 64, padding: "16px 0", fontSize: 19, fontWeight: 600 }}>
                  {f.q}
                  <span className="faq-ico" aria-hidden="true" style={{ fontFamily: SERIF, fontSize: 30 }}>+</span>
                </summary>
                <p style={{ margin: "0 0 22px", color: MUTED, maxWidth: 700 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id={t.anchors.contact} style={{ background: INK, color: STONE }}>
        <div className="stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div className="pad-m" style={{ padding: `96px ${sideGutter}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <h2 style={{ ...h2, margin: "0 0 18px", fontSize: "clamp(34px, 4vw, 56px)", lineHeight: 1.05 }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 32px", color: "#C8C0B3", maxWidth: 460 }}>{t.contact.lead}</p>
            <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
              <a href={tel} {...ext} style={{ ...pill, display: "flex", gap: 12, minHeight: 56, padding: "0 24px", background: STONE, color: INK }}>
                <PhoneIcon />
                {t.contact.callPrefix} {b.phoneDisplay}
              </a>
              <a href={wa} {...ext} style={{ ...pill, display: "flex", gap: 12, minHeight: 56, padding: "0 24px", border: `1.5px solid ${STONE}`, color: STONE }}>
                <ChatIcon />
                {t.contact.whatsapp}
              </a>
            </div>
            <p style={{ margin: "28px 0 0", color: "#C8C0B3", fontSize: 15 }}>{t.contact.hours}</p>
          </div>
          <div className="pad-m" style={{ background: CARD, color: INK, padding: `96px ${sideGutter} 96px 64px` }}>
            <QuoteForm t={t.form} whatsapp={wa} display={SERIF} brand={brand} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: STONE, fontSize: 15, color: MUTED }}>
        <div className="wrap" style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 32px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 24, alignItems: "end" }}>
          <div>
            <Logo variant="full" size={44} />
            <p style={{ margin: "6px 0 0" }}>
              {t.footer.line} · <a href={tel} {...ext} className="lk" style={{ textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{b.phoneDisplay}</a>
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
            {u.legal.map((l) => <a key={l} href={`#${t.anchors.top}`} className="lk" style={{ textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{l}</a>)}
          </div>
        </div>
        <div className="wrap" style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px 32px", fontSize: 13 }}>© {b.name} · {b.city}</div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ display: "none", position: "sticky", bottom: 0, zIndex: 20, gap: 8, padding: "10px 12px", background: STONE, borderTop: `1px solid ${RULE}` }}>
        <a href={tel} {...ext} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, borderRadius: 999, background: OLIVE, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>
          <PhoneIcon />
          {t.callShort} · {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
