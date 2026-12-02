import type { ReactNode } from "react";
import { Barlow_Condensed, Oswald, Space_Grotesk } from "next/font/google";
import type { DemoBusiness, LogoProps } from "../types";
import { business } from "./content";

/**
 * Logos for pintura-a. Línea Limpia (es): a roll of painter's tape pulling out a dead-straight strip, the clean
 * line of the name. Bluetape Painting Co. (en): a roll of blue painter’s tape laying a strip with a torn end, under a crisp painted edge.
 * Duas Demãos Pinturas (pt): a roller that has just laid two stripes, the first coat lighter, the second full.
 */
const barlow = Barlow_Condensed({ subsets: ["latin"], preload: false, weight: ["600", "800"], display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], preload: false, weight: ["500", "700"], display: "swap" });
const oswald = Oswald({ subsets: ["latin"], preload: false, weight: ["500", "700"], display: "swap" });

function EsMark({ size }: { size: number }) {
  const { brand } = business.es;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <rect width="48" height="48" rx="11" fill={brand.primary} />
      {/* tape roll */}
      <circle cx="18" cy="21" r="9.5" fill="none" stroke={brand.secondary} strokeWidth="5" />
      <circle cx="18" cy="21" r="4" fill={brand.paper} />
      {/* the strip pulled off the roll: one straight, clean edge */}
      <path d="M18 28.5h22.5v5H18z" fill={brand.secondary} />
      <path d="M8 39h32" stroke={brand.paper} strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

function EnMark({ size }: { size: number }) {
  const { brand } = business.en;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <rect width="48" height="48" rx="11" fill={brand.secondary} />
      {/* a fresh strip of tape pulled off the bottom of the roll, torn end on the right */}
      <path d="M17 27.5h24l-2.4 2.25 2.4 2.25-2.4 2.25 2.4 2.25H17z" fill={brand.primary} />
      {/* the roll: thick band, open core */}
      <circle cx="16" cy="23" r="10.5" fill={brand.primary} />
      <circle cx="16" cy="23" r="4.6" fill={brand.secondary} />
      <circle cx="16" cy="23" r="7.6" fill="none" stroke={brand.paper} strokeWidth="1.2" opacity=".35" />
      {/* the crisp painted edge the tape leaves behind */}
      <path d="M30 20h11" stroke={brand.ink} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

function PtMark({ size }: { size: number }) {
  const { brand } = business.pt;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <rect width="48" height="48" rx="11" fill={brand.primary} />
      {/* two coats: the first lighter, the second laid over it */}
      <rect x="8" y="19" width="12" height="21" rx="2.5" fill={brand.secondary} opacity=".5" />
      <rect x="17" y="19" width="12" height="21" rx="2.5" fill={brand.secondary} />
      {/* roller head above the stripes, frame and handle on the right */}
      <rect x="8" y="8" width="23" height="8.5" rx="3" fill={brand.paper} />
      <path d="M31 12.2h5v9" fill="none" stroke={brand.paper} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="33.5" y="20.5" width="5" height="19.5" rx="2.2" fill={brand.paper} />
    </svg>
  );
}

function Wordmark({ b, mark, big, small, font, upper, size, tone, className }: { b: DemoBusiness; mark: ReactNode; big: string; small: string; font: string; upper?: boolean; size: number; tone: "light" | "dark"; className?: string }) {
  const ink = tone === "dark" ? "#FFFFFF" : b.brand.ink;
  return (
    <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.28), color: ink, whiteSpace: "nowrap" }}>
      {mark}
      <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.06), lineHeight: 1 }}>
        <span style={{ fontFamily: font, fontWeight: upper ? 800 : 700, fontSize: Math.round(size * (upper ? 0.66 : 0.6)), letterSpacing: upper ? ".02em" : "-.02em", textTransform: upper ? "uppercase" : undefined }}>{big}</span>
        <span style={{ fontFamily: font, fontWeight: upper ? 600 : 500, fontSize: Math.max(9, Math.round(size * 0.25)), letterSpacing: ".14em", textTransform: "uppercase", opacity: 0.75 }}>{small}</span>
      </span>
    </span>
  );
}

function EsLogo({ variant = "full", size = 36, tone = "light", className }: LogoProps) {
  const b = business.es;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex" }}>
        <EsMark size={size} />
      </span>
    );
  }
  return <Wordmark b={b} mark={<EsMark size={size} />} big={b.name} small={`Pintores · ${b.city}`} font={barlow.style.fontFamily} upper size={size} tone={tone} className={className} />;
}

function EnLogo({ variant = "full", size = 36, tone = "light", className }: LogoProps) {
  const b = business.en;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex" }}>
        <EnMark size={size} />
      </span>
    );
  }
  return <Wordmark b={b} mark={<EnMark size={size} />} big="Bluetape" small={`Painting Co. · ${b.city}`} font={grotesk.style.fontFamily} size={size} tone={tone} className={className} />;
}

function PtLogo({ variant = "full", size = 36, tone = "light", className }: LogoProps) {
  const b = business.pt;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex" }}>
        <PtMark size={size} />
      </span>
    );
  }
  return <Wordmark b={b} mark={<PtMark size={size} />} big="Duas Demãos" small="Pinturas · RJ" font={oswald.style.fontFamily} upper size={size} tone={tone} className={className} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
