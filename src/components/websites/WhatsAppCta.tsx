"use client";

import { useLocale } from "next-intl";
import { websitesWhatsApp, whatsappHref } from "@/content/websites";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locales";

const WhatsAppGlyph = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3ZM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Z" />
  </svg>
);

const styles = {
  primary: "min-h-14 rounded-full bg-ink px-7 py-4 text-[17px] text-paper hover:bg-signal",
  light: "min-h-12 rounded-full bg-paper px-6 py-3.5 text-ink hover:bg-signal hover:text-white",
  card: "min-h-12 rounded-full px-6 py-3.5",
  compact: "min-h-11 rounded-full bg-[#25d366] px-5 py-2.5 text-[15px] text-[#0b2e13] hover:bg-[#1fbe5b]",
};

/**
 * The page's one action: opens WhatsApp with a message written for where it was tapped, and tells analytics which
 * button won (`placement`). Without a configured number it goes to the contact page in the visitor's language instead.
 */
export default function WhatsAppCta({
  label,
  message,
  placement,
  opensLabel,
  variant = "primary",
  className = "",
  id,
}: {
  label: string;
  message: string;
  placement: string;
  /** "(opens WhatsApp)", read by screen readers after the label. */
  opensLabel: string;
  variant?: keyof typeof styles;
  className?: string;
  id?: string;
}) {
  const locale = useLocale() as Locale;
  const external = websitesWhatsApp !== "";
  const classes = `group/wa inline-flex items-center justify-center gap-2.5 font-medium transition-colors duration-300 ${styles[variant]} ${className}`;
  const content = (
    <>
      <WhatsAppGlyph className="size-5 shrink-0" />
      <span>{label}</span>
      {external && <span className="sr-only"> {opensLabel}</span>}
      {variant !== "compact" && (
        <span aria-hidden="true" className="transition-transform duration-500 ease-station group-hover/wa:translate-x-1">→</span>
      )}
    </>
  );
  const track = () => {
    // Plausible/Umami-style custom event if an analytics script is present; nothing is sent otherwise.
    const w = window as unknown as { plausible?: (e: string, o: object) => void; umami?: { track: (e: string, o: object) => void } };
    w.plausible?.("websites_cta", { props: { placement } });
    w.umami?.track("websites_cta", { placement });
  };

  return external ? (
    <a id={id} href={whatsappHref(message, locale)} target="_blank" rel="noopener" data-placement={placement} onClick={track} className={classes}>
      {content}
    </a>
  ) : (
    <Link id={id} href="/contact" data-placement={placement} onClick={track} className={classes}>
      {content}
    </Link>
  );
}
