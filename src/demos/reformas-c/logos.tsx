import type { ComponentType } from "react";
import { Baloo_2, Barlow_Condensed, Nunito } from "next/font/google";
import type { LogoProps } from "../types";
import { business } from "./business";
import { figtree } from "./fonts";

const baloo = Baloo_2({ subsets: ["latin"], preload: false, weight: ["800"], display: "swap" });
const barlow = Barlow_Condensed({ subsets: ["latin"], preload: false, weight: ["700"], display: "swap" });
const nunito = Nunito({ subsets: ["latin"], preload: false, weight: ["900"], display: "swap" });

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

/** Rajoleta ("little tile" in Valencian): a teal azulejo with a four-petal flower and orange corners. */
function TileMark({ size, dark }: MarkProps) {
  const tile = dark ? es.paper : es.primary;
  const petal = dark ? es.primary : es.paper;
  const accent = es.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <defs>
        <clipPath id="rajoleta-tile">
          <rect x="3" y="3" width="42" height="42" rx="9" />
        </clipPath>
      </defs>
      <rect x="3" y="3" width="42" height="42" rx="9" fill={tile} />
      <g clipPath="url(#rajoleta-tile)" fill={accent}>
        <circle cx="3" cy="3" r="8" />
        <circle cx="45" cy="3" r="8" />
        <circle cx="3" cy="45" r="8" />
        <circle cx="45" cy="45" r="8" />
      </g>
      <g fill={petal}>
        <ellipse cx="24" cy="15" rx="5.2" ry="7.5" />
        <ellipse cx="24" cy="33" rx="5.2" ry="7.5" />
        <ellipse cx="15" cy="24" rx="7.5" ry="5.2" />
        <ellipse cx="33" cy="24" rx="7.5" ry="5.2" />
      </g>
      <circle cx="24" cy="24" r="4.2" fill={accent} />
    </svg>
  );
}

/** Salal (the glossy evergreen shrub of Portland's woods): a monoline house with a salal leaf for a door, standing on a spirit level with the bubble dead center. */
function LevelMark({ size, dark }: MarkProps) {
  const line = dark ? tint(en.primary, 0.6) : en.primary;
  const bar = dark ? en.paper : en.ink;
  const vial = en.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <path d="M7 23 24 9l17 14" fill="none" stroke={line} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 19.5V33M36 19.5V33" stroke={line} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M24 19.5c4.6 3.2 5.2 9.6 0 13.5-5.2-3.9-4.6-10.3 0-13.5Z" fill={line} />
      <path d="M24 22.5v9M24 26.5l2.4-1.8M24 29l-2.4-1.8" fill="none" stroke={dark ? en.ink : en.paper} strokeWidth="1.2" strokeLinecap="round" />
      <rect x="3" y="34" width="42" height="10" rx="2.5" fill={bar} />
      <rect x="17" y="36.5" width="14" height="5" rx="2.5" fill={vial} />
      <circle cx="24" cy="39" r="1.6" fill={bar} />
    </svg>
  );
}

/** Tramela (the wooden turn-latch on a southern Brazilian door): a teal door with the latch swung across it, pivoting on a pink pin. */
function LatchMark({ size, dark }: MarkProps) {
  const door = dark ? pt.paper : pt.primary;
  const panel = dark ? pt.primary : pt.paper;
  const pin = pt.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <path d="M6 45V17a13 12 0 0 1 26 0v28Z" fill={door} />
      <path d="M11.5 41V18.5a7.5 7 0 0 1 15 0V41Z" fill="none" stroke={panel} strokeWidth="2.2" />
      <path d="M2 45h44" stroke={door} strokeWidth="3" strokeLinecap="round" />
      <rect x="22" y="23" width="24" height="8" rx="4" fill={pin} transform="rotate(-18 28 27)" />
      <circle cx="28" cy="27" r="2.3" fill={door} />
    </svg>
  );
}

function Lockup({ props, label, word, line, mark: Mark, font, ink, upper, scale }: { props: LogoProps; label: string; word: string; line: string; mark: ComponentType<MarkProps>; font: string; ink: string; upper?: boolean; scale: number }) {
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
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.24), color: dark ? "#FFFFFF" : ink, whiteSpace: "nowrap", lineHeight: 1 }}>
      <Mark size={size} dark={dark} />
      <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.06) }}>
        <span style={{ fontFamily: font, fontWeight: upper ? 700 : 800, fontSize: Math.round(size * scale), letterSpacing: upper ? ".04em" : "-.01em", textTransform: upper ? "uppercase" : undefined, lineHeight: 0.95 }}>{word}</span>
        <span className="logo-tagline" style={{ fontFamily: figtree.style.fontFamily, fontWeight: 600, fontSize: Math.max(9, Math.round(size * 0.2)), letterSpacing: ".16em", textTransform: "uppercase", opacity: 0.75 }}>{line}</span>
      </span>
    </span>
  );
}

function EsLogo(props: LogoProps) {
  return <Lockup props={props} label={business.es.name} word="rajoleta" line="Reformas · Valencia" mark={TileMark} font={baloo.style.fontFamily} ink={es.ink} scale={0.68} />;
}

function EnLogo(props: LogoProps) {
  return <Lockup props={props} label={business.en.name} word="Salal" line="Remodeling · Portland, OR" mark={LevelMark} font={barlow.style.fontFamily} ink={en.ink} upper scale={0.66} />;
}

function PtLogo(props: LogoProps) {
  return <Lockup props={props} label={business.pt.name} word="tramela" line="Reformas · Porto Alegre" mark={LatchMark} font={nunito.style.fontFamily} ink={pt.ink} scale={0.68} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
