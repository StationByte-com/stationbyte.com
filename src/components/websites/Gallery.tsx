"use client";

import { useState } from "react";
import type { DemoLang } from "@/demos/types";
import { AnimatePresence, motion } from "motion/react";
import type { Messages } from "next-intl";
import Eyebrow from "@/components/motion/Eyebrow";
import { MacBook, IPhone } from "./DeviceFrames";
import { exampleShot, examples, isDarkBar, exampleTrades, type ExampleTrade } from "@/content/websites";

type Copy = Messages["pages"]["websites"]["gallery"];

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

/** Example sites by trade: three designs each, on a MacBook and an iPhone at their real proportions. */
export default function Gallery({ copy, demoLang = "es" }: { copy: Copy; demoLang?: DemoLang }) {
  const [trade, setTrade] = useState<ExampleTrade>("reformas");
  const tradeName = copy.tabs[trade];

  return (
    <section id="examples" className="scroll-mt-24 border-t border-line bg-white">
      <div className="shell flex flex-col gap-12 py-24 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex min-w-0 max-w-[720px] flex-col gap-5">
            <div data-reveal><Eyebrow className="text-signal-deep">{copy.eyebrow}</Eyebrow></div>
            <h2 className="display text-[clamp(34px,4vw,56px)]">
              <span className="line-mask"><span>{copy.title[0]}</span></span>{" "}
              <span className="line-mask" style={{ "--reveal-delay": "90ms" } as React.CSSProperties}><span>{copy.title[1]}</span></span>
            </h2>
          </div>
          <p data-reveal className="max-w-[440px] text-steel">{copy.lede}</p>
        </div>

        <div
          data-reveal
          role="tablist"
          aria-label={copy.tabsLabel}
          className="flex flex-wrap gap-2"
        >
          {exampleTrades.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`tab-${t}`}
              aria-selected={trade === t}
              tabIndex={trade === t ? 0 : -1}
              aria-controls="examples-panel"
              onClick={() => setTrade(t)}
              onKeyDown={(e) => {
            const i = exampleTrades.indexOf(trade);
            const next =
              e.key === "ArrowRight" ? (i + 1) % exampleTrades.length
              : e.key === "ArrowLeft" ? (i - 1 + exampleTrades.length) % exampleTrades.length
              : e.key === "Home" ? 0
              : e.key === "End" ? exampleTrades.length - 1
              : -1;
            if (next < 0) return;
            e.preventDefault();
            setTrade(exampleTrades[next]);
            document.getElementById(`tab-${exampleTrades[next]}`)?.focus();
          }}

              className={`relative min-h-11 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors duration-300 ${
                trade === t ? "text-paper" : "text-ink hover:bg-paper"
              }`}
            >
              {trade === t && <motion.span layoutId="examples-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{copy.tabs[t]}</span>
            </button>
          ))}
        </div>

        <div id="examples-panel" role="tabpanel" aria-labelledby={`tab-${trade}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={trade}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-x-10 gap-y-16 md:grid-cols-2 xl:grid-cols-3"
            >
              {examples[trade].map((ex, i) => {
                const n = String.fromCharCode(65 + i);
                const vars = { trade: tradeName, n };
                return (
                  <li key={ex.id} className="group flex min-w-0 flex-col gap-6">
                    <div className="mx-auto w-[58%] max-w-[260px] md:hidden">
                      <IPhone src={exampleShot(ex.id, demoLang, "iphone")} alt={fill(copy.altPhone, vars)} sizes="58vw" bar={ex.bar[demoLang]} dark={isDarkBar(ex.bar[demoLang])} />
                    </div>
                    <div className="relative hidden pb-[7%] pr-[13%] transition-transform duration-700 ease-station group-hover:-translate-y-1.5 md:block">
                      <MacBook
                        src={exampleShot(ex.id, demoLang, "mac")}
                        alt={fill(copy.altMac, vars)}
                        url={ex.host[demoLang]}
                        sizes="(min-width: 1280px) 30vw, (min-width: 768px) 44vw, 90vw"
                      />
                      <div className="absolute bottom-0 right-0 w-[25%] transition-transform duration-700 ease-station group-hover:-translate-y-2">
                        <IPhone src={exampleShot(ex.id, demoLang, "iphone")} alt={fill(copy.altPhone, vars)} sizes="160px" bar={ex.bar[demoLang]} dark={isDarkBar(ex.bar[demoLang])} />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                      <span className="font-semibold tracking-[-0.02em]">{fill(copy.design, vars)}</span>
                      {/* A plain link: it opens a new tab, so prefetching it into this page's router would be wasted. */}
                      <a
                        href={`/demos/${ex.id}/${demoLang}`}
                        target="_blank"
                        rel="noopener"
                        aria-label={`${copy.viewDemo}: ${fill(copy.design, vars)}`}
                        className="flex min-h-11 items-center gap-2 rounded-full border border-ink px-4 text-[14px] font-medium transition-colors hover:bg-ink hover:text-paper"
                      >
                        {copy.viewDemo}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>
        <p data-reveal className="eyebrow text-steel">{copy.note}</p>
      </div>
    </section>
  );
}
