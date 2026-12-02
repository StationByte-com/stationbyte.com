import type { ComponentType, ReactNode } from "react";
import { Gabarito, Space_Grotesk, Young_Serif } from "next/font/google";
import type { LogoProps } from "../types";
import { business } from "./business";

const grotesk = Space_Grotesk({ subsets: ["latin"], preload: false, weight: ["500", "700"], display: "swap" });
const youngSerif = Young_Serif({ subsets: ["latin"], preload: false, weight: "400", display: "swap" });
const gabarito = Gabarito({ subsets: ["latin"], preload: false, weight: ["800"], display: "swap" });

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

/** Cota Cero: a monoline house standing on a plan's dimension line, with the "level 0" triangle under it. */
function CotaMark({ size, dark }: MarkProps) {
  const line = dark ? es.paper : es.ink;
  const accent = dark ? es.secondary : es.primary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <path d="M10 31V18.5L24 8l14 10.5V31" fill="none" stroke={line} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M20 31v-8.5h8V31" fill="none" stroke={accent} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M4 35.5h40M4 32v7M44 32v7" fill="none" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M18 40h12l-6 7z" fill={accent} />
    </svg>
  );
}

/** Ledgerline: a house drawn on ledger paper. Ruled lines fill the walls, a tick closes the last line, and the double rule under it is the total that doesn't change. */
function LedgerMark({ size, dark }: MarkProps) {
  const line = dark ? en.paper : en.ink;
  const rule = dark ? tint(en.primary, 0.45) : en.primary;
  const total = en.secondary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <path d="M5 21 24 6l19 15" fill="none" stroke={line} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M10 17.5V39h28V17.5" fill="none" stroke={line} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M15.5 23.5h17M15.5 29h17M15.5 34.5h8.5" stroke={rule} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M26.5 33.5l2.6 2.6 5-5.4" fill="none" stroke={rule} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 43h38M5 46.5h38" stroke={total} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Gabarito ("template", and the answer key that marks every answer right): a carpenter's square with measuring ticks, holding a roof and a tick. */
function SquareMark({ size, dark }: MarkProps) {
  const line = dark ? pt.paper : pt.ink;
  const accent = dark ? pt.secondary : pt.primary;
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false" style={{ display: "block", flex: "none" }}>
      <path d="M5 4h8v31h30v8H5z" fill={line} />
      <path d="M13 10h-3.5M13 16h-3.5M13 22h-3.5M13 28h-3.5M19 35v3.5M25 35v3.5M31 35v3.5M37 35v3.5" stroke={dark ? pt.ink : pt.paper} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19 19.5 30.5 10 42 19.5" fill="none" stroke={accent} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23.5 24.5l4.5 4.5 9-9" fill="none" stroke={accent} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Symbol + wordmark. `size` is the symbol's height; the type scales from it. */
function Lockup({
  props,
  label,
  word,
  line,
  mark,
  font,
  weight,
  tracking,
  ink,
}: {
  props: LogoProps;
  label: string;
  word: ReactNode;
  line: string;
  mark: ComponentType<MarkProps>;
  font: string;
  weight: number;
  tracking: string;
  ink: string;
}) {
  const { variant = "full", size = 40, tone = "light", className } = props;
  const dark = tone === "dark";
  const Mark = mark;
  if (variant === "mark") {
    return (
      <span role="img" aria-label={label} className={className} style={{ display: "inline-flex" }}>
        <Mark size={size} dark={dark} />
      </span>
    );
  }
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.26), color: dark ? "#FFFFFF" : ink, whiteSpace: "nowrap", lineHeight: 1 }}>
      <Mark size={size} dark={dark} />
      <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.1) }}>
        <span style={{ fontFamily: font, fontWeight: weight, fontSize: Math.round(size * 0.56), letterSpacing: tracking }}>{word}</span>
        <span className="logo-tagline" style={{ fontFamily: grotesk.style.fontFamily, fontWeight: 500, fontSize: Math.max(9, Math.round(size * 0.21)), letterSpacing: ".16em", textTransform: "uppercase", opacity: 0.78 }}>{line}</span>
      </span>
    </span>
  );
}

function EsLogo(props: LogoProps) {
  return (
    <Lockup
      props={props}
      label={business.es.name}
      word={<>Cota<span style={{ color: props.tone === "dark" ? es.secondary : es.primary }}>·</span>Cero</>}
      line="Reformas · Valencia"
      mark={CotaMark}
      font={grotesk.style.fontFamily}
      weight={700}
      tracking="-.02em"
      ink={es.ink}
    />
  );
}

function EnLogo(props: LogoProps) {
  return (
    <Lockup
      props={props}
      label={business.en.name}
      word="Ledgerline"
      line="Remodeling · Austin, TX"
      mark={LedgerMark}
      font={youngSerif.style.fontFamily}
      weight={400}
      tracking="-.01em"
      ink={en.ink}
    />
  );
}

function PtLogo(props: LogoProps) {
  return (
    <Lockup
      props={props}
      label={business.pt.name}
      word="Gabarito"
      line="Reformas · Curitiba"
      mark={SquareMark}
      font={gabarito.style.fontFamily}
      weight={800}
      tracking="-.025em"
      ink={pt.ink}
    />
  );
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
