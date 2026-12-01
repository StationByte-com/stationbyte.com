"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";
import type { Messages } from "next-intl";
import { Link } from "@/i18n/navigation";
import Eyebrow from "@/components/motion/Eyebrow";
import { useReducedMotionSafe } from "@/components/motion/useReducedMotionSafe";
import { completeIncludedPages, completeWorth, formatMoney, websitePlans, websitePrices, type Currency, type WebsitePlan } from "@/content/websites";
import { CurrencySwitcher, useCurrency } from "./Currency";
import ExtraIcon from "./ExtraIcon";
import WhatsAppCta from "./WhatsAppCta";

type Copy = Messages["pages"]["websites"];
type ExtraKey = keyof Copy["extras"];

const delay = (ms: number) => ({ style: { "--reveal-delay": `${ms}ms` } as React.CSSProperties });

function Heading({ lines }: { lines: readonly string[] }) {
  return (
    <h2 className="display text-[clamp(34px,4vw,56px)]">
      <span className="line-mask"><span>{lines[0]}</span></span>{" "}
      {lines[1] && (
        <span className="line-mask" {...delay(90)}><span>{lines[1]}</span></span>
      )}
    </h2>
  );
}

/**
 * An amount that rolls to its new value when the quote changes. Callers key it on the currency, so the currency
 * settling after hydration (or being switched) snaps instead of rolling one currency's number in another's format.
 * Hidden from screen readers: the summary announces the settled totals once instead of every frame.
 */
function Amount({ value, lang, currency, className = "" }: { value: number; lang: string; currency: Currency; className?: string }) {
  const reduce = useReducedMotionSafe();
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    if (reduce) {
      from.current = value;
      return;
    }
    const controls = animate(from.current, value, {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        from.current = v;
        setShown(Math.round(v * 100) / 100);
      },
    });
    return () => controls.stop();
  }, [value, reduce]);
  return (
    <span aria-hidden="true" className={`tabular-nums ${className}`}>
      {formatMoney(lang, currency, reduce ? value : shown)}
    </span>
  );
}

const order = (k: WebsitePlan) => (k === "professional" ? "order-first lg:order-none" : "");

const Bullet = ({ tone }: { tone: "light" | "dark" }) => (
  <span aria-hidden="true" className={`size-2 shrink-0 translate-y-[-2px] rounded-[2px] ${tone === "dark" ? "bg-signal-ink" : "bg-ink"}`} />
);

