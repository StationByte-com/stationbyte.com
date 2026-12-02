import type { ReactNode } from "react";
import { Cormorant_Garamond, DM_Serif_Display } from "next/font/google";
import type { DemoBusiness, LogoProps } from "../types";
import { business } from "./content";
import { fraunces } from "./fonts";

/**
 * Logos for pintura-b. Taller Malva (es): a studio arch with one loose brush stroke across it, like a color swatch.
 * Rosewash Painting (en): a rose drawn in one brush line over a soft limewash swatch.
 * Ateliê Buganvília (pt): three papery bougainvillea bracts around tiny white flowers, over a loose brush stroke.
 */
const cormorant = Cormorant_Garamond({ subsets: ["latin"], preload: false, weight: ["600"], style: ["italic", "normal"], display: "swap" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], preload: false, weight: ["400"], display: "swap" });

function EsMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const { brand } = business.es;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      <path d="M8 44V22a16 16 0 0 1 32 0v22Z" fill={brand.primary} stroke={tone === "dark" ? brand.secondary : "none"} strokeWidth="1.5" />
      <path d="M14.5 34c3.5-6.5 6.5 3.5 10-3s6.5 2 9-2.5" fill="none" stroke={brand.secondary} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="16" r="2.2" fill={brand.secondary} />
    </svg>
  );
}

function EnMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const { brand } = business.en;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      {/* a soft limewash swatch, brushed on at a slight angle */}
      <path d="M3.5 9.5c11.5-3 30.5-4 41-1.5l-1.3 31.5c-11.5 2.5-28.5 3-39.7.5Z" fill={brand.secondary} opacity={tone === "dark" ? 0.95 : 0.8} transform="rotate(-5 24 24)" />
      {/* a rose drawn in one continuous brush line, with a leaf */}
      <g transform="translate(24 24) scale(1.45) translate(-25 -27)">
        <path d="M24.5 24.5c1.8-1.6 4.4-.2 3.8 2.3-.7 3.2-5.6 3.6-7.2.4-1.9-3.9 2-8 6.3-7.3 5 .8 7 6.6 4.4 10.6-2.8 4.3-9.6 5-13.2 1.4" fill="none" stroke={brand.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17.5 33.5c-2.5-.2-4.6-1.9-5.2-4.4 2.6-.4 4.8 1.4 5.2 4.4Z" fill={brand.primary} />
      </g>
    </svg>
  );
}

function PtMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const { brand } = business.pt;
  const bracts = [0, 120, 240];
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flex: "none", display: "block" }}>
      {bracts.map((a) => (
        <g key={a} transform={`rotate(${a} 24 21)`}>
          <path d="M24 21C16.5 16 16 6.5 24 3c8 3.5 7.5 13 0 18Z" fill={brand.primary} />
          <path d="M24 19.5V7.5" stroke={brand.secondary} strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
        </g>
      ))}
      <circle cx="24" cy="21" r="3.4" fill={brand.paper} />
      <circle cx="24" cy="21" r="1.3" fill={brand.secondary} />
      {/* a loose brush stroke under the bloom */}
      <path d="M9 42.5c5-4 9.5 1.5 15-1.5s9.5-2.5 15-1" fill="none" stroke={tone === "dark" ? brand.secondary : brand.primary} strokeWidth="3.6" strokeLinecap="round" opacity=".85" />
    </svg>
  );
}

function Wordmark({ b, mark, big, small, font, italic, size, tone, className }: { b: DemoBusiness; mark: ReactNode; big: string; small: string; font: string; italic?: boolean; size: number; tone: "light" | "dark"; className?: string }) {
  const ink = tone === "dark" ? "#FFFFFF" : b.brand.ink;
  return (
    <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.26), color: ink, whiteSpace: "nowrap" }}>
      {mark}
      <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.08), lineHeight: 1 }}>
        <span style={{ fontFamily: font, fontStyle: italic ? "italic" : undefined, fontWeight: italic ? 600 : 400, fontSize: Math.round(size * (italic ? 0.72 : 0.64)), letterSpacing: "-.01em" }}>{big}</span>
        <span style={{ fontSize: Math.max(9, Math.round(size * 0.22)), fontWeight: 600, letterSpacing: ".16em", textTransform: "uppercase", opacity: 0.72 }}>{small}</span>
      </span>
    </span>
  );
}

function EsLogo({ variant = "full", size = 36, tone = "light", className }: LogoProps) {
  const b = business.es;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex" }}>
        <EsMark size={size} tone={tone} />
      </span>
    );
  }
  return <Wordmark b={b} mark={<EsMark size={size} tone={tone} />} big={b.name} small="Pintura decorativa" font={cormorant.style.fontFamily} italic size={size} tone={tone} className={className} />;
}

function EnLogo({ variant = "full", size = 36, tone = "light", className }: LogoProps) {
  const b = business.en;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex" }}>
        <EnMark size={size} tone={tone} />
      </span>
    );
  }
  return <Wordmark b={b} mark={<EnMark size={size} tone={tone} />} big="Rosewash" small={`Painting · ${b.city}`} font={dmSerif.style.fontFamily} size={size} tone={tone} className={className} />;
}

function PtLogo({ variant = "full", size = 36, tone = "light", className }: LogoProps) {
  const b = business.pt;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={b.name} className={className} style={{ display: "inline-flex" }}>
        <PtMark size={size} tone={tone} />
      </span>
    );
  }
  return <Wordmark b={b} mark={<PtMark size={size} tone={tone} />} big="Buganvília" small="Ateliê de pintura" font={fraunces.style.fontFamily} italic size={size} tone={tone} className={className} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
