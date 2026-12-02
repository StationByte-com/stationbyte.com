"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Messages } from "next-intl";
import { websitePrices } from "@/content/websites";
import { useCurrency } from "./Currency";
import WhatsAppCta from "./WhatsAppCta";

type Copy = Messages["pages"]["websites"];

/**
 * Phones only: a bottom bar with the price and the WhatsApp button, shown once the hero's button has scrolled away
 * and hidden again while any other WhatsApp button on the page is in view, so the same action never shows twice.
 * Also hidden while the language suggestion card holds the bottom of the screen.
 */
export default function StickyCta({ copy }: { copy: Copy }) {
  const { currency, money } = useCurrency();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const visible = new Map<Element, boolean>();
    const hero = document.getElementById("hero-cta");
    let heroPassed = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        visible.set(e.target, e.isIntersecting);
        if (e.target === hero) heroPassed = !e.isIntersecting && e.boundingClientRect.top < 0;
      }
      const otherVisible = [...visible.entries()].some(([el, v]) => el !== hero && v);
      setShow(heroPassed && !otherVisible);
    });
    document.querySelectorAll("[data-placement]").forEach((el) => {
      if (!el.closest("[data-sticky]")) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          data-sticky
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-x-0 bottom-0 z-40 flex [html[data-language-suggest]_&]:hidden items-center justify-between gap-3 border-t border-line bg-paper/95 pt-3 backdrop-blur md:hidden"
          style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))", paddingLeft: "max(16px, env(safe-area-inset-left))", paddingRight: "max(16px, env(safe-area-inset-right))" }}
        >
          {/* "From 25 €/month · no hidden fees" as two short lines, so it never wraps mid-phrase on small phones. */}
          <span className="flex min-w-0 flex-col text-[14px] leading-tight">
            {copy.sticky
              .replace("{price}", money(websitePrices[currency].monthly.essential))
              .split(/ · |・/)
              .map((part, i) => (
                <span key={part} className={i === 0 ? "font-semibold" : "text-[13px] text-steel"}>
                  {part}
                </span>
              ))}
          </span>
          <WhatsAppCta placement="sticky" variant="compact" label={copy.stickyCta} message={copy.wa.sticky} opensLabel={copy.waOpens} className="shrink-0 whitespace-nowrap" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