/** The three plans. Each card's button opens WhatsApp with that plan already named. Profesional comes first on phones. */
export function Plans({ copy }: { copy: Copy }) {
  const { currency, base, money } = useCurrency();
  const P = websitePrices[currency];
  // Once shown, the switcher stays: switching back to the base currency must not pull it out from under the pointer
  // or keyboard focus. (Derived state set during render, React's documented pattern for this.)
  const [switcher, setSwitcher] = useState(false);
  if (currency !== base && !switcher) setSwitcher(true);

  return (
    <section id="plans" className="shell scroll-mt-24 pb-24 md:pb-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-8">
        <div className="flex min-w-0 max-w-[720px] flex-col gap-5">
          <div data-reveal><Eyebrow className="text-signal-deep">{copy.plansEyebrow}</Eyebrow></div>
          <Heading lines={copy.plansTitle} />
        </div>
        <p data-reveal className="max-w-[440px] text-steel">{copy.plansLede}</p>
      </div>

      <ul data-reveal className="flex flex-col gap-px overflow-hidden rounded-[22px] border border-line bg-line lg:grid lg:grid-cols-3">
        {websitePlans.map((key, i) => {
          const p = copy.plans[key];
          const dark = key === "professional";
          return (
            <li key={key} className={`flex flex-col gap-6 p-7 md:p-9 ${dark ? "bg-ink text-paper" : "bg-paper"} ${order(key)}`} {...delay(i * 80)}>
              <h3 className="text-[26px] font-semibold tracking-[-0.03em]">{p.name}</h3>
              <div className="flex flex-col gap-2">
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="display text-[clamp(56px,5.6vw,84px)] tabular-nums">{money(P.monthly[key])}</span>
                  <span className={dark ? "text-fog" : "text-steel"}>{copy.perMonth}</span>
                </p>
                {dark && (
                  <p className="flex flex-wrap items-center gap-2 text-[15px]">
                    <span className="eyebrow rounded-full bg-signal px-3 py-1.5 text-white">{copy.recommended}</span>
                    <span className="text-fog">{copy.recommendedWhy.replace("{amount}", money(P.monthly.professional - P.monthly.essential))}</span>
                  </p>
                )}
                {key === "complete" && (
                  <p className="text-[15px] font-medium">
                    {copy.plusOnce.replace("{amount}", money(P.completeOnce))}{" "}
                    {/* The parts' total and the saving, stated plainly: a struck-through "was" price would read as a discount. */}
                    <span className="block text-steel">
                      {copy.separately.replace("{amount}", money(completeWorth(currency))).replace("{saving}", money(completeWorth(currency) - P.completeOnce))}
                    </span>
                  </p>
                )}
              </div>
              <p className={dark ? "text-fog" : "text-steel"}>{key === "complete" ? p.for.replace("{amount}", money(P.completeOnce)) : p.for}</p>
              <p className={`w-fit max-w-full overflow-hidden text-ellipsis whitespace-nowrap rounded-md border px-2.5 py-1.5 font-mono text-[13px] ${dark ? "border-edge text-paper" : "border-line text-ink"}`}>
                {p.address}
              </p>
              <ul className="flex flex-col gap-3 text-[15px]">
                {p.features.map((f) => (
                  <li key={f} className="flex items-baseline gap-3">
                    <Bullet tone={dark ? "dark" : "light"} />
                    {f}
                  </li>
                ))}
              </ul>
              <WhatsAppCta
                placement={`plan_${key}`}
                variant="card"
                label={p.cta}
                message={copy.wa.plan.replace("{plan}", p.name)}
                opensLabel={copy.waOpens}
                className={`mt-auto w-full sm:w-fit ${dark ? "bg-paper text-ink hover:bg-signal hover:text-white" : "bg-ink text-paper hover:bg-signal"}`}
              />
            </li>
          );
        })}
      </ul>

      <div data-reveal className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-[640px] text-[14px] text-steel">
          {copy.planFooter}{" "}
          <Link href="/terms" className="text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
            {copy.termsLink}
          </Link>
        </p>
        {/* A Spanish visitor sees euros and never needs the switcher; anyone shown another currency can change it. */}
        {switcher && <CurrencySwitcher id="plans" label={copy.currencyLabel} />}
      </div>
    </section>
  );
}

