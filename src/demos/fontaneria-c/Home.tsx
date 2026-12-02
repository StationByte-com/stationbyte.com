import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Figtree, Fraunces } from "next/font/google";
import { demoLocale, type DemoHomeProps } from "../types";
import { GoogleProfile, LanguageSwitch, Reviews } from "../shared/AddOns";
import { ui } from "../shared/ui";
import { home } from "./content";
import QuoteForm from "./QuoteForm";
import { IPhoneScreen } from "@/components/websites/DeviceFrames";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--fc-serif" });
const figtree = Figtree({ subsets: ["latin"], variable: "--fc-sans" });

// Colors come from the business's brand (set as CSS variables on the root), so each language shows its own palette.
const INK = "var(--fc-ink)";
const TEAL = "var(--fc-s)";
const TERRA = "var(--fc-p)";
const ON = "var(--fc-op)";
const CREAM = "var(--fc-paper)";
const SAND = "color-mix(in srgb, var(--fc-p) 11%, #fff)";
const DEEP = "color-mix(in srgb, var(--fc-p) 72%, #000)";
const SKY = "color-mix(in srgb, var(--fc-p) 38%, #fff)";
const FOOT = "color-mix(in srgb, var(--fc-s) 75%, #000)";
const LINE = "#E8DFD0";
const MUTED = "#56656A";

const css = `
/* Tablets: the inline nav only from 1024px; narrower screens keep the compact header so nothing overflows. */
@media (max-width: 1023.98px){ .demo-fontaneria-c .hdr-nav{display:none !important} }
.demo-fontaneria-c .fc-serif{font-family:var(--fc-serif),Fraunces,Georgia,serif}
.demo-fontaneria-c .fc-link{text-decoration:none;color:${INK}}
.demo-fontaneria-c .fc-link:hover{color:${TERRA}}
.demo-fontaneria-c .fc-card:hover .fc-more{text-decoration:underline}
.demo-fontaneria-c details summary{cursor:pointer;list-style:none}
.demo-fontaneria-c details summary::-webkit-details-marker{display:none}
.demo-fontaneria-c details[open] .tog{transform:rotate(45deg)}
.demo-fontaneria-c .mbar{display:none}
@media (max-width: 767px){ .demo-fontaneria-c .mbar{display:flex !important} }
.demo-fontaneria-c .show-m{display:none}
@media (max-width: 720px){
  .demo-fontaneria-c .hide-m{display:none !important}
  .demo-fontaneria-c .stack-m{grid-template-columns:minmax(0,1fr) !important}
  .demo-fontaneria-c select{max-width:100%}
  .demo-fontaneria-c .pad-m{padding-left:16px !important;padding-right:16px !important}
  .demo-fontaneria-c .sec-m{padding-top:52px !important;padding-bottom:52px !important}
  .demo-fontaneria-c .hero-m{padding-top:24px !important;padding-bottom:40px !important}
  .demo-fontaneria-c .float-m{position:static !important;margin-top:-36px !important;margin-left:12px !important;margin-right:12px !important}
  .demo-fontaneria-c .full-m{width:100% !important;justify-content:center !important}
  .demo-fontaneria-c .gal-m{grid-template-columns:1fr 1fr !important}
  .demo-fontaneria-c .gal-m .wide{grid-column:span 2 !important}
  .demo-fontaneria-c .mbar{display:flex}
  .demo-fontaneria-c .show-m{display:inline-flex}
}
/* Phones: a tighter ES/EN/PT switch so it never touches the logo. */
@media (max-width: 480px){ .demo-fontaneria-c nav a[hreflang]{min-width:34px;padding-left:6px;padding-right:6px} }
`;

const wrap = (padding: string, extra?: CSSProperties): CSSProperties => ({ maxWidth: 1220, margin: "0 auto", padding, ...extra });
const kicker = (color = TERRA): CSSProperties => ({ margin: "0 0 10px", fontWeight: 700, fontSize: 14, color, textTransform: "uppercase" });
const h2: CSSProperties = { fontWeight: 600, fontSize: "clamp(30px, 3.8vw, 46px)", lineHeight: 1.1, letterSpacing: "-.015em", margin: 0 };

