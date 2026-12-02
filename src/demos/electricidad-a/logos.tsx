import type { ReactNode } from "react";
import { Big_Shoulders, Chakra_Petch, Saira_Stencil } from "next/font/google";
import type { DemoBrand, LogoProps } from "../types";
import { business } from "./content";

const stencil = Saira_Stencil({ subsets: ["latin"], preload: false, weight: "700" });
const chakra = Chakra_Petch({ subsets: ["latin"], preload: false, weight: ["600", "700"] });
const shoulders = Big_Shoulders({ subsets: ["latin"], preload: false, weight: "800" });

/** Symbol + wordmark. `size` is the symbol's height; the name and trade line scale from it. */
function Wordmark({ label, name, sub, mark, fontClass, nameWeight, size, tone, variant, className, uppercase, brand }: { brand: DemoBrand; label: string; name: string; sub: string; mark: ReactNode; fontClass: string; nameWeight: number; size: number; tone: "light" | "dark"; variant: "full" | "mark"; className?: string; uppercase?: boolean }) {
  const ink = tone === "dark" ? "#F6F4EE" : brand.ink;
  return (
    <span role="img" aria-label={label} className={className} style={{ display: "inline-flex", alignItems: "center", gap: Math.round(size * 0.26), color: ink, lineHeight: 1, whiteSpace: "nowrap" }}>
      {mark}
      {variant === "full" && (
        <span style={{ display: "flex", flexDirection: "column", gap: Math.round(size * 0.1) }}>
          <span className={fontClass} style={{ fontSize: Math.round(size * 0.6), fontWeight: nameWeight, letterSpacing: "0.01em", textTransform: uppercase ? "uppercase" : undefined }}>
            {name}
          </span>
          <span style={{ fontSize: Math.max(9, Math.round(size * 0.22)), fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", opacity: 0.72 }}>{sub}</span>
        </span>
      )}
    </span>
  );
}

/** Fase Viva: a live sine wave (the "phase") crossing a charcoal disc ringed in safety yellow. */
function FaseVivaMark({ size }: { size: number }) {
  const { primary, secondary } = business.es.brand;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <circle cx="24" cy="24" r="22" fill={secondary} stroke={primary} strokeWidth="2.5" />
      <path d="M8 25c4-13 9-13 12 0s8 13 12 0 7-9 8-6" fill="none" stroke={primary} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="40" cy="19" r="3.2" fill={primary} />
    </svg>
  );
}

/** Ampwatch: a watch face that never stops, with a bolt for hands, the 24/7 call-out. */
function AmpwatchMark({ size }: { size: number }) {
  const { primary, secondary } = business.en.brand;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <rect x="18" y="1.5" width="12" height="6" rx="2" fill={primary} />
      <circle cx="24" cy="27" r="19.5" fill={primary} />
      <circle cx="24" cy="27" r="14.5" fill={secondary} />
      <path d="M24 14.5v3M36.5 27h-3M24 39.5v-3M11.5 27h3" stroke={primary} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M26.6 17.5 19.4 28.6h5.2l-2.2 8.9 7.6-12.1h-5.3z" fill={primary} />
    </svg>
  );
}

/** Volta Já: a "power's back" return arrow circling a bolt, safety yellow on graphite. */
function VoltaJaMark({ size }: { size: number }) {
  const { primary, secondary } = business.pt.brand;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 48 48" style={{ flex: "none" }}>
      <rect x="1" y="1" width="46" height="46" rx="12" fill={secondary} />
      <path d="M37 24a13 13 0 1 1-6.5-11.26" fill="none" stroke={primary} strokeWidth="4" />
      <path d="M35.2 15.6 28.4 16.3l3.2-6.4z" fill={primary} />
      <path d="M25.8 15.2l-6.3 9.9h4.4l-1.7 7.7 6.9-10.6h-4.6z" fill={primary} />
    </svg>
  );
}

function EsLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  return <Wordmark label={business.es.name} name="Fase Viva" sub="Electricistas 24 h" mark={<FaseVivaMark size={size} />} fontClass={stencil.className} nameWeight={700} size={size} tone={tone} variant={variant} className={className} uppercase brand={business.es.brand} />;
}

function EnLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  return <Wordmark label={business.en.name} name="Ampwatch" sub="Electric · 24/7" mark={<AmpwatchMark size={size} />} fontClass={chakra.className} nameWeight={700} size={size} tone={tone} variant={variant} className={className} uppercase brand={business.en.brand} />;
}

function PtLogo({ variant = "full", size = 40, tone = "light", className }: LogoProps) {
  return <Wordmark label={business.pt.name} name="Volta Já" sub="Eletricistas 24 h" mark={<VoltaJaMark size={size} />} fontClass={shoulders.className} nameWeight={800} size={size} tone={tone} variant={variant} className={className} uppercase brand={business.pt.brand} />;
}

export const logos = { es: EsLogo, en: EnLogo, pt: PtLogo };
