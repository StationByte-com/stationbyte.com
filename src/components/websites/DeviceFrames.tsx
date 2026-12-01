import Image from "next/image";
import { devices } from "@/content/websites";

/**
 * Device mockups drawn at real proportions, so a screenshot taken at the device's own size sits in them unscaled
 * and uncropped. Every measure is in container units (cqw) of the device's own width, so the frame keeps its
 * proportions at any size it is shown.
 */

const M = devices.macbook;
const P = devices.iphone;
const pct = (a: number, b: number) => `${(a / b) * 100}%`;

/**
 * Body measurements from Apple's published specs, in millimetres. MacBook Pro 14" (M4): 312.6 mm wide with a
 * 14.2" 3024 × 1964 panel, so about 302.6 × 196.5 mm of glass, 5 mm side and top bezels, the camera notch as tall as
 * the menu bar, and a 15.5 mm thick base. iPhone 16: 71.6 × 147.6 mm with a 65.1 × 141.1 mm display, so a 3.25 mm
 * black border all round, 55-point display corners and the Dynamic Island 11 points from the top.
 */
const MB = {
  lid: 312.6,
  screenW: 302.6,
  screenH: 196.5,
  side: 5,
  top: 5,
  chin: 12,
  radius: 10,
  notch: 30,
  base: 15.5,
};
const IP = { body: 71.6, height: 147.6, border: 3.25, screen: 65.1 };
/** The lid as a share of the whole mockup's width: the base reads a little wider in a straight-on view. */
const LID = 0.9;
const lid = (mm: number) => `${(mm / MB.lid) * LID * 100}cqw`;

