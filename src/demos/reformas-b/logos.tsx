import type { ComponentType } from "react";
import { DM_Serif_Display, Gloock, Instrument_Serif } from "next/font/google";
import type { LogoProps } from "../types";
import { business } from "./business";
import { manrope } from "./fonts";

const instrument = Instrument_Serif({ subsets: ["latin"], preload: false, weight: "400", display: "swap" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], preload: false, weight: "400", display: "swap" });
const gloock = Gloock({ subsets: ["latin"], preload: false, weight: "400", display: "swap" });

const es = business.es.brand;
const en = business.en.brand;
const pt = business.pt.brand;

/** A lighter version of a brand color (mixed with white), for marks drawn on dark backgrounds. */
function tint(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount).toString(16).padStart(2, "0");
  return `#${mix(n >> 16)}${mix((n >> 8) & 255)}${mix(n & 255)}`;
}

type MarkProps = { size: number; dark: boolean };

/** Acebuche (wild olive): two olive leaves meet as a roof over a doorway, with the olive itself at the threshold. */
function AcebucheMark({ size, dark }: MarkProps) {
  const leaf = dark ? tint(es.primary, 0.62) : es.primary;
  const fruit = dark ? tint(es.secondary, 0.5) : es.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <ellipse cx="14.5" cy="17" rx="11.5" ry="4.4" transform="rotate(-36 14.5 17)" fill={leaf} />
      <ellipse cx="33.5" cy="17" rx="11.5" ry="4.4" transform="rotate(36 33.5 17)" fill={leaf} />
      <path d="M11 27v16h26V27" fill="none" stroke={leaf} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 26.5v4" stroke={leaf} strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="24" cy="36" rx="4.2" ry="5.2" fill={fruit} />
    </svg>
  );
}

/** Tabby & Pine: a Charleston fanlight over a door, its frame in tabby (oyster-shell lime) dots, with a pine cone at the hub. */
function FanlightMark({ size, dark }: MarkProps) {
  const stone = dark ? tint(en.primary, 0.78) : en.primary;
  const pine = dark ? tint(en.secondary, 0.45) : en.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <path d="M7 25a17 17 0 0 1 34 0Z" fill="none" stroke={stone} strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 25 12.5 14M24 25l-4.5-15M24 25l4.5-15M24 25l11.5-11" stroke={stone} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10 25v19M38 25v19M6 44h36" stroke={stone} strokeWidth="3" strokeLinecap="round" />
      <path d="M18 30h12v14H18z" fill="none" stroke={stone} strokeWidth="1.8" />
      <g fill={stone}>
        <circle cx="21.5" cy="34" r="1" />
        <circle cx="26.5" cy="36.5" r="1" />
        <circle cx="22.5" cy="40" r="1" />
      </g>
      <path d="M24 16.5c3.2 1.6 4.6 4.6 4.6 7.4 0 1.6-2 2.4-4.6 2.4s-4.6-.8-4.6-2.4c0-2.8 1.4-5.8 4.6-7.4Z" fill={pine} />
      <path d="M20.6 21.6 24 23.4l3.4-1.8M20 24.6l4 2 4-2" fill="none" stroke={dark ? en.ink : en.paper} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Garapuvu, Florianópolis's tree: a round crown with its yellow flowers over a doorway, standing in the canoe carved from its trunk. */
function GarapuvuMark({ size, dark }: MarkProps) {
  const leaf = dark ? tint(pt.primary, 0.6) : pt.primary;
  const flower = dark ? tint(pt.secondary, 0.45) : pt.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <circle cx="15" cy="15" r="7.5" fill={leaf} />
      <circle cx="33" cy="15" r="7.5" fill={leaf} />
      <circle cx="24" cy="11" r="8.5" fill={leaf} />
      <path d="M8 18h32v4H8z" fill={leaf} />
      <circle cx="15" cy="13" r="2.2" fill={flower} />
      <circle cx="24" cy="8" r="2.2" fill={flower} />
      <circle cx="33" cy="13" r="2.2" fill={flower} />
      <circle cx="21" cy="16" r="1.8" fill={flower} />
      <circle cx="28" cy="16.5" r="1.8" fill={flower} />
      <path d="M13 25v11h22V25" fill="none" stroke={leaf} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20.5 36v-7.5h7V36Z" fill={flower} />
      <path d="M4 39.5h40c-2.5 4-7 5.5-12 5.5H16c-5 0-9.5-1.5-12-5.5Z" fill={leaf} />
    </svg>
  );
}

function Lockup({ props, label, word, line, mark: Mark, font, ink, scale = 0.66 }: { props: LogoProps; label: string; word: string; line: string; mark: ComponentType<MarkProps>; font: string; ink: string; scale?: number }) {
  const { variant = "full", size = 40, tone = "light", className } = props;
  const dark = tone === "dark";
  if (variant === "mark") {
    return (
      <span role="img" aria-label={label} className={className} style={{ display: "inline-flex" }}>
        <Mark size={size} dark={dark} />
      </span>
    );
  }
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.28), color: dark ? "#F4F1EA" : ink, whiteSpace: "nowrap", lineHeight: 1 }}>
      <Mark size={size} dark={dark} />
      <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.1) }}>
        <span style={{ fontFamily: font, fontWeight: 400, fontSize: Math.round(size * scale), letterSpacing: "-.01em" }}>{word}</span>
        <span className="logo-tagline" style={{ fontFamily: manrope.style.fontFamily, fontWeight: 600, fontSize: Math.max(9, Math.round(size * 0.2)), letterSpacing: ".2em", textTransform: "uppercase", opacity: 0.72 }}>{line}</span>
      </span>
    </span>
  );
}

function EsLogo(props: LogoProps) {
  return <Lockup props={props} label={business.es.name} word="Acebuche" line="Estudio de reformas" mark={AcebucheMark} font={instrument.style.fontFamily} ink={es.ink} />;
}

function EnLogo(props: LogoProps) {
  return <Lockup props={props} label={business.en.name} word="Tabby & Pine" line="Design-build · Charleston" mark={FanlightMark} font={dmSerif.style.fontFamily} ink={en.ink} />;
}

function PtLogo(props: LogoProps) {
  return <Lockup props={props} label={business.pt.name} word="Garapuvu" line="Reformas · Florianópolis" mark={GarapuvuMark} font={gloock.style.fontFamily} ink={pt.ink} scale={0.5} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
