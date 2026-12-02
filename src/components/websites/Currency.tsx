"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { motion } from "motion/react";
import { currencies, currencyFromTimeZone, formatMoney, localeCurrency, type Currency } from "@/content/websites";

const KEY = "sb-currency";
/** Query parameter for links that open the page in a given currency, e.g. /pt-br/websites?currency=BRL. */
const PARAM = "currency";

const asCurrency = (v: string | null | undefined): Currency | null => {
  const up = v?.trim().toUpperCase();
  return up && (currencies as readonly string[]).includes(up) ? (up as Currency) : null;
};

const remember = (c: Currency) => {
  try {
    window.localStorage.setItem(KEY, c);
  } catch {}
};

type CurrencyState = { currency: Currency; setCurrency: (c: Currency) => void; lang: string; /** The language's own currency. */ base: Currency };
const CurrencyContext = createContext<CurrencyState | null>(null);

/**
 * The currency prices are shown in. The server renders the language's own currency (what search engines see).
 * In the browser, in order: a `?currency=` link, the visitor's earlier choice, their device time zone.
 * No IP lookup and no cookie: a choice is kept in this browser's local storage only.
 */
export function CurrencyProvider({ locale, lang, children }: { locale: string; lang: string; children: React.ReactNode }) {
  const base = localeCurrency[locale] ?? "EUR";
  const [currency, setState] = useState<Currency>(base);

  useEffect(() => {
    // 1. A link we send (…/websites?currency=BRL) wins and is remembered.
    const fromQuery = asCurrency(new URLSearchParams(window.location.search).get(PARAM));
    if (fromQuery) remember(fromQuery);
    // 2. Then the visitor's own earlier choice, 3. then their device time zone, 4. else the language's currency.
    let saved: Currency | null = null;
    try {
      saved = asCurrency(window.localStorage.getItem(KEY));
    } catch {}
    const next = fromQuery ?? saved ?? currencyFromTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    // Syncing with the browser (address, storage, device time zone) is what this effect is for.
    // oxlint-disable-next-line react/set-state-in-effect
    if (next) setState(next);
  }, []);

  const setCurrency = (c: Currency) => {
    setState(c);
    remember(c);
    // Keep the address shareable: copying it keeps the currency the visitor is looking at.
    const url = new URL(window.location.href);
    url.searchParams.set(PARAM, c);
    window.history.replaceState(window.history.state, "", url);
  };

  return <CurrencyContext.Provider value={{ currency, setCurrency, lang, base }}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency needs a CurrencyProvider");
  const { currency, lang } = ctx;
  return { ...ctx, money: (amount: number) => formatMoney(lang, currency, amount) };
}

/** EUR · BRL · USD · GBP pills (toggle buttons); the active one slides under the selection. */
export function CurrencySwitcher({ label, tone = "light", id }: { label: string; tone?: "light" | "dark"; id: string }) {
  const { currency, setCurrency } = useCurrency();
  const dark = tone === "dark";
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-3">
      <span className={`eyebrow ${dark ? "text-fog" : "text-steel"}`}>{label}</span>
      <span className={`flex rounded-full border p-1 ${dark ? "border-edge" : "border-line bg-white"}`}>
        {currencies.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={currency === c}
            onClick={() => setCurrency(c)}
            className={`relative min-h-11 rounded-full px-3.5 font-mono text-[13px] font-medium transition-colors duration-300 sm:min-h-9 ${
              currency === c ? (dark ? "text-ink" : "text-paper") : dark ? "text-fog hover:text-paper" : "text-steel hover:text-ink"
            }`}
          >
            {currency === c && (
              <motion.span layoutId={`currency-pill-${id}`} className={`absolute inset-0 rounded-full ${dark ? "bg-paper" : "bg-ink"}`} transition={{ type: "spring", stiffness: 420, damping: 34 }} />
            )}
            <span className="relative">{c}</span>
          </button>
        ))}
      </span>
    </div>
  );
}
