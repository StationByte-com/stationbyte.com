import type { ReactNode } from "react";
import { Lexend, Manrope, Outfit } from "next/font/google";
import type { DemoBusiness, LogoProps } from "../types";
import { business } from "./content";

/**
 * Logos for pintura-c. Manta y Brocha (es): a house with a dust sheet draped over it and a brush at the roof line.
 * Tidy Ladder Painting (en): a ladder leaning on the wall with a brush-stroke check beside it, the job signed off.
 * Casa Coberta Pinturas (pt): a dust sheet thrown over the house as its roof, keeping the armchair below covered.
 */
const outfit = Outfit({ subsets: ["latin"], preload: false, weight: ["500", "700"], display: "swap" });
const lexend = Lexend({ subsets: ["latin"], preload: false, weight: ["500", "600"], display: "swap" });
const manrope = Manrope({ subsets: ["latin"], preload: false, weight: ["500", "700"], display: "swap" });

function EsMark({ size }: { size: number }) {
  const { brand } = business.es;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <path d="M24 4.5 43 20.5V43H5V20.5Z" fill={brand.primary} stroke={brand.paper} strokeWidth="1.5" strokeLinejoin="round" />
      {/* brush */}
      <rect x="22.5" y="9" width="3" height="7" rx="1.2" fill={brand.paper} />
      <rect x="21" y="15.5" width="6" height="3" rx=".8" fill={brand.paper} />
      <path d="M21 18.5h6l-.6 4.5h-4.8Z" fill={brand.secondary} />
      {/* draped dust sheet */}
      <path d="M5 27.5Q24 20 43 27.5V39.5q-4.75 3.5-9.5 0t-9.5 0-9.5 0-9.5 0Z" fill={brand.secondary} />
      <path d="M15 26v12M33 26v12" stroke={brand.paper} strokeWidth="1.3" strokeLinecap="round" opacity=".45" />
    </svg>
  );
}

function EnMark({ size }: { size: number }) {
  const { brand } = business.en;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <rect x="2" y="2" width="44" height="44" rx="11" fill={brand.primary} />
      {/* a ladder leaning on the wall */}
      <path d="M11 41 19 7M21 41 29 7" stroke={brand.paper} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M12.9 33h10M14.8 25h10M16.6 17h10" stroke={brand.paper} strokeWidth="2.2" strokeLinecap="round" />
      {/* and the job signed off: a brush-stroke check */}
      <path d="M27.5 31.5 32 36l9-11" fill="none" stroke={brand.paper} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27.5 31.5 32 36l9-11" fill="none" stroke={brand.secondary} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PtMark({ size }: { size: number }) {
  const { brand } = business.pt;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <rect x="2" y="2" width="44" height="44" rx="11" fill={brand.primary} />
      {/* the dust sheet as a roof, its hem hanging in soft folds */}
      <path d="M6.5 25 24 9.5 41.5 25q-4.4 3.2-8.75 0t-8.75 0-8.75 0-8.75 0Z" fill={brand.secondary} stroke={brand.paper} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M24 10.5v14" stroke={brand.paper} strokeWidth="1.3" strokeLinecap="round" opacity=".5" />
      {/* the armchair kept safe underneath */}
      <path d="M17.5 38.5v-7a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v7" fill="none" stroke={brand.paper} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="14" y="33" width="20" height="5.5" rx="2" fill={brand.paper} />
    </svg>
  );
}

function Wordmark({ b, mark, big, small, font, size, tone, className }: { b: DemoBusiness; mark: ReactNode; big: string; small: string; font: string; size: number; tone: "light" | "dark"; className?: string }) {
  const ink = tone === "dark" ? "#FFFFFF" : b.brand.primary;
  return (
    <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.26), color: ink, whiteSpace: "nowrap" }}>
      {mark}
      <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.07), lineHeight: 1 }}>
        <span style={{ fontFamily: font, fontWeight: 700, fontSize: Math.round(size * 0.56), letterSpacing: "-.02em" }}>{big}</span>
        <span style={{ fontFamily: font, fontWeight: 500, fontSize: Math.max(9, Math.round(size * 0.23)), letterSpacing: ".14em", textTransform: "uppercase", opacity: 0.78 }}>{small}</span>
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
  return <Wordmark b={b} mark={<EsMark size={size} />} big={b.name} small={`Pintores · ${b.city}`} font={outfit.style.fontFamily} size={size} tone={tone} className={className} />;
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
  return <Wordmark b={b} mark={<EnMark size={size} />} big="Tidy Ladder" small={`Painting · ${b.city}`} font={lexend.style.fontFamily} size={size} tone={tone} className={className} />;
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
  return <Wordmark b={b} mark={<PtMark size={size} />} big="Casa Coberta" small={`Pinturas · ${b.city}`} font={manrope.style.fontFamily} size={size} tone={tone} className={className} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
