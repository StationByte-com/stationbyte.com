import type { ReactNode } from "react";
import { Bree_Serif, DM_Serif_Display, Lora } from "next/font/google";
import type { LogoProps } from "../types";
import { business } from "./business";

const dmSerif = DM_Serif_Display({ subsets: ["latin"], preload: false, weight: ["400"] });
const lora = Lora({ subsets: ["latin"], preload: false, weight: ["600"] });

const bree = Bree_Serif({ subsets: ["latin"], preload: false, weight: ["400"] });
const es = business.es.brand;
const en = business.en.brand;
const pt = business.pt.brand;

/** Symbol + name + trade line. `size` is the symbol's height; the text scales from it. */
function Wordmark({ name, label = name, line, mark, size, tone, className, font, weight }: { name: string; label?: string; line: string; mark: ReactNode; size: number; tone: "light" | "dark"; className?: string; font: string; weight: number }) {
  const dark = tone === "dark";
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: size * 0.28, lineHeight: 1, whiteSpace: "nowrap" }}>
      {mark}
      <span style={{ display: "flex", flexDirection: "column", gap: size * 0.12 }}>
        <span style={{ fontFamily: font, fontWeight: weight, fontSize: size * 0.6, letterSpacing: "-0.01em", color: dark ? "#FFFFFF" : undefined }}>{name}</span>
        <span style={{ fontSize: Math.max(10, size * 0.25), fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", opacity: dark ? 0.8 : 0.7, color: dark ? "#FFFFFF" : undefined }}>{line}</span>
      </span>
    </span>
  );
}

/** La Llave Azul: a blue key whose round head holds a water drop. */
function KeyMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const key = tone === "dark" ? "#FFFFFF" : es.primary;
  const drop = tone === "dark" ? "#9DB7F5" : es.secondary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <circle cx="15" cy="24" r="10" fill="none" stroke={key} strokeWidth="4.5" />
      <path d="M15 17.5c-2 2.6-4.3 5.1-4.3 7.4a4.3 4.3 0 0 0 8.6 0c0-2.3-2.3-4.8-4.3-7.4Z" fill={drop} />
      <path d="M25 24h20M37 24v7M43 24v5" fill="none" stroke={key} strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** Porch Light: a wall lantern on its bracket, a water drop glowing inside it as the flame, with two light rays. */
function LanternMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const frame = tone === "dark" ? "#FFFFFF" : en.secondary;
  const glow = tone === "dark" ? "#8FC3EA" : en.primary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M6 10v22M6 15h8" fill="none" stroke={frame} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M17 13h16l-3-6H20Z" fill={frame} />
      <rect x="15.5" y="14.5" width="19" height="23" rx="2.5" fill="none" stroke={frame} strokeWidth="3.2" />
      <path d="M25 19c-2.2 2.9-4.6 5.5-4.6 8a4.6 4.6 0 0 0 9.2 0c0-2.5-2.4-5.1-4.6-8Z" fill={glow} />
      <path d="M19 41h12" stroke={frame} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M39.5 19.5l4-2M40 27h4.5M39.5 34.5l4 2" stroke={glow} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

/** Cacimba: a backland well seen from the side, a stone wall under a timber frame and a drop on the rope. */
function CacimbaMark({ size, tone }: { size: number; tone: "light" | "dark" }) {
  const frame = tone === "dark" ? "#FFFFFF" : pt.secondary;
  const water = tone === "dark" ? "#A9B8F2" : pt.primary;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <path d="M10 27V6M38 27V6M6 6h36" fill="none" stroke={frame} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M24 6v6" stroke={frame} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M24 12.5c-1.9 2.5-4 4.8-4 6.9a4 4 0 0 0 8 0c0-2.1-2.1-4.4-4-6.9Z" fill={water} />
      <path d="M6 27h36v11a6 6 0 0 1-6 6H12a6 6 0 0 1-6-6Z" fill={water} />
      <path d="M6 35h36M17 27v8M31 27v8M24 35v9" stroke={tone === "dark" ? pt.secondary : "#FFFFFF"} strokeWidth="2" />
    </svg>
  );
}

function EsLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <KeyMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.es.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name={business.es.name} line="Fontanería · Málaga" mark={mark} size={size} tone={tone} className={className} font={dmSerif.style.fontFamily} weight={400} />;
}

function EnLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <LanternMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.en.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name="Porch Light" label={business.en.name} line="Plumbing · Tampa" mark={mark} size={size} tone={tone} className={className} font={lora.style.fontFamily} weight={600} />;
}

function PtLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  const mark = <CacimbaMark size={size} tone={tone} />;
  if (variant === "mark") return <span role="img" aria-label={business.pt.name} className={className} style={{ display: "inline-flex" }}>{mark}</span>;
  return <Wordmark name="Cacimba" label={business.pt.name} line="Encanamentos" mark={mark} size={size} tone={tone} className={className} font={bree.style.fontFamily} weight={400} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