const Svg = ({ size = 20, stroke = "currentColor", width = 2.2, children }: { size?: number; stroke?: string; width?: number; children: ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
    {children}
  </svg>
);
const PhoneIcon = ({ size = 20 }: { size?: number }) => (
  <Svg size={size}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </Svg>
);
const WaIcon = () => (
  <Svg size={21}>
    <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8.1 19.8L3 21z" />
    <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5" />
  </Svg>
);

const promiseIcons = {
  money: <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M14 2v6h6M9 13h8M9 17h5" />
    </>
  ),
  home: (
    <>
      <path d="M3 10.5L12 3l9 7.5V21H3z" />
      <path d="M9 21v-6h6v6" />
    </>
  ),
};

const bubble = (me: boolean): CSSProperties => ({ justifySelf: me ? "end" : "start", maxWidth: me ? "80%" : "85%", background: me ? "#D6F0D9" : "#FFFFFF", borderRadius: me ? "16px 16px 4px 16px" : "16px 16px 16px 4px", padding: "10px 14px" });

const gallery = ["fon-c-bath-tub", "fon-c-water-heater", "fon-c-faucet", "fon-c-bath-glass", "fon-c-toilet"];

export default function Home({ lang, copy, business: b, Logo, contact, href, paths }: DemoHomeProps) {
  const t = home[lang];
  const u = ui[lang];
  const { brand } = b;
  const tel = contact.call;
  const wa = contact.whatsapp;
  const vars = { "--fc-p": brand.primary, "--fc-op": brand.onPrimary, "--fc-s": brand.secondary, "--fc-ink": brand.ink, "--fc-paper": brand.paper } as CSSProperties;
  const rating = b.rating.toLocaleString(demoLocale[lang], { minimumFractionDigits: 1 });
  const around = b.areas.filter((a) => a !== b.city);
  const pill: CSSProperties = { display: "inline-flex", alignItems: "center", gap: 10, minHeight: 58, padding: "0 24px", borderRadius: 999, color: ON, textDecoration: "none", fontWeight: 700, fontSize: 18 };

  return (
    <div
      className={`demo-fontaneria-c ${fraunces.variable} ${figtree.variable}`}
      style={{ ...vars, fontFamily: "var(--fc-sans), Figtree, system-ui, sans-serif", color: INK, background: CREAM, fontSize: 17, lineHeight: 1.6, width: "100%" }}
    >
      <style>{css}</style>

      {/* Header */}
      <header style={{ background: CREAM }}>
        <div className="pad-m" style={wrap("18px 32px", { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 })}>
          <a href="#inicio" className="fc-link" style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
            <span className="hide-m" style={{ display: "inline-flex" }}><Logo variant="full" size={40} /></span>
            <span className="show-m"><Logo variant="full" size={28} /></span>
          </a>
          <nav className="hide-m hdr-nav" aria-label={t.navLabel} style={{ display: "flex", gap: 24, fontWeight: 600, fontSize: 15 }}>
            {t.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="fc-link">{n.label}</a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={tel} target="_blank" rel="noopener" aria-label={`${t.callShort} ${b.phoneDisplay}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 16px", borderRadius: 999, background: TEAL, color: "#FFFFFF", textDecoration: "none", fontWeight: 700, fontSize: 15, whiteSpace: "nowrap" }}>
              <PhoneIcon size={17} />
              <span className="hide-m">{t.callShort}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio">
        <div className="pad-m hero-m stack-m" style={wrap("40px 32px 88px", { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" })}>
          <div style={{ minWidth: 0 }}>
            <p style={{ display: "inline-flex", flexWrap: "wrap", alignItems: "center", gap: 10, margin: "0 0 22px", padding: "8px 14px 8px 10px", background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 999, fontSize: 14, fontWeight: 600 }}>
              <span style={{ color: "#9A5A00", letterSpacing: 1 }} aria-hidden="true">★★★★★</span>
              {rating} · {b.reviews} {u.reviewsOnGoogle}
            </p>
            <h1 className="fc-serif" style={{ fontWeight: 600, fontSize: "clamp(38px, 5.4vw, 66px)", lineHeight: 1.04, letterSpacing: "-.02em", margin: "0 0 22px" }}>
              {t.hero.titleA}
              <em style={{ fontStyle: "italic", color: TERRA }}>{t.hero.titleEm}</em>
            </h1>
            <p style={{ margin: "0 0 30px", fontSize: "clamp(17px, 1.5vw, 19px)", color: "#46555A", maxWidth: 520 }}>{t.hero.lead}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 26 }}>
              <a className="full-m" href={wa} target="_blank" rel="noopener" style={{ ...pill, padding: "0 26px", background: TERRA }}>
                <WaIcon />
                {t.hero.waPhoto}
              </a>
              <a className="full-m" href={tel} target="_blank" rel="noopener" style={{ ...pill, background: TEAL, color: "#FFFFFF" }}>
                <PhoneIcon />
                {b.phoneDisplay}
              </a>
            </div>
            <p style={{ margin: 0, fontSize: 15, color: MUTED }}>{t.hero.small}</p>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ position: "relative", aspectRatio: "5 / 5.2", borderRadius: "28px 28px 28px 120px", overflow: "hidden" }}>
              <Image src="/images/demos/fon-c-hero-plumber.webp" alt={t.hero.imageAlt} fill preload sizes="(max-width: 720px) 100vw, 560px" style={{ objectFit: "cover" }} />
            </div>
            <div className="float-m" style={{ position: "absolute", left: -28, bottom: 28, background: "#FFFFFF", borderRadius: 18, padding: "16px 20px", boxShadow: "0 16px 40px rgba(12,40,80,.16)", maxWidth: 280 }}>
              <p className="fc-serif" style={{ margin: "0 0 2px", fontWeight: 600, fontSize: 18 }}>{t.hero.ownerName}</p>
              <p style={{ margin: 0, fontSize: 14, color: MUTED, lineHeight: 1.45 }}>{t.hero.ownerLine}</p>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp flow */}
      <section style={{ background: "#FFFFFF" }}>
        <div className="pad-m sec-m stack-m" style={wrap("88px 32px", { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" })}>
          <div>
            <p style={kicker()}>{t.flow.kicker}</p>
            <h2 className="fc-serif" style={{ ...h2, margin: "0 0 24px" }}>{t.flow.title}</h2>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 18 }}>
              {t.flow.steps.map((s, i) => (
                <li key={s.title} style={{ display: "grid", gridTemplateColumns: "48px 1fr", gap: 16, alignItems: "start" }}>
                  <span className="fc-serif" style={{ width: 48, height: 48, borderRadius: "50%", background: SAND, color: DEEP, fontWeight: 700, fontSize: 20, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</span>
                  <span>
                    <strong style={{ display: "block", fontSize: 18 }}>{s.title}</strong>
                    <span style={{ color: MUTED }}>{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          {/* The chat, on an iPhone at its real proportions */}
          <IPhoneScreen width={300} bar="#F6F8F7" className="justify-self-center">
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 14px 10px", background: "#F6F8F7", borderBottom: "1px solid #DCE6E3" }}>
              <span style={{ display: "inline-grid", placeItems: "center", width: 38, height: 38, borderRadius: "50%", background: "#FFFFFF", border: "1px solid #DCE6E3", flex: "none" }}><Logo variant="mark" size={26} /></span>
              <span style={{ lineHeight: 1.25 }}>
                <strong style={{ display: "block", fontSize: 16 }}>{b.name}</strong>
                <span style={{ fontSize: 12, color: "#46555A" }}>{t.flow.chatNote}</span>
              </span>
            </div>
            <div style={{ flex: 1, minHeight: 0, background: "#E9F1EF", padding: "14px 12px", display: "grid", alignContent: "end", gap: 10, fontSize: 15, lineHeight: 1.45 }}>
              <div style={bubble(true)}>{t.flow.chat[0].text}</div>
              <div style={{ justifySelf: "end", width: "80%", borderRadius: "16px 16px 4px 16px", overflow: "hidden", position: "relative", aspectRatio: "4 / 3" }}>
                <Image src="/images/demos/fon-c-sink-repair.webp" alt={t.flow.photoAlt} fill sizes="240px" style={{ objectFit: "cover" }} />
              </div>
              {t.flow.chat.slice(1).map((m) => (
                <div key={m.text} style={bubble(m.from === "me")}>{m.text}</div>
              ))}
            </div>
            <div aria-hidden="true" style={{ background: "#F6F8F7", padding: "10px 12px 34px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ flex: 1, height: 36, borderRadius: 18, background: "#fff", border: "1px solid #DCE6E3" }} />
              <span style={{ width: 36, height: 36, borderRadius: "50%", background: b.brand.primary }} />
            </div>
          </IPhoneScreen>
        </div>
      </section>

      {/* Services (each card opens its service page) */}
      <section id="servicios">
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <p style={kicker()}>{t.services.kicker}</p>
          <h2 className="fc-serif" style={{ ...h2, margin: "0 0 36px", maxWidth: 720 }}>{t.services.title}</h2>
          <div className="stack-m" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
            {copy.services.map((s, i) => (
              <article key={s.slug} className="fc-card" style={{ background: "#FFFFFF", borderRadius: 24, overflow: "hidden", border: `1px solid ${LINE}`, display: "flex", flexDirection: "column", minWidth: 0 }}>
                <div style={{ position: "relative", aspectRatio: "16 / 8" }}>
                  <Image src={`/images/demos/${s.image}.webp`} alt="" fill sizes="(max-width: 720px) 100vw, 580px" style={{ objectFit: "cover" }} />
                </div>
                <div style={{ padding: "26px 28px 30px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 className="fc-serif" style={{ fontWeight: 600, fontSize: 26, lineHeight: 1.2, margin: "0 0 6px" }}>{s.title}</h3>
                  <p style={{ margin: "0 0 18px", color: MUTED }}>{s.summary}</p>
                  <ul style={{ listStyle: "none", margin: "0 0 22px", padding: 0, display: "grid" }}>
                    {(t.services.cards[i]?.list ?? []).map(([name, price]) => (
                      <li key={name} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "12px 0", borderTop: "1px solid #F0E9DD" }}>
                        <span>{name}</span>
                        <span style={{ color: MUTED, fontSize: 15, whiteSpace: "nowrap" }}>{price}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={href(s.slug)} className="fc-more" style={{ marginTop: "auto", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: 48, padding: "0 22px", borderRadius: 999, background: SAND, color: DEEP, textDecoration: "none", fontWeight: 700 }}>
                    {u.seeService} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p style={{ margin: "16px 0 0", fontSize: 14, color: MUTED }}>{t.services.note}</p>
        </div>
      </section>

      {/* Owner story */}
      <section id="nosotros" style={{ background: SAND }}>
        <div className="pad-m sec-m stack-m" style={wrap("88px 32px", { display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 56, alignItems: "center" })}>
          <div style={{ position: "relative", aspectRatio: "4 / 4.6", borderRadius: "120px 28px 28px 28px", overflow: "hidden" }}>
            <Image src="/images/demos/fon-c-worker-ladder.webp" alt={t.about.imageAlt} fill sizes="(max-width: 720px) 100vw, 520px" style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={kicker(DEEP)}>{t.about.kicker}</p>
            <h2 className="fc-serif" style={{ ...h2, margin: "0 0 20px" }}>{t.about.title}</h2>
            {t.about.paragraphs.map((p, i) => (
              <p key={p} style={{ margin: i === t.about.paragraphs.length - 1 ? "0 0 28px" : "0 0 16px", color: "#33404A" }}>{p}</p>
            ))}
            <p className="fc-serif" style={{ margin: "0 0 28px", fontStyle: "italic", fontSize: 20, color: INK }}>{t.about.signature}</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
              {[
                [String(b.years), t.about.yearsLabel],
                [rating, t.about.ratingLabel],
                [String(b.reviews), t.about.reviewsLabel],
              ].map(([n, l]) => (
                <div key={l} style={{ background: CREAM, borderRadius: 16, padding: 16 }}>
                  <strong className="fc-serif" style={{ display: "block", fontSize: 30, lineHeight: 1 }}>{n}</strong>
                  <span style={{ fontSize: 14, color: MUTED }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="trabajos">
        <div className="pad-m sec-m" style={wrap("88px 32px")}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: 12, marginBottom: 28 }}>
            <div>
              <p style={kicker()}>{t.gallery.kicker}</p>
              <h2 className="fc-serif" style={h2}>{t.gallery.title}</h2>
            </div>
            <p style={{ margin: 0, fontSize: 14, color: MUTED }}>{t.gallery.note}</p>
          </div>
          <div className="gal-m" style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gridAutoRows: 240, gap: 14 }}>
            {gallery.map((key, i) => (
              <div key={key} className={i === 0 ? "wide" : undefined} style={{ position: "relative", borderRadius: 20, overflow: "hidden", gridRow: i === 0 ? "span 2" : undefined }}>
                <Image src={`/images/demos/${key}.webp`} alt={t.gallery.alts[i]} fill sizes={i === 0 ? "(max-width: 720px) 100vw, 480px" : "(max-width: 720px) 50vw, 340px"} style={{ objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section style={{ background: TEAL, color: "#FFFFFF" }}>
        <div className="pad-m sec-m" style={wrap("80px 32px")}>
          <h2 className="fc-serif" style={{ ...h2, margin: "0 0 36px", maxWidth: 640 }}>{t.promises.title}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: 32 }}>
            {t.promises.items.map((p) => (
              <div key={p.title}>
                <Svg size={32} stroke={SKY} width={1.8}>{promiseIcons[p.icon]}</Svg>
                <strong style={{ display: "block", fontSize: 19, margin: "12px 0 6px" }}>{p.title}</strong>
                <span style={{ color: "#D5E2EE", fontSize: 16 }}>{p.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews (shared add-on) */}
      <div id="opiniones">
        <Reviews lang={lang} business={b} contact={contact} />
      </div>

      {/* Zones */}
      <section id="zonas" style={{ background: "#FFFFFF" }}>
        <div className="pad-m sec-m stack-m" style={wrap("80px 32px", { display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "center" })}>
          <div>
            <p style={kicker()}>{t.zones.kicker}</p>
            <h2 className="fc-serif" style={{ ...h2, margin: "0 0 16px" }}>{t.zones.title}</h2>
            <p style={{ margin: 0, color: MUTED }}>{t.zones.lead}</p>
          </div>
          <div style={{ position: "relative", background: "#E9F1EF", borderRadius: 28, padding: 28 }}>
            <svg aria-hidden="true" viewBox="0 0 400 140" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.5 }}>
              <path d="M0 110 C 80 90, 140 120, 220 100 S 340 80, 400 96" fill="none" stroke="#9CC3BD" strokeWidth="2" />
              <path d="M0 125 C 90 108, 160 136, 240 116 S 350 98, 400 112" fill="none" stroke="#9CC3BD" strokeWidth="2" />
            </svg>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: 20 }}>
              <div>
                <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 10px", fontWeight: 700 }}>
                  <Svg size={18} stroke={TERRA} width={2}>
                    <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </Svg>
                  {t.zones.cityLabel}
                </p>
                <p style={{ margin: 0, color: "#2F4045", fontSize: 16, lineHeight: 1.8 }}>{t.zones.city.join(" · ")}</p>
              </div>
              <div>
                <p style={{ display: "flex", alignItems: "center", gap: 8, margin: "0 0 10px", fontWeight: 700 }}>
                  <Svg size={18} stroke={TERRA} width={2}>
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3a14 14 0 0 1 0 18M3 12h18" />
                  </Svg>
                  {t.zones.aroundLabel}
                </p>
                <p style={{ margin: 0, color: "#2F4045", fontSize: 16, lineHeight: 1.8 }}>{around.join(" · ")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <GoogleProfile lang={lang} business={b} Logo={Logo} contact={contact} />

      {/* FAQ */}
      <section>
        <div className="pad-m sec-m" style={{ maxWidth: 880, margin: "0 auto", padding: "88px 32px" }}>
          <p style={kicker()}>{t.faq.kicker}</p>
          <h2 className="fc-serif" style={{ ...h2, margin: "0 0 28px" }}>{t.faq.title}</h2>
          <div style={{ display: "grid", gap: 12 }}>
            {t.faq.items.map((f) => (
              <details key={f.q} style={{ background: "#FFFFFF", border: `1px solid ${LINE}`, borderRadius: 18, padding: "4px 22px" }}>
                <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, minHeight: 60, fontWeight: 700, fontSize: 18 }}>
                  {f.q}
                  <span className="tog" aria-hidden="true" style={{ flex: "none", width: 32, height: 32, borderRadius: "50%", background: SAND, color: DEEP, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 20, transition: "transform .2s" }}>+</span>
                </summary>
                <p style={{ margin: "0 0 20px", color: "#46555A" }}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" style={{ background: SAND }}>
        <div className="pad-m sec-m stack-m" style={wrap("88px 32px", { display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 48, alignItems: "start" })}>
          <div>
            <p style={kicker(DEEP)}>{t.contact.kicker}</p>
            <h2 className="fc-serif" style={{ ...h2, fontSize: "clamp(32px, 4.2vw, 52px)", lineHeight: 1.06, letterSpacing: "-.02em", margin: "0 0 16px" }}>{t.contact.title}</h2>
            <p style={{ margin: "0 0 26px", color: "#33404A" }}>{t.contact.lead}</p>
            <div style={{ display: "grid", gap: 12, maxWidth: 400 }}>
              <a href={wa} target="_blank" rel="noopener" style={{ ...pill, display: "flex", gap: 12, padding: "0 22px", fontSize: 17, background: TERRA }}>
                <WaIcon />
                {u.whatsapp} · {b.phoneDisplay}
              </a>
              <a href={tel} target="_blank" rel="noopener" style={{ ...pill, display: "flex", gap: 12, padding: "0 22px", fontSize: 17, background: TEAL, color: "#FFFFFF" }}>
                <PhoneIcon />
                {t.contact.call} · {b.phoneDisplay}
              </a>
            </div>
          </div>
          <QuoteForm t={t.contact.form} whatsapp={wa} />
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: FOOT, color: "#CFDCE8", fontSize: 14 }}>
        <div className="pad-m" style={wrap("36px 32px 44px", { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16 })}>
          <div>
            <p style={{ margin: "0 0 12px" }}><Logo variant="full" size={34} tone="dark" /></p>
            <p style={{ margin: 0 }}>{b.tagline} · {b.phoneDisplay} · © {b.name}. {u.rights}</p>
          </div>
          <nav aria-label={u.legal[0]} style={{ display: "flex", flexWrap: "wrap", gap: "6px 20px" }}>
            {u.legal.map((l) => (
              <a key={l} href="#inicio" style={{ color: "#E3ECF4", textDecoration: "underline", display: "inline-flex", alignItems: "center", minHeight: 24 }}>{l}</a>
            ))}
          </nav>
        </div>
      </footer>

      {/* Mobile sticky call bar (data-demo-actionbar hides the route's floating WhatsApp button on phones) */}
      <div className="mbar" data-demo-actionbar="" style={{ position: "sticky", bottom: 0, zIndex: 30, gap: 8, padding: "10px 12px calc(10px + env(safe-area-inset-bottom)) 12px", background: CREAM, borderTop: `1px solid ${LINE}` }}>
        <a href={tel} target="_blank" rel="noopener" style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, minHeight: 52, borderRadius: 999, background: TEAL, color: "#FFFFFF", textDecoration: "none", fontWeight: 700, fontSize: 17 }}>
          <PhoneIcon size={19} />
          {t.mobileCall} · {b.phoneDisplay}
        </a>
      </div>
    </div>
  );
}
