import type { ReactNode } from "react";
import { Fraunces, Sora, Space_Grotesk } from "next/font/google";
import type { DemoBrand, LogoProps } from "../types";
import { business } from "./content";

const sora = Sora({ subsets: ["latin"], preload: false, weight: ["700"] });
const fraunces = Fraunces({ subsets: ["latin"], preload: false, weight: ["600"] });
const grotesk = Space_Grotesk({ subsets: ["latin"], preload: false, weight: ["700"] });

type WordmarkProps = LogoProps & { label: string; name: string; sub: string; mark: ReactNode; fontClass: string; nameWeight: number; nameSpacing: string; brand: DemoBrand };

/** Symbol + wordmark. `size` is the symbol's height; the name and trade line scale from it. */
function Wordmark({ label, name, sub, mark, fontClass, nameWeight, nameSpacing, brand, size = 40, tone = "light", variant = "full", className }: WordmarkProps) {
  const ink = tone === "dark" ? "#F4F5F8" : brand.ink;
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.28), color: ink, lineHeight: 1, whiteSpace: "nowrap" }}>
      {mark}
      {variant === "full" && (
        <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.1) }}>
          <span className={fontClass} style={{ fontSize: Math.round(size * 0.56), fontWeight: nameWeight, letterSpacing: nameSpacing }}>
            {name}
          </span>
          <span style={{ fontSize: Math.max(9, Math.round(size * 0.22)), fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.7 }}>{sub}</span>
        </span>
      )}
    </span>
  );
}

/** Calibra: a test meter's dial with its needle, the instrument behind every certificate. */
function CalibraMark({ size }: { size: number }) {
  const { primary, secondary, onPrimary } = business.es.brand;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <circle cx="24" cy="24" r="23" fill={primary} />
      <path d="M10.5 31a14 14 0 1 1 27 0" fill="none" stroke={secondary} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M24 11.5v3.5M14.6 15.6l2.4 2.4M33.4 15.6 31 18" stroke={onPrimary} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M24 30.5 32.5 19" stroke={onPrimary} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="24" cy="30.5" r="3.6" fill={onPrimary} />
      <path d="M15 38h18" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Codeworthy: an inspector's check mark whose long stroke turns into a bolt, work that passes first time. */
function CodeworthyMark({ size }: { size: number }) {
  const { primary, secondary, onPrimary } = business.en.brand;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <rect x="1" y="1" width="46" height="46" rx="11" fill={primary} />
      <circle cx="24" cy="24" r="16.5" fill="none" stroke={onPrimary} strokeWidth="2.4" strokeDasharray="3.2 3.2" />
      <path d="M14.5 24.5l6 6" stroke={onPrimary} strokeWidth="4" strokeLinecap="round" />
      <path d="M33.8 11.5 22.6 28.2h6.2l-3.4 9.6 10.4-15.4h-6.2z" fill={secondary} />
    </svg>
  );
}

/** Tensão Exata: a sine wave crossing dead center of a crosshair, the reading taken exactly. */
function TensaoExataMark({ size }: { size: number }) {
  const { primary, secondary, onPrimary } = business.pt.brand;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <rect x="1" y="1" width="46" height="46" rx="10" fill={primary} />
      <circle cx="24" cy="24" r="13" fill="none" stroke={onPrimary} strokeWidth="2.6" />
      <path d="M24 5.5v6M24 36.5v6" stroke={onPrimary} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7 24c2.9-7.5 5.8-7.5 8.5 0s5.6 7.5 8.5 0 5.6-7.5 8.5 0 5.6 7.5 8.5 0" fill="none" stroke={secondary} strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="24" cy="24" r="3" fill={onPrimary} />
    </svg>
  );
}

function EsLogo(props: LogoProps) {
  const b = business.es;
  return <Wordmark {...props} label={b.name} name="Calibra" sub="Electricidad · Córdoba" mark={<CalibraMark size={props.size ?? 40} />} fontClass={sora.className} nameWeight={700} nameSpacing="-0.02em" brand={b.brand} />;
}

function EnLogo(props: LogoProps) {
  const b = business.en;
  return <Wordmark {...props} label={b.name} name="Codeworthy" sub="Electric · Denver" mark={<CodeworthyMark size={props.size ?? 40} />} fontClass={fraunces.className} nameWeight={600} nameSpacing="-0.01em" brand={b.brand} />;
}

function PtLogo(props: LogoProps) {
  const b = business.pt;
  return <Wordmark {...props} label={b.name} name="Tensão Exata" sub="Elétrica · Campinas" mark={<TensaoExataMark size={props.size ?? 40} />} fontClass={grotesk.className} nameWeight={700} nameSpacing="-0.035em" brand={b.brand} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
