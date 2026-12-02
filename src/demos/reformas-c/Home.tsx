import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { demoLocale, type DemoHomeProps, type DemoLang } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";
import { figtree } from "./fonts";
import { IPhoneScreen } from "@/components/websites/DeviceFrames";

/** The main nav's accessible name, per language. */
const navLabel: Record<DemoLang, string> = { es: "Principal", en: "Main", pt: "Principal" };

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], display: "swap" });
const D = bricolage.style.fontFamily;
const BODY = figtree.style.fontFamily;

const GREEN = "#1F7A4D";
const SAND = "#F0DCC4";

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** Mixes two #rrggbb colors: t = 0 gives `a`, t = 1 gives `b`. */
function mix(a: string, b: string, t: number) {
  const [x, y] = [rgb(a), rgb(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

/** White or ink, whichever reads better on `bg`. */
function onColour(bg: string, ink: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(bg.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? ink : "#FFFFFF";
}

const wrap: CSSProperties = { maxWidth: 1200, margin: "0 auto", padding: "0 24px" };
const h2: CSSProperties = { margin: 0, fontFamily: D, fontWeight: 800, fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: 1.08, letterSpacing: "-.02em" };
const eyebrow: CSSProperties = { margin: "0 0 10px", fontWeight: 700, fontSize: 14, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--rust)" };
const bigBtn: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 58, padding: "0 26px", borderRadius: 16, textDecoration: "none", fontWeight: 700, fontSize: 18 };
const dot: CSSProperties = { borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", flex: "none" };

const css = `
.demo-reformas-c .lk{color:var(--ink)}
.demo-reformas-c .lk:hover{color:var(--rust)}
.demo-reformas-c input,.demo-reformas-c select,.demo-reformas-c textarea{font:inherit}
.demo-reformas-c input:focus,.demo-reformas-c select:focus,.demo-reformas-c textarea:focus{outline:3px solid var(--focus);outline-offset:1px}
.demo-reformas-c summary{cursor:pointer;list-style:none}
.demo-reformas-c summary::-webkit-details-marker{display:none}
.demo-reformas-c .faq-chev{transition:transform .2s}
.demo-reformas-c details[open] .faq-chev{transform:rotate(180deg)}
.demo-reformas-c .svc-card:hover .svc-more{text-decoration:underline}
@media (max-width: 1023px){
  .demo-reformas-c .hide-nav{display:none !important}
}
@media (max-width: 900px){
  .demo-reformas-c .stack{grid-template-columns:1fr !important}
  .demo-reformas-c .center-m{justify-self:center !important}
}
@media (max-width: 720px){
  .demo-reformas-c .wrap{padding-left:16px !important;padding-right:16px !important}
  .demo-reformas-c .sec{padding-top:56px !important;padding-bottom:56px !important}
  .demo-reformas-c .mbar{display:flex !important}
  .demo-reformas-c .full-m{width:100% !important;justify-content:center}
  .demo-reformas-c .pad-m{padding:22px !important}
  .demo-reformas-c .arch-m{height:400px !important}
  .demo-reformas-c .scroll-m{display:flex !important;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px}
  .demo-reformas-c .scroll-m > *{flex:0 0 78%;scroll-snap-align:start}
}
@media (max-width: 767px){ .demo-reformas-c .mbar{display:flex !important} }
@media (max-width: 480px){
  .demo-reformas-c .hdr-name{font-size:18px !important}
  .demo-reformas-c .hdr-tel{padding:0 14px !important}
  .demo-reformas-c .hdr-tel-txt{display:none}
  .demo-reformas-c .logo-tagline{display:none}
}
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-reformas-c nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

const PhoneIcon = ({ size = 17 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const promiseIcons = [
  <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
  <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" /></>,
  <><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></>,
  <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></>,
];

/** A demo photo, cropped to a fixed height like the design. */
function Pic({ k, alt, h, sizes, className, radius, preload }: { k: string; alt: string; h: number; sizes: string; className?: string; radius?: number | string; preload?: boolean }) {
  return (
    <Image
      src={`/images/demos/${k}.webp`}
      alt={alt}
      width={1400}
      height={933}
      sizes={sizes}
      preload={preload}
      className={className}
      style={{ width: "100%", height: h, objectFit: "cover", display: "block", borderRadius: radius }}
    />
  );
}

/** Option C, "Tu Jefe de Obra": the owner speaks in the first person, WhatsApp first, Mediterranean tiles and colors. */
export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const INK = brand.ink;
  const TEAL = brand.primary;
  const ON = brand.onPrimary;
  const CREAM = brand.paper;
  const ORANGE = brand.secondary;
  const ON_ORANGE = onColour(ORANGE, INK);
  const RUST = mix(brand.secondary, "#000000", 0.4);
  const PEACH = mix(brand.secondary, "#FFFFFF", 0.45);
  const MUTED = mix(brand.ink, "#FFFFFF", 0.12);
  const TEAL_DEEP = mix(brand.primary, "#000000", 0.2);
  const ON_TEAL_SOFT = mix(brand.primary, "#FFFFFF", 0.8);
  const WARM = mix(brand.paper, brand.secondary, 0.08);
  const vars = { "--ink": INK, "--rust": RUST, "--focus": PEACH } as CSSProperties;
  const rating = b.rating.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1 });
  const ratingLine = `★ ${rating} · ${b.reviews} ${u.reviewsOnGoogle}`;
  const tel = contact.call;
  const wa = contact.whatsapp;
  const ext = { target: "_blank", rel: "noopener" } as const;
  const bubbleMe: CSSProperties = { margin: 0, alignSelf: "flex-end", maxWidth: "78%", background: "#D6F0D9", color: INK, padding: "10px 12px", borderRadius: "14px 14px 4px 14px" };
  const bubbleHim: CSSProperties = { margin: 0, alignSelf: "flex-start", maxWidth: "82%", background: "#FFFFFF", color: INK, padding: "10px 12px", borderRadius: "14px 14px 14px 4px" };

  return (
    <div className="demo-reformas-c" style={{ ...vars, fontFamily: BODY, color: INK, background: CREAM, fontSize: 17, lineHeight: 1.6, width: "100%" }}>
      <style>{css}</style>

      {/* Header */}
      <header style={{ background: CREAM }}>
        <div className="wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <a href={`#${t.anchors.top}`} style={{ display: "flex", alignItems: "center", textDecoration: "none", color: INK, minWidth: 0 }}>
            <Logo variant="full" size={40} />
          </a>
          <nav className="hide-nav" aria-label={navLabel[lang]} style={{ display: "flex", gap: 26, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => <a key={n.id} href={`#${n.id}`} className="lk" style={{ textDecoration: "none" }}>{n.label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "none" }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} {...ext} className="hdr-tel" aria-label={`${u.call} ${b.phoneDisplay}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, padding: "0 18px", borderRadius: 14, background: TEAL, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 15 }}>
              <PhoneIcon />
              <span className="hdr-tel-txt">{t.callShort}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero: owner-led */}
      <section id={t.anchors.top} className="sec" style={{ padding: "48px 0 88px" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1.05fr .95fr", gap: 56, alignItems: "center" }}>
          <div>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 14px", borderRadius: 999, background: "#FFFFFF", border: `1px solid ${SAND}`, fontWeight: 700, fontSize: 15 }}>{ratingLine}</span>
            <h1 style={{ margin: "22px 0 20px", fontFamily: D, fontWeight: 800, fontSize: "clamp(38px, 5.2vw, 66px)", lineHeight: 1.02, letterSpacing: "-.03em" }}>{t.hero.title}</h1>
            <p style={{ margin: "0 0 28px", fontSize: "clamp(18px, 1.6vw, 21px)", color: MUTED, maxWidth: 560 }}>{t.hero.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a href={wa} {...ext} className="full-m" style={{ ...bigBtn, background: GREEN, color: "#FFFFFF" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.65-4.95A8.5 8.5 0 1 1 8 19.5L3 21z" /><path d="M9 10.5c.5 1.5 2 3 3.5 3.5l1.2-1.2 2 .8v1.6c-3.2.4-7.3-3.7-6.9-6.9h1.6l.8 2-1.2 1.2" /></svg>
                {t.hero.whatsapp}
              </a>
              <a href={tel} {...ext} aria-label={`${u.call} ${b.phoneDisplay}`} className="full-m" style={{ ...bigBtn, background: "#FFFFFF", border: `2px solid ${TEAL}`, color: INK }}>
                <PhoneIcon size={20} />
                {b.phoneDisplay}
              </a>
            </div>
            <p style={{ margin: "16px 0 0", fontSize: 15, color: MUTED }}>
              {t.hero.notePrefix} <a href={`#${t.anchors.quote}`} className="lk" style={{ fontWeight: 700, textDecoration: "underline" }}>{t.hero.noteLink}</a>.
            </p>
          </div>
          <div className="center-m" style={{ position: "relative", width: "100%", maxWidth: 500, justifySelf: "end" }}>
            <Pic k="ref-c-worker-ladder" alt={t.hero.photoAlt} h={560} sizes="(min-width: 900px) 500px, 100vw" className="arch-m" radius="260px 260px 24px 24px" preload />
            <div style={{ position: "absolute", left: -16, bottom: 28, background: "#FFFFFF", borderRadius: 18, padding: "14px 18px", boxShadow: "0 16px 40px rgb(0 0 0 / .14)", display: "flex", alignItems: "center", gap: 12, maxWidth: 280 }}>
              <span aria-hidden="true" style={{ ...dot, width: 44, height: 44, background: ORANGE, color: ON_ORANGE, fontFamily: D, fontWeight: 800, fontSize: 18 }}>{t.hero.ownerInitials}</span>
              <span style={{ lineHeight: 1.3 }}><strong style={{ display: "block" }}>{t.hero.ownerName}</strong><span style={{ fontSize: 14, color: MUTED }}>{t.hero.ownerRole}</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Azulejo band */}
      <div aria-hidden="true" style={{ height: 40, overflow: "hidden", background: TEAL }}>
        <svg width="100%" height="40" style={{ display: "block" }}>
          <defs>
            <pattern id={`azulejo-c-${lang}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <rect width="40" height="40" fill={TEAL} />
              <path d="M20 4l16 16-16 16L4 20z" fill="none" stroke={CREAM} strokeWidth="1.5" />
              <circle cx="20" cy="20" r="5" fill={ORANGE} />
              <circle cx="0" cy="0" r="4" fill={PEACH} /><circle cx="40" cy="0" r="4" fill={PEACH} /><circle cx="0" cy="40" r="4" fill={PEACH} /><circle cx="40" cy="40" r="4" fill={PEACH} />
            </pattern>
          </defs>
          <rect width="100%" height="40" fill={`url(#azulejo-c-${lang})`} />
        </svg>
      </div>

      {/* Promises */}
      <section className="sec" style={{ padding: "88px 0", background: "#FFFFFF" }}>
        <div className="wrap" style={wrap}>
          <h2 style={{ ...h2, margin: "0 0 12px", maxWidth: 720 }}>{t.promises.title}</h2>
          <p style={{ margin: "0 0 40px", color: MUTED, maxWidth: 620 }}>{t.promises.lead}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
            {t.promises.items.map((p, i) => (
              <div key={p.title} style={{ background: CREAM, borderRadius: 22, padding: 28 }}>
                <span style={{ display: "flex", width: 52, height: 52, borderRadius: 16, background: TEAL, alignItems: "center", justifyContent: "center" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={ON} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{promiseIcons[i]}</svg>
                </span>
                <h3 style={{ margin: "18px 0 6px", fontFamily: D, fontWeight: 700, fontSize: 22 }}>{p.title}</h3>
                <p style={{ margin: 0, color: MUTED, fontSize: 16 }}>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I work + WhatsApp-style progress */}
      <section id={t.anchors.how} className="sec" style={{ padding: "96px 0" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <p style={eyebrow}>{t.how.eyebrow}</p>
            <h2 style={{ ...h2, margin: "0 0 18px" }}>{t.how.title}</h2>
            <p style={{ margin: "0 0 32px", color: MUTED }}>{t.how.lead}</p>
            <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 0 }}>
              {t.how.steps.map((s, i) => (
                <li key={s.title} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 16, paddingBottom: i === t.how.steps.length - 1 ? 0 : 22 }}>
                  <span aria-hidden="true" style={{ ...dot, width: 44, height: 44, background: i === t.how.steps.length - 1 ? TEAL : ORANGE, color: i === t.how.steps.length - 1 ? ON : ON_ORANGE, fontFamily: D, fontWeight: 800, fontSize: 18 }}>{i + 1}</span>
                  <div><strong style={{ fontSize: 18 }}>{s.title}</strong><p style={{ margin: "2px 0 0", color: MUTED, fontSize: 16 }}>{s.body}</p></div>
                </li>
              ))}
            </ol>
          </div>

          <IPhoneScreen width={300} bar={TEAL} dark className="justify-self-center">
            <div style={{ background: TEAL, color: ON, padding: "6px 16px 12px", display: "flex", alignItems: "center", gap: 12 }}>
              <span aria-hidden="true" style={{ ...dot, width: 38, height: 38, background: ORANGE, color: ON_ORANGE, fontWeight: 800, fontSize: 15 }}>{t.hero.ownerInitials}</span>
              <span style={{ lineHeight: 1.25 }}><strong style={{ display: "block", fontSize: 16 }}>{t.how.chat.name}</strong><span style={{ fontSize: 13, color: ON_TEAL_SOFT }}>{t.how.chat.status}</span></span>
            </div>
            <div style={{ flex: 1, minHeight: 0, background: "#EFE6D8", padding: "14px 12px", display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 10, fontSize: 15, lineHeight: 1.45 }}>
              <p style={{ margin: "0 0 auto", textAlign: "center", fontSize: 12, color: "#45656A" }}>{t.how.chat.note}</p>
              <p style={bubbleMe}>{t.how.chat.ask}</p>
              <div style={{ ...bubbleHim, padding: 6 }}>
                <Pic k="ref-c-kitchen-rough" alt={t.how.chat.photoAlt} h={170} sizes="280px" radius={10} />
                <p style={{ margin: "8px 6px 4px", color: INK }}>{t.how.chat.photoText}</p>
              </div>
              <p style={bubbleHim}>{t.how.chat.update}</p>
              <p style={bubbleMe}>{t.how.chat.thanks}</p>
            </div>
            <div aria-hidden="true" style={{ background: "#F7F2EA", padding: "10px 12px 34px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ flex: 1, height: 36, borderRadius: 18, background: "#fff", border: "1px solid #E2D8C8" }} />
              <span style={{ ...dot, width: 36, height: 36, background: TEAL }} />
            </div>
          </IPhoneScreen>
        </div>
      </section>

      {/* Services with price-from */}
      <section id={t.anchors.services} className="sec" style={{ padding: "96px 0", background: TEAL, color: ON }}>
        <div className="wrap" style={wrap}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 40 }}>
            <h2 style={h2}>{t.offer.title}</h2>
            <p style={{ margin: 0, color: ON_TEAL_SOFT, maxWidth: 440, fontSize: 16 }}>{t.offer.lead}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {t.offer.cards.map((c) => (
              <article key={c.title} style={{ background: CREAM, color: INK, borderRadius: 24, overflow: "hidden" }}>
                <Pic k={c.image} alt={c.alt} h={220} sizes="(min-width: 1200px) 380px, (min-width: 600px) 50vw, 100vw" />
                <div style={{ padding: 24 }}>
                  <h3 style={{ margin: "0 0 6px", fontFamily: D, fontWeight: 700, fontSize: 24 }}>{c.title}</h3>
                  <p style={{ margin: "0 0 16px", color: MUTED, fontSize: 16 }}>{c.body}</p>
                  <p style={{ margin: 0, display: "inline-block", background: "#FFFFFF", border: `1px solid ${SAND}`, borderRadius: 12, padding: "8px 14px", fontWeight: 700 }}>{c.price}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 28, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", background: TEAL_DEEP, borderRadius: 20, padding: "20px 24px" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={PEACH} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></svg>
            <p style={{ margin: 0, flex: 1, minWidth: 240 }}><strong>{t.offer.financeStrong}</strong> {t.offer.financeBody}</p>
            <a href={wa} {...ext} style={{ color: ON, fontWeight: 700, minHeight: 44, display: "inline-flex", alignItems: "center", textDecoration: "underline" }}>{t.offer.financeLink}</a>
          </div>
        </div>
      </section>

      {/* Service pages */}
      <section className="sec" style={{ padding: "96px 0 0" }}>
        <div className="wrap" style={wrap}>
          <p style={eyebrow}>{t.services.eyebrow}</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 36 }}>
            <h2 style={h2}>{u.servicesTitle}</h2>
            <p style={{ margin: 0, color: MUTED, maxWidth: 440, fontSize: 16 }}>{t.services.lead}</p>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {copy.services.map((s) => (
              <li key={s.slug}>
                <Link href={href(s.slug)} className="svc-card" style={{ height: "100%", display: "flex", flexDirection: "column", background: "#FFFFFF", border: `1px solid ${SAND}`, borderRadius: 24, overflow: "hidden", color: INK, textDecoration: "none" }}>
                  <Pic k={s.image} alt={s.title} h={260} sizes="(min-width: 1200px) 580px, (min-width: 700px) 50vw, 100vw" />
                  <span style={{ padding: 24, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
                    <span style={{ fontFamily: D, fontWeight: 800, fontSize: 26, lineHeight: 1.15 }}>{s.title}</span>
                    <span style={{ color: MUTED, fontSize: 16 }}>{s.summary}</span>
                    <span style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 6 }}>
                      {s.priceFrom && <span style={{ background: CREAM, border: `1px solid ${SAND}`, borderRadius: 12, padding: "8px 14px", fontWeight: 700 }}>{s.priceFrom}</span>}
                      <span className="svc-more" style={{ fontWeight: 700, color: RUST }}>{u.seeService} →</span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Gallery */}
      <section id={t.anchors.work} className="sec" style={{ padding: "96px 0" }}>
        <div className="wrap" style={wrap}>
          <p style={eyebrow}>{t.work.eyebrow}</p>
          <h2 style={{ ...h2, margin: "0 0 36px" }}>{t.work.title}</h2>
          <div className="stack" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            {[
              { k: "ref-c-kitchen-works", ...t.work.before, bg: "#FFFFFF", fg: INK },
              { k: "ref-c-kitchen-finished", ...t.work.after, bg: TEAL, fg: ON },
            ].map((f) => (
              <figure key={f.k} style={{ margin: 0, position: "relative", borderRadius: 24, overflow: "hidden" }}>
                <Pic k={f.k} alt={f.alt} h={380} sizes="(min-width: 900px) 580px, 100vw" />
                <figcaption style={{ position: "absolute", left: 14, top: 14, background: f.bg, color: f.fg, borderRadius: 999, padding: "6px 14px", fontWeight: 700, fontSize: 14 }}>{f.caption}</figcaption>
              </figure>
            ))}
          </div>
          {/* Scrolls sideways on phones, so it must be focusable for keyboard users (axe scrollable-region-focusable). */}
          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
          <div className="scroll-m" tabIndex={0} role="region" aria-label={t.work.galleryLabel} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
            {t.work.items.map((w) => (
              <figure key={w.title + w.place} style={{ margin: 0 }}>
                <Pic k={w.image} alt={w.alt} h={240} sizes="(min-width: 720px) 290px, 78vw" radius={20} />
                <figcaption style={{ padding: "10px 4px 0", fontSize: 15 }}><strong>{w.title}</strong> · {w.place}</figcaption>
              </figure>
            ))}
          </div>
          <p style={{ margin: "20px 0 0", fontSize: 15, color: MUTED }}>
            {t.work.notePrefix} <a href={wa} {...ext} className="lk" style={{ fontWeight: 700, textDecoration: "underline" }}>{t.work.noteLink}</a>.
          </p>
        </div>
      </section>

      <div id={t.anchors.reviews}>
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Areas */}
      <section id={t.anchors.areas} className="sec" style={{ padding: "88px 0" }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: ".9fr 1.1fr", gap: 48, alignItems: "center" }}>
          <div>
            <h2 style={{ ...h2, margin: "0 0 14px" }}>{t.areas.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.areas.lead}</p>
          </div>
          <div className="pad-m" style={{ background: "#FFFFFF", borderRadius: 28, padding: 32, border: `1px solid ${SAND}` }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: RUST }}>{t.areas.cityTitle}</h3>
            <ul style={{ margin: "0 0 24px", padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 600, fontSize: 15 }}>
              {t.areas.city.map((z) => <li key={z} style={{ padding: "8px 14px", borderRadius: 999, background: TEAL, color: ON }}>{z}</li>)}
            </ul>
            <h3 style={{ margin: "0 0 12px", fontSize: 15, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: RUST }}>{t.areas.townsTitle}</h3>
            <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexWrap: "wrap", gap: 8, fontWeight: 600, fontSize: 15 }}>
              {t.areas.towns.map((z) => <li key={z} style={{ padding: "8px 14px", borderRadius: 999, background: CREAM, border: `1px solid ${SAND}` }}>{z}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} zonesId={t.anchors.areas} />

      {/* FAQ + Form */}
      <section id={t.anchors.quote} className="sec" style={{ padding: "96px 0", background: WARM }}>
        <div className="wrap stack" style={{ ...wrap, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
          <div>
            <h2 style={{ ...h2, margin: "0 0 24px" }}>{t.faq.title}</h2>
            <div style={{ display: "grid", gap: 10 }}>
              {t.faq.items.map((f) => (
                <details key={f.q} style={{ background: "#FFFFFF", borderRadius: 18, padding: "0 20px" }}>
                  <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, minHeight: 60, padding: "12px 0", fontWeight: 700, fontSize: 17 }}>
                    {f.q}
                    <svg className="faq-chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={INK} strokeWidth="2.5" aria-hidden="true" style={{ flex: "none" }}><polyline points="6 9 12 15 18 9" /></svg>
                  </summary>
                  <p style={{ margin: "0 0 18px", color: MUTED }}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="pad-m" style={{ background: "#FFFFFF", borderRadius: 28, padding: 36, boxShadow: "0 20px 50px rgb(0 0 0 / .08)" }}>
            <h2 style={{ margin: "0 0 6px", fontFamily: D, fontWeight: 800, fontSize: 30, letterSpacing: "-.02em" }}>{t.form.title}</h2>
            <p style={{ margin: "0 0 22px", color: MUTED, fontSize: 16 }}>{t.form.lead}</p>
            <QuoteForm t={t.form} whatsapp={wa} waLabel={u.whatsapp} brand={brand} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: INK, color: ON_TEAL_SOFT, fontSize: 15 }}>
        <div className="wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px 28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 28 }}>
          <div>
            <div style={{ marginBottom: 14 }}><Logo variant="full" size={40} tone="dark" /></div>
            <p style={{ margin: 0 }}>{t.footer.about}</p>
          </div>
          <div>
            <p style={{ margin: "0 0 6px" }}><a href={tel} {...ext} style={{ color: "#FFFFFF", fontWeight: 700, textDecoration: "underline" }}>{b.phoneDisplay}</a></p>
            <p style={{ margin: "0 0 6px" }}><a href={wa} {...ext} style={{ color: "#FFFFFF", textDecoration: "underline" }}>{u.whatsapp}</a></p>
            <p style={{ margin: 0 }}>{t.footer.hours}</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {copy.services.map((s) => <Link key={s.slug} href={href(s.slug)} style={{ color: "#FFFFFF", textDecoration: "underline" }}>{s.title}</Link>)}
            {u.legal.map((l) => <a key={l} href={`#${t.anchors.top}`} style={{ color: ON_TEAL_SOFT, textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{l}</a>)}
          </div>
        </div>
        <div className="wrap" style={{ maxWidth: 1200, margin: "0 auto", padding: "18px 24px 28px", borderTop: "1px solid #23565B", fontSize: 13 }}>© {b.name} · {b.city}</div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ display: "none", position: "sticky", bottom: 0, zIndex: 20, gap: 8, padding: "10px 12px", background: CREAM, borderTop: `1px solid ${SAND}` }}>
        <a href={tel} {...ext} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, borderRadius: 14, background: TEAL, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 16 }}>
          <PhoneIcon />
          {t.callShort} · {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
