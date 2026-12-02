import type { ReactNode } from "react";
import { Oswald, Saira_Semi_Condensed, Sora } from "next/font/google";
import type { LogoProps } from "../types";
import { business } from "./business";

const sora = Sora({ subsets: ["latin"], preload: false, weight: ["800"] });
const oswald = Oswald({ subsets: ["latin"], preload: false, weight: ["600"] });

const saira = Saira_Semi_Condensed({ subsets: ["latin"], preload: false, weight: ["800"] });
const es = business.es.brand;
const en = business.en.brand;
const pt = business.pt.brand;

/** Symbol + name + trade line. `size` is the symbol's height; the text scales from it. */
function Wordmark({ name, label = name, line, mark, size, tone, className, font, weight, upper }: { name: string; label?: string; line: string; mark: ReactNode; size: number; tone: "light" | "dark"; className?: string; font: string; weight: number; upper?: boolean }) {
  const dark = tone === "dark";
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: size * 0.28, lineHeight: 1, whiteSpace: "nowrap" }}>
      {mark}
      <span style={{ display: "flex", flexDirection: "column", gap: size * 0.1 }}>
        <span style={{ fontFamily: font, fontWeight: weight, fontSize: size * 0.56, letterSpacing: upper ? "0.03em" : "-0.02em", textTransform: upper ? "uppercase" : undefined, color: dark ? "#FFFFFF" : undefined }}>{name}</span>
        <span style={{ fontSize: Math.max(10, size * 0.26), fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", opacity: dark ? 0.8 : 0.7, color: dark ? "#FFFFFF" : undefined }}>{line}</span>
      </span>
    </span>
  );
}

/** Junta Seca: an orange drop with a white O-ring (the "junta") set in it, sitting on a level line. */
function JuntaMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M24 3.5C19 10 10 19.5 10 28.5a14 14 0 0 0 28 0C38 19.5 29 10 24 3.5Z" fill={es.primary} />
      <circle cx="24" cy="28.5" r="6.2" fill="none" stroke="#FFFFFF" strokeWidth="3.6" />
      <path d="M8 45.5h32" stroke={tone === "dark" ? "#FFFFFF" : es.secondary} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Sundog: a navy sun halo with two orange "sundogs" glowing on either side and a water drop as the sun. */
function SundogMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const halo = tone === "dark" ? "#FFFFFF" : en.secondary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <circle cx="24" cy="25" r="15" fill="none" stroke={halo} strokeWidth="3.4" />
      <path d="M24 14.5c-2.9 3.7-6.3 7.4-6.3 10.9a6.3 6.3 0 0 0 12.6 0c0-3.5-3.4-7.2-6.3-10.9Z" fill={en.primary} />
      <path d="M4.5 25 9 20.5 13.5 25 9 29.5ZM34.5 25 39 20.5 43.5 25 39 29.5Z" fill={en.primary} stroke={tone === "dark" ? "transparent" : "#FFFFFF"} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M24 3.5v4" stroke={en.primary} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Registro Certo: a navy pipe with an orange gate-valve wheel on top, a white tick set inside the wheel. */
function RegistroMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const pipe = tone === "dark" ? "#FFFFFF" : pt.secondary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M4 40h40" stroke={pipe} strokeWidth="6" strokeLinecap="round" />
      <path d="M24 31v9" stroke={pipe} strokeWidth="5" />
      <circle cx="24" cy="17" r="14" fill={pt.primary} />
      <path d="M17 17.5l5 5 9-10" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EsLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <JuntaMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.es.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name={business.es.name} line="Fontanería · Málaga" mark={mark} size={size} tone={tone} className={className} font={sora.style.fontFamily} weight={800} />;
}

function EnLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <SundogMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.en.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name="Sundog" label={business.en.name} line="Plumbing · Phoenix" mark={mark} size={size} tone={tone} className={className} font={oswald.style.fontFamily} weight={600} upper />;
}

function PtLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <RegistroMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.pt.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name={business.pt.name} line="Encanador · SP" mark={mark} size={size} tone={tone} className={className} font={saira.style.fontFamily} weight={800} upper />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
