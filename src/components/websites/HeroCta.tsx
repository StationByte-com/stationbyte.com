"use client";

import type { Messages } from "next-intl";
import { websitePrices } from "@/content/websites";
import { useCurrency } from "./Currency";
import WhatsAppCta from "./WhatsAppCta";

type Copy = Messages["pages"]["websites"];

/** The hero's action block: WhatsApp button, the no-commitment line, a price link and the promise chips. */
export default function HeroCta({ copy }: { copy: Copy }) {
  const { currency, money } = useCurrency();
  const from = money(websitePrices[currency].monthly.essential);
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <WhatsAppCta id="hero-cta" placement="hero" label={copy.ctaPrimary} message={copy.wa.hero} opensLabel={copy.waOpens} className="w-full sm:w-auto" />
        <a href="#plans" className="border-b border-current px-1 py-3 font-medium transition-colors hover:text-signal-deep">
          {copy.ctaPrices}
        </a>
      </div>
      <p className="text-[14px] text-steel">{copy.ctaNote}</p>
      <ul className="flex flex-wrap gap-2">
        {copy.chips.map((c) => (
          <li key={c} className="eyebrow rounded-full border border-line bg-white px-3 py-1.5 text-ink">
            {c.replace("{price}", from)}
          </li>
        ))}
      </ul>
    </div>
  );
}
