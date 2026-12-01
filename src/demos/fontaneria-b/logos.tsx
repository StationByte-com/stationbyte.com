import type { ReactNode } from "react";
import { Manrope, Outfit, Plus_Jakarta_Sans } from "next/font/google";
import type { LogoProps } from "../types";
import { business } from "./business";

const manrope = Manrope({ subsets: ["latin"], preload: false, weight: ["800"] });
const outfit = Outfit({ subsets: ["latin"], preload: false, weight: ["700"] });

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], preload: false, weight: ["800"] });
const es = business.es.brand;
const en = business.en.brand;
const pt = business.pt.brand;

/** Symbol + name + trade line. `size` is the symbol's height; the text scales from it. */
function Wordmark({ name, label = name, line, mark, size, tone, className, font, weight }: { name: string; label?: string; line: string; mark: ReactNode; size: number; tone: "light" | "dark"; className?: string; font: string; weight: number }) {
  const dark = tone === "dark";
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: size * 0.28, lineHeight: 1, whiteSpace: "nowrap" }}>
      {mark}
      <span style={{ display: "flex", flexDirection: "column", gap: size * 0.1 }}>
        <span style={{ fontFamily: font, fontWeight: weight, fontSize: size * 0.58, letterSpacing: "-0.03em", color: dark ? "#FFFFFF" : undefined }}>{name}</span>
        <span style={{ fontSize: Math.max(10, size * 0.25), fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", opacity: dark ? 0.8 : 0.7, color: dark ? "#FFFFFF" : undefined }}>{line}</span>
      </span>
    </span>
  );
}

/** Cuenta Clara: a receipt with a torn edge, a water drop printed on it and two total lines. */
function ReceiptMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const paper = tone === "dark" ? "#FFFFFF" : es.primary;
  const print = tone === "dark" ? es.primary : "#FFFFFF";
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M9 3h30v41l-5-3-5 3-5-3-5 3-5-3-5 3Z" fill={paper} />
      <path d="M24 9c-2.6 3.4-6 7-6 10.3a6 6 0 0 0 12 0C30 16 26.6 12.4 24 9Z" fill={print} />
      <path d="M15 31h18M15 36h11" stroke={print} strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

/** Paper Trail: a page with a folded corner, a dashed pipe run tracing down it and ending in a water drop. */
function TrailMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const page = tone === "dark" ? "#FFFFFF" : en.secondary;
  const drop = tone === "dark" ? "#7FD8B4" : en.primary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M8 4h22l10 10v30H8Z" fill="none" stroke={page} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M30 4v10h10" fill="none" stroke={page} strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M14 11h9v10h-6v9h11" fill="none" stroke={drop} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3.2" />
      <path d="M32 27c-2.2 2.9-4.6 5.5-4.6 8a4.6 4.6 0 0 0 9.2 0c0-2.5-2.4-5.1-4.6-8Z" fill={drop} />
    </svg>
  );
}

/** Conta Limpa: a green price tag with a water drop cut out of it and a small "paid" tick by the eyelet. */
function TagMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const tag = tone === "dark" ? "#FFFFFF" : pt.primary;
  const cut = tone === "dark" ? pt.secondary : "#FFFFFF";
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M4 24 16 8h24a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H16Z" fill={tag} />
      <circle cx="14" cy="24" r="3.2" fill={cut} />
      <path d="M30 13c-3 3.9-6.6 7.8-6.6 11.6a6.6 6.6 0 0 0 13.2 0C36.6 20.8 33 16.9 30 13Z" fill={cut} />
      <path d="M26.5 25.5l2.6 2.6 4.6-5.2" fill="none" stroke={tag} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EsLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <ReceiptMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.es.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name={business.es.name} line="Fontanería · Málaga" mark={mark} size={size} tone={tone} className={className} font={manrope.style.fontFamily} weight={800} />;
}

function EnLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <TrailMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.en.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name="Paper Trail" label={business.en.name} line="Plumbing · Columbus" mark={mark} size={size} tone={tone} className={className} font={outfit.style.fontFamily} weight={700} />;
}

function PtLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <TagMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.pt.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name={business.pt.name} line="Encanador · GO" mark={mark} size={size} tone={tone} className={className} font={jakarta.style.fontFamily} weight={800} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