/** "Need anything else?": the one-off extras as rows that add straight into a live quote, sent on WhatsApp. */
export function ExtrasQuote({ copy }: { copy: Copy }) {
  const { currency, money, lang } = useCurrency();
  const P = websitePrices[currency];
  const c = copy.calc;
  const [plan, setPlan] = useState<WebsitePlan>("professional");
  const [brand, setBrand] = useState(false);
  const [google, setGoogle] = useState(false);
  const [pages, setPages] = useState(0);
  const [languages, setLanguages] = useState(0);
  const isPack = plan === "complete";

  // The visitor's own brand/Google choices from before picking the pack, restored when they leave it.
  const [beforePack, setBeforePack] = useState({ brand: false, google: false });

  // Picking the pack folds the brand, the Google profile and three pages into it; leaving it gives them back.
  const choose = (next: WebsitePlan) => {
    if (next === plan) return;
    if (next === "complete") {
      setBeforePack({ brand, google });
      setPages((n) => Math.max(n, completeIncludedPages));
    }
    if (plan === "complete") {
      setBrand(beforePack.brand);
      setGoogle(beforePack.google);
      setPages((n) => Math.max(0, n - completeIncludedPages));
    }
    setPlan(next);
  };

  const paidPages = isPack ? Math.max(0, pages - completeIncludedPages) : pages;
  const lines: { label: string; amount: number }[] = [];
  if (isPack) lines.push({ label: `${c.packLine} (${c.once.toLocaleLowerCase(lang)})`, amount: P.completeOnce });
  if (!isPack && brand) lines.push({ label: copy.extras.brand.name, amount: P.extras.brand });
  if (!isPack && google) lines.push({ label: copy.extras.google.name, amount: P.extras.google });
  if (paidPages) lines.push({ label: `${c.pages} ×${paidPages}`, amount: paidPages * P.extras.page });
  if (languages) lines.push({ label: `${c.languages} ×${languages}`, amount: languages * P.extras.language });
  const once = lines.reduce((s, l) => s + l.amount, 0);
  const monthly = P.monthly[plan];
  const summary = [`${copy.plans[plan].name} (${money(monthly)}${copy.perMonth})`, ...lines.map((l) => `${l.label} (${money(l.amount)})`)].join(", ");

  const toggles: Record<"brand" | "google", [boolean, (v: boolean) => void]> = { brand: [brand, setBrand], google: [google, setGoogle] };
  // [value, setter, min, max]: the pack's three pages can't be removed from it.
  const steppers: Record<"page" | "language", [number, React.Dispatch<React.SetStateAction<number>>, number, number]> = {
    page: [pages, setPages, isPack ? completeIncludedPages : 0, 20],
    language: [languages, setLanguages, 0, 3],
  };
  const extraOrder: ExtraKey[] = ["brand", "google", "page", "language"];

  return (
    <section id="calculator" className="scroll-mt-24 border-t border-line bg-white">
      <div className="shell flex flex-col gap-12 py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex min-w-0 max-w-[720px] flex-col gap-5">
            <div data-reveal><Eyebrow className="text-signal-deep">{copy.extrasEyebrow}</Eyebrow></div>
            <Heading lines={copy.extrasTitle} />
          </div>
          <p data-reveal className="max-w-[440px] text-steel">{copy.extrasLede}</p>
        </div>

        <form data-reveal className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12" onSubmit={(e) => e.preventDefault()}>
          <div className="flex min-w-0 flex-col gap-8">
            <fieldset className="flex min-w-0 flex-col gap-3">
              <legend className="eyebrow mb-3 text-steel">{c.plan}</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {websitePlans.map((key) => (
                  <label
                    key={key}
                    aria-label={copy.plans[key].name}
                    className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-4 py-3.5 transition-[border-color,box-shadow] duration-300 hover:border-steel has-[:checked]:border-ink has-[:checked]:bg-white has-[:checked]:shadow-[0_0_0_1px_var(--color-ink)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal"
                  >
                    <input type="radio" name="plan" value={key} checked={plan === key} onChange={() => choose(key)} className="sr-only" />
                    <span className="flex flex-col">
                      <span className="font-semibold tracking-[-0.02em]">{copy.plans[key].name}</span>
                      <span className="text-[14px] text-steel tabular-nums">{money(P.monthly[key])}{copy.perMonth}</span>
                    </span>
                    <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full border ${plan === key ? "border-signal bg-signal" : "border-line"}`}>
                      <span className={`size-2 rounded-full bg-white transition-transform duration-300 ${plan === key ? "scale-100" : "scale-0"}`} />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="flex min-w-0 flex-col">
              <legend className="eyebrow mb-3 text-steel">{c.extras}</legend>
              <ul className="flex flex-col border-t border-line">
                {extraOrder.map((key) => {
                  const e = copy.extras[key];
                  const included = isPack && (key === "brand" || key === "google");
                  return (
                    <li key={key} className="group grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 gap-y-3 border-b border-line py-5 sm:grid-cols-[44px_minmax(0,1fr)_auto] sm:items-center">
                      <ExtraIcon name={key} className="size-11" />
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="flex flex-wrap items-baseline gap-x-2">
                          <span className="font-semibold tracking-[-0.02em]">{e.name}</span>
                          <span className="text-[15px] tabular-nums text-steel">
                            {included ? c.included : `${money(P.extras[key])} · ${key === "page" && isPack ? c.packPagesNote : e.unit}`}
                          </span>
                        </span>
                        <span className="text-[14px] text-steel">{e.body}</span>
                      </div>
                      <div className="col-start-2 sm:col-start-auto">
                        {key === "brand" || key === "google" ? (
                          <label aria-label={e.name} className={`flex items-center gap-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-signal ${included ? "cursor-default" : "cursor-pointer"}`}>
                            <input
                              type="checkbox"
                              aria-label={e.name}
                              checked={included || toggles[key][0]}
                              disabled={included}
                              onChange={(ev) => toggles[key][1](ev.target.checked)}
                              className="sr-only"
                            />
                            <span aria-hidden="true" className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-300 ${included || toggles[key][0] ? "bg-signal" : "bg-line"}`}>
                              <span className={`absolute top-1 size-5 rounded-full bg-white shadow transition-transform duration-300 ease-station ${included || toggles[key][0] ? "translate-x-6" : "translate-x-1"}`} />
                            </span>
                          </label>
                        ) : (
                          <Stepper value={steppers[key][0]} set={steppers[key][1]} min={steppers[key][2]} max={steppers[key][3]} label={e.name} add={c.add} remove={c.remove} />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </fieldset>
          </div>

          <aside className="flex min-w-0 flex-col gap-6 rounded-[22px] bg-ink p-7 text-paper md:p-9 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="eyebrow text-signal-ink">{c.summary}</p>
              <CurrencySwitcher id="summary" label={copy.currencyLabel} tone="dark" />
            </div>
            <ul className="flex flex-col gap-3 text-[15px]">
              <li className="flex justify-between gap-4">
                <span>{copy.plans[plan].name}</span>
                <span className="tabular-nums text-fog">{money(monthly)}{copy.perMonth}</span>
              </li>
              {lines.map((l) => (
                <li key={l.label} className="flex justify-between gap-4">
                  <span>{l.label}</span>
                  <span className="tabular-nums text-fog">{money(l.amount)}</span>
                </li>
              ))}
            </ul>
            <p aria-live="polite" className="sr-only">{`${c.monthly}: ${money(monthly)}${copy.perMonth}. ${c.once}: ${money(once)}.`}</p>
            <div className="grid gap-6 border-t border-edge pt-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="flex flex-col gap-1">
                <span className="eyebrow text-fog">{c.monthly}</span>
                <Amount key={currency} value={monthly} lang={lang} currency={currency} className="display text-[clamp(40px,4vw,56px)]" />
                <span className="text-[14px] text-fog">{c.monthlyNote}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="eyebrow text-fog">{c.once}</span>
                <Amount key={currency} value={once} lang={lang} currency={currency} className="display text-[clamp(40px,4vw,56px)]" />
                <span className="text-[14px] text-fog">{once ? c.onceSome : c.onceNone}</span>
              </div>
            </div>
            <p className="text-[13px] leading-relaxed text-fog">{copy.currencyNotes[currency]}</p>
            <WhatsAppCta placement="quote" variant="light" label={c.cta} message={copy.wa.quote.replace("{summary}", summary)} opensLabel={copy.waOpens} className="w-full sm:w-fit" />
          </aside>
        </form>
      </div>
    </section>
  );
}

function Stepper({
  value,
  set,
  min,
  max,
  label,
  add,
  remove,
}: {
  value: number;
  set: React.Dispatch<React.SetStateAction<number>>;
  min: number;
  max: number;
  label: string;
  add: string;
  remove: string;
}) {
  return (
    <span className="flex items-center gap-2">
      <button type="button" aria-label={`${remove}: ${label}`} onClick={() => set((n) => Math.max(min, n - 1))} disabled={value <= min} className="grid size-11 place-items-center rounded-full border border-line text-xl transition-colors hover:border-ink disabled:opacity-40">
        −
      </button>
      <output className="w-7 text-center font-semibold tabular-nums">{value}</output>
      <button type="button" aria-label={`${add}: ${label}`} onClick={() => set((n) => Math.min(max, n + 1))} disabled={value === max} className="grid size-11 place-items-center rounded-full border border-line text-xl transition-colors hover:border-ink disabled:opacity-40">
        +
      </button>
    </span>
  );
}