/** MacBook Pro 14": a 1512 × 982 point screen with the menu bar and notch, Safari's toolbar, the hinge and the base. */
export function MacBook({
  src,
  alt,
  url,
  sizes,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  url: string;
  sizes: string;
  /** "preload" for the one image that is the page's LCP; "eager" for other above-the-fold shots (no preload). */
  priority?: "preload" | "eager";
  className?: string;
}) {
  return (
    <div className={`@container ${className}`}>
      {/* The lid: an aluminium edge around black glass, rounded at the top corners only. */}
      <div
        className="relative mx-auto bg-[linear-gradient(180deg,#5d5e63,#2a2a2e_8%,#1d1d20)] p-[1px] shadow-[0_44px_80px_-44px_rgb(10_10_11/0.5)]"
        style={{
          width: `${LID * 100}%`,
          borderRadius: `${lid(MB.radius)} ${lid(MB.radius)} ${lid(2)} ${lid(2)}`,
        }}
      >
        <div
          className="relative bg-[#050506]"
          style={{
            padding: `${lid(MB.top)} ${lid(MB.side)} ${lid(MB.chin)}`,
            borderRadius: `calc(${lid(MB.radius)} - 1px) calc(${lid(MB.radius)} - 1px) ${lid(2)} ${lid(2)}`,
          }}
        >
          <div
            className="relative overflow-hidden bg-white"
            style={{
              aspectRatio: `${M.width} / ${M.height}`,
              borderRadius: `${lid(2.2)} ${lid(2.2)} 0 0`,
            }}
          >
            {/* The macOS menu bar runs beside the notch; Safari's toolbar sits below it. */}
            <div
              aria-hidden="true"
              className="flex items-center justify-end bg-[#ececec] px-[1.6cqw] text-[1cqw] font-medium text-[#1d1d1f]"
              style={{ height: pct(M.menuBar, M.height) }}
            >
              9:41
            </div>
            {/* Safari's toolbar: window controls and the address, nothing invented. */}
            <div
              className="flex items-center gap-[1.2cqw] border-b border-[#e3e3e3] bg-[#f6f6f6] px-[1.6cqw]"
              style={{ height: pct(M.toolbar, M.height) }}
            >
              <span aria-hidden="true" className="flex gap-[0.55cqw]">
                <span className="size-[0.95cqw] rounded-full bg-[#ff5f57]" />
                <span className="size-[0.95cqw] rounded-full bg-[#febc2e]" />
                <span className="size-[0.95cqw] rounded-full bg-[#28c840]" />
              </span>
              <span className="mx-auto flex max-w-[46%] items-center gap-[0.5cqw] truncate rounded-[0.6cqw] bg-[#e9e9eb] px-[1.4cqw] py-[0.45cqw] text-[1.15cqw] text-[#3c3c43]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 14"
                  className="h-[1.05cqw] w-auto shrink-0"
                  fill="currentColor"
                >
                  <path d="M3 6V4a3 3 0 0 1 6 0v2h.5A1.5 1.5 0 0 1 11 7.5v5A1.5 1.5 0 0 1 9.5 14h-7A1.5 1.5 0 0 1 1 12.5v-5A1.5 1.5 0 0 1 2.5 6H3Zm1.5 0h3V4a1.5 1.5 0 0 0-3 0v2Z" />
                </svg>
                <span className="truncate">{url}</span>
              </span>
              <span aria-hidden="true" className="w-[3.6cqw]" />
            </div>
            <div
              className="relative"
              style={{
                aspectRatio: `${M.width} / ${M.height - M.menuBar - M.toolbar}`,
              }}
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes={sizes}
                preload={priority === "preload"} loading={priority === "eager" ? "eager" : undefined}
                className="object-cover object-top"
              />
            </div>
          </div>
          {/* The notch: part of the black border, as tall as the menu bar, with the camera in it. */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 grid -translate-x-1/2 place-items-center bg-[#050506]"
            style={{
              top: lid(MB.top - 0.2),
              width: lid(MB.notch),
              height: `calc(${lid(MB.screenH)} * ${M.menuBar / M.height} + ${lid(0.2)})`,
              borderRadius: `0 0 ${lid(2.6)} ${lid(2.6)}`,
            }}
          >
            <span className="block aspect-square w-[6%] rounded-full bg-[radial-gradient(circle_at_35%_35%,#2c3446,#0b0d12_60%)]" />
          </span>
        </div>
      </div>
      {/* The hinge, then the base seen straight on: a thin aluminium slab with the opening notch in its top edge. */}
      <div
        aria-hidden="true"
        className="mx-auto h-[0.55cqw] w-[78%] rounded-b-[0.6cqw] bg-[linear-gradient(180deg,#0f0f11,#3a3b3f)]"
      />
      <div
        aria-hidden="true"
        className="relative rounded-b-[45%_100%] rounded-t-[0.5cqw] bg-[linear-gradient(180deg,#f1f1f3_0%,#d6d7da_30%,#b9bbbf_75%,#8e9095_100%)] shadow-[0_1px_0_#fff_inset,0_20px_32px_-20px_rgb(10_10_11/0.55)]"
        style={{ height: `${(MB.base / MB.lid) * LID * 100 * 0.55}cqw` }}
      >
        <span className="absolute left-1/2 top-0 h-[45%] w-[15%] -translate-x-1/2 rounded-b-[1cqw] bg-[linear-gradient(180deg,#a9abb0,#c6c8cc)]" />
      </div>
    </div>
  );
}

const StatusIcons = ({ dark }: { dark: boolean }) => (
  <span
    aria-hidden="true"
    className="flex items-center gap-[1.5cqw]"
    style={{ color: dark ? "#fff" : "#000" }}
  >
    <svg viewBox="0 0 18 12" className="h-[2.9cqw] w-auto" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="0.8" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
      <rect x="10" y="3" width="3" height="9" rx="0.8" />
      <rect x="15" y="0" width="3" height="12" rx="0.8" />
    </svg>
    <svg viewBox="0 0 16 12" className="h-[2.9cqw] w-auto" fill="currentColor">
      <path d="M8 2.2c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.5 10.5 0 0 0 8 .4 10.5 10.5 0 0 0 .5 3.4l1.2 1.3A8.8 8.8 0 0 1 8 2.2Zm0 3.6c1.4 0 2.7.5 3.7 1.4l1.2-1.3A7.3 7.3 0 0 0 8 4a7.3 7.3 0 0 0-4.9 1.9l1.2 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.5c.6 0 1.1.2 1.5.5L8 11.5 6.5 9.8c.4-.3.9-.5 1.5-.5Z" />
    </svg>
    <svg viewBox="0 0 27 13" className="h-[3cqw] w-auto">
      <rect
        x="0.5"
        y="0.5"
        width="23"
        height="12"
        rx="3.8"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
      />
      <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
      <path
        d="M25 4.5v4a2.2 2.2 0 0 0 0-4Z"
        fill="currentColor"
        fillOpacity="0.45"
      />
    </svg>
  </span>
);

/** The iPhone 16 body at its real proportions: buttons, aluminium band, black border and the display's corners. */
function PhoneBody({ bar, className = "", style, children }: { bar: string; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  const border = `${(IP.border / IP.body) * 100}cqw`;
  return (
    <div className={`@container relative ${className}`} style={style}>
      {/* Buttons, placed as on iPhone 16: Action button and volume on the left; side button and Camera Control on the right. */}
      {[
        { side: "left", top: 19.5, h: 4.6 },
        { side: "left", top: 27, h: 7.4 },
        { side: "left", top: 36.4, h: 7.4 },
        { side: "right", top: 30, h: 11 },
        { side: "right", top: 58, h: 6.6 },
      ].map((b, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute w-[1.3cqw] bg-[linear-gradient(90deg,#3c3c40,#6a6a70,#3c3c40)]"
          style={{ top: `${b.top}%`, height: `${b.h}%`, [b.side]: "-0.9cqw", borderRadius: b.side === "left" ? "0.6cqw 0 0 0.6cqw" : "0 0.6cqw 0.6cqw 0" }}
        />
      ))}
      {/* The aluminium band, then the black border around the display, all in the real body proportions. */}
      <div
        className="relative bg-[linear-gradient(135deg,#8a8a90,#3d3d42_30%,#2a2a2e_70%,#77777d)] p-[0.9cqw] shadow-[0_40px_80px_-30px_rgb(10_10_11/0.55)]"
        style={{ aspectRatio: `${IP.body} / ${IP.height}`, borderRadius: "17.6cqw" }}
      >
        <div className="flex h-full items-center justify-center bg-[#050506]" style={{ padding: `calc(${border} - 0.9cqw)`, borderRadius: "16.8cqw" }}>
          <div
            className="relative w-full overflow-hidden"
            style={{ aspectRatio: `${P.width} / ${P.height}`, background: bar, borderRadius: `${(P.radius / P.width) * 100 * (IP.screen / IP.body)}cqw` }}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

const Island = () => (
  <span
    aria-hidden="true"
    className="absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-black"
    style={{ top: pct(P.island.top, P.height), width: pct(P.island.width, P.width), height: pct(P.island.height, P.height) }}
  />
);

/** iPhone 16 showing a screenshot: a 393 × 852 point screen with the status bar, Dynamic Island and side buttons. */
export function IPhone({
  src,
  alt,
  sizes,
  bar,
  dark,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  sizes: string;
  /** The page's top colour, which Safari paints behind the status bar. */
  bar: string;
  /** Light status icons on a dark top. */
  dark: boolean;
  /** "preload" for the one image that is the page's LCP; "eager" for other above-the-fold shots (no preload). */
  priority?: "preload" | "eager";
  className?: string;
}) {
  return (
    <PhoneBody bar={bar} className={className}>
      <div className="flex items-center justify-between px-[8.5%]" style={{ height: pct(P.statusBar, P.height) }}>
        <span className="text-[4.3cqw] font-semibold tracking-[-0.01em]" style={{ color: dark ? "#fff" : "#000" }}>
          9:41
        </span>
        <StatusIcons dark={dark} />
      </div>
      <div className="relative" style={{ aspectRatio: `${P.width} / ${P.height - P.statusBar}` }}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority === "preload"} loading={priority === "eager" ? "eager" : undefined} className="object-cover object-top" />
      </div>
      <Island />
    </PhoneBody>
  );
}

/**
 * iPhone 16 showing live content (a chat, an app screen) instead of a screenshot. The content is laid out on the
 * phone's own 393 × 852 point screen, below a 54-point status bar, then scaled to the frame, so text and spacing keep
 * their real on-phone sizes relative to the device. `width` is the body width in CSS pixels.
 */
export function IPhoneScreen({
  width = 300,
  bar,
  dark = false,
  className = "",
  children,
}: {
  width?: number;
  /** Colour behind the status bar (the app's top bar). */
  bar: string;
  dark?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const zoom = (width * (IP.screen / IP.body)) / P.width;
  return (
    <PhoneBody bar={bar} className={className} style={{ width, maxWidth: "100%" }}>
      <div className="@container absolute left-0 top-0 flex flex-col" style={{ width: P.width, height: P.height, zoom }}>
        <div className="flex shrink-0 items-center justify-between px-[8.5%]" style={{ height: P.statusBar }}>
          <span className="text-[4.3cqw] font-semibold tracking-[-0.01em]" style={{ color: dark ? "#fff" : "#000" }}>
            9:41
          </span>
          <StatusIcons dark={dark} />
        </div>
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        {/* The home indicator. */}
        <span aria-hidden="true" className="absolute bottom-[8px] left-1/2 h-[5px] w-[134px] -translate-x-1/2 rounded-full" style={{ background: "#000", opacity: 0.85 }} />
      </div>
      <Island />
    </PhoneBody>
  );
}
