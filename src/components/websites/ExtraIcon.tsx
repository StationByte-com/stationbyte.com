/**
 * Icons for the one-off extras, each drawn from what the extra is: a new page, a second language, a Google Maps
 * pin, a brand palette. Ink strokes with one signal-blue part, in the site's line weight. Inside a `.group`,
 * hover plays one small move per icon (a page slides out, the bubbles swap, the pin drops, the swatches fan).
 */
type ExtraKey = "page" | "language" | "google" | "brand";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const move = "transition-transform duration-500 ease-station";

export default function ExtraIcon({ name, className = "size-11" }: { name: ExtraKey; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`shrink-0 overflow-visible text-ink ${className}`}>
      {name === "page" && (
        <>
          <rect x="8" y="10" width="22" height="30" rx="3" {...stroke} />
          <g className={`${move} group-hover:translate-x-[5px] group-hover:-translate-y-[3px]`}>
            <rect x="17" y="6" width="22" height="30" rx="3" {...stroke} fill="var(--color-paper)" />
            <path d="M22 14h12M22 19h12M22 24h7" {...stroke} />
            <circle cx="36" cy="34" r="6.5" fill="var(--color-signal)" />
            <path d="M36 31v6M33 34h6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          </g>
        </>
      )}
      {name === "language" && (
        <>
          <g className={`${move} group-hover:translate-x-[3px] group-hover:translate-y-[2px]`}>
            <path d="M6 9h20a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H15l-6 5v-5H6a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3Z" {...stroke} />
            <path d="M11 22l4-9 4 9M12.5 19h5" {...stroke} />
          </g>
          <g className={`${move} group-hover:-translate-x-[3px] group-hover:-translate-y-[2px]`}>
            <path d="M42 18H24a3 3 0 0 0-3 3v11a3 3 0 0 0 3 3h11l6 5v-5h1a3 3 0 0 0 3-3V21a3 3 0 0 0-3-3Z" fill="var(--color-signal)" />
            <path d="M28 24h10M33 22v2M36 24c-1 4-4 6-7 7M30 27c1.6 1.8 3.8 3.2 6 4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </g>
        </>
      )}
      {name === "google" && (
        <>
          <ellipse cx="24" cy="41" rx="9" ry="2.5" fill="var(--color-line)" />
          <g className={`${move} group-hover:-translate-y-[4px]`}>
            <path d="M24 39s-12-11.3-12-20a12 12 0 0 1 24 0c0 8.7-12 20-12 20Z" {...stroke} />
            <path d="m24 12 2 4.3 4.6.5-3.4 3.1 1 4.6-4.2-2.4-4.2 2.4 1-4.6-3.4-3.1 4.6-.5Z" fill="var(--color-signal)" />
          </g>
        </>
      )}
      {name === "brand" && (
        <>
          <g className={`${move} origin-[14px_40px] group-hover:-rotate-[14deg]`}>
            <rect x="8" y="10" width="12" height="30" rx="3" {...stroke} fill="var(--color-paper)" />
            <circle cx="14" cy="34" r="2.5" fill="currentColor" />
          </g>
          <g className={`${move} origin-[14px_40px] group-hover:rotate-[4deg]`}>
            <rect x="14" y="10" width="12" height="30" rx="3" transform="rotate(18 14 40)" fill="var(--color-signal)" />
          </g>
          <g className={`${move} origin-[14px_40px] group-hover:rotate-[22deg]`}>
            <rect x="14" y="10" width="12" height="30" rx="3" transform="rotate(36 14 40)" {...stroke} fill="var(--color-paper)" />
            <circle cx="20" cy="17" r="2.5" transform="rotate(36 14 40)" fill="currentColor" />
          </g>
        </>
      )}
    </svg>
  );
}
