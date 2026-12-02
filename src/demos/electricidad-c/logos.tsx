import type { ReactNode } from "react";
import { Baloo_2, DM_Serif_Display, Fredoka } from "next/font/google";
import type { DemoBrand, LogoProps } from "../types";
import { business } from "./content";

const fredoka = Fredoka({ subsets: ["latin"], preload: false, weight: ["600"] });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], preload: false, weight: "400" });
const baloo = Baloo_2({ subsets: ["latin"], preload: false, weight: ["700"] });

type WordmarkProps = LogoProps & { label: string; name: string; sub: string; mark: ReactNode; fontClass: string; nameWeight: number; brand: DemoBrand };

/** Symbol + wordmark. `size` is the symbol's height; the name and trade line scale from it. */
function Wordmark({ label, name, sub, mark, fontClass, nameWeight, brand, size = 40, tone = "light", variant = "full", className }: WordmarkProps) {
  const ink = tone === "dark" ? "#F7F2EC" : brand.ink;
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.26), color: ink, lineHeight: 1, whiteSpace: "nowrap" }}>
      {mark}
      {variant === "full" && (
        <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.1) }}>
          <span className={fontClass} style={{ fontSize: Math.round(size * 0.6), fontWeight: nameWeight, letterSpacing: "-0.01em" }}>
            {name}
          </span>
          <span style={{ fontSize: Math.max(9, Math.round(size * 0.22)), fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.7 }}>{sub}</span>
        </span>
      )}
    </span>
  );
}

/** Luz de Barrio: a little house with a lit bulb inside, the neighborhood electrician. */
function LuzDeBarrioMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const { primary, secondary } = business.es.brand;
  const line = tone === "dark" ? "#F7F2EC" : secondary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M6 21.5 24 6l18 15.5V42H6z" fill="none" stroke={line} strokeWidth="3.6" strokeLinejoin="round" />
      <circle cx="24" cy="25" r="7.5" fill={primary} />
      <path d="M20.5 33.5h7M21.5 37.5h5" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M24 13.5v-1M14.5 25h-1M34.5 25h-1" stroke={primary} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Tidelight: a bulb holding a low sun over a Pacific wave, the coastal neighborhood electrician. */
function TidelightMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const { primary, secondary } = business.en.brand;
  const line = tone === "dark" ? "#F5F1EA" : secondary;
  const sun = tone === "dark" ? "#F0705A" : primary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M17.5 34.5c0-4-6.5-7.5-6.5-15a13 13 0 0 1 26 0c0 7.5-6.5 11-6.5 15z" fill="none" stroke={line} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M19 39.5h10M21 44h6" stroke={line} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M17.5 21a6.5 6.5 0 0 1 13 0z" fill={sun} />
      <path d="M14.5 25.5c3.2-2.6 6.3-2.6 9.5 0s6.3 2.6 9.5 0" fill="none" stroke={sun} strokeWidth="3" strokeLinecap="round" />
      <path d="M18.5 30.5c1.9-1.4 3.7-1.4 5.5 0s3.6 1.4 5.5 0" fill="none" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/** Candeia: the clay oil lamp of the Nordeste, its flame lit coral, the old light the electrician keeps burning. */
function CandeiaMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const { primary, secondary } = business.pt.brand;
  const line = tone === "dark" ? "#F6F1EE" : secondary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M24 4c4.6 5.2 6.6 8.8 6.6 12.2a6.6 6.6 0 0 1-13.2 0c0-2.8 1.5-4.9 3.4-6.8.3 2.3 1.2 3.6 2.6 4.1-.7-3.4 0-6.4.6-9.5z" fill={primary} />
      <path d="M24 23v4" stroke={line} strokeWidth="2.8" strokeLinecap="round" />
      <path d="M7 28.5h30.5l5-3.5M7 28.5c0 6.4 7.6 10 17 10s15.5-3.6 16.6-9.6" fill="none" stroke={line} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.5 31c-4.2-.4-4.6-5.6-.8-6.2" fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M17 44h14" stroke={line} strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

function EsLogo(props: LogoProps) {
  const b = business.es;
  return <Wordmark {...props} label={b.name} name="Luz de Barrio" sub="Electricistas · Málaga" mark={<LuzDeBarrioMark size={props.size ?? 40} tone={props.tone ?? "light"} />} fontClass={fredoka.className} nameWeight={600} brand={b.brand} />;
}

function EnLogo(props: LogoProps) {
  const b = business.en;
  return <Wordmark {...props} label={b.name} name="Tidelight" sub="Electric · San Diego" mark={<TidelightMark size={props.size ?? 40} tone={props.tone ?? "light"} />} fontClass={dmSerif.className} nameWeight={400} brand={b.brand} />;
}

function PtLogo(props: LogoProps) {
  const b = business.pt;
  return <Wordmark {...props} label={b.name} name="Candeia" sub="Eletricistas · Recife" mark={<CandeiaMark size={props.size ?? 40} tone={props.tone ?? "light"} />} fontClass={baloo.className} nameWeight={700} brand={b.brand} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
