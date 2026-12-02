import type { Metadata } from "next";
import Link from "next/link";
import { examples, exampleShot, exampleTrades, isDarkBar, whatsappHref } from "@/content/websites";
import type { Locale } from "@/i18n/locales";
import { IPhone, MacBook } from "@/components/websites/DeviceFrames";
import { demoPath, loadDemo } from "@/demos/registry";
import { demoLangs, demoLanding, demoLocale, type DemoLang } from "@/demos/types";
import { demoIndexCopy } from "./copy";

/** The studio locale each demo language's WhatsApp message goes to (es: Spain, en: United States, pt: Brazil). */
const messageLocale: Record<DemoLang, Locale> = { es: "es", en: "en", pt: "pt-br" };

type Props = { searchParams: Promise<{ lang?: string }> };

/** The index language from ?lang=es|en|pt. Spanish otherwise, like /demos/<slug>, which opens in Spanish. */
async function indexLang({ searchParams }: Props): Promise<DemoLang> {
  const { lang } = await searchParams;
  return demoLangs.find((l) => l === lang) ?? "es";
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const t = demoIndexCopy[await indexLang(props)];
  return { title: t.title, description: t.description };
}

/** Index of every demo, grouped by trade: the place to pick one to send a prospect. */
export default async function DemosIndex(props: Props) {
  const lang = await indexLang(props);
  const t = demoIndexCopy[lang];
  const groups = await Promise.all(
    exampleTrades.map(async (trade) => ({
      trade,
      demos: await Promise.all(examples[trade].map(async (ex) => ({ ex, demo: await loadDemo(ex.id) }))),
    })),
  );
  return (
    <main lang={demoLocale[lang]} className="shell flex flex-col gap-16 py-16 md:py-24">
      <header className="flex flex-col gap-4">
        <nav aria-label={t.language} className="flex w-fit items-center gap-1 rounded-full bg-black/[0.06] p-1">
          {demoLangs.map((l) => (
            <Link
              key={l}
              href={`/demos?lang=${l}`}
              hrefLang={demoLocale[l]}
              aria-current={l === lang ? "page" : undefined}
              className={`grid min-h-9 min-w-10 place-items-center rounded-full px-2.5 text-[13px] font-semibold uppercase transition-colors ${l === lang ? "bg-ink text-paper" : "text-ink hover:text-signal-deep"}`}
            >
              {l}
            </Link>
          ))}
        </nav>
        <p className="eyebrow text-signal-deep">{t.eyebrow}</p>
        <h1 className="display text-[clamp(40px,6vw,80px)]">{t.heading}</h1>
        <p className="max-w-[620px] text-steel">
          {t.lede}{" "}
          <Link href={demoLanding[lang]} className="text-signal-deep underline underline-offset-2">
            {t.prices}
          </Link>
        </p>
        <a
          href={whatsappHref(t.message, messageLocale[lang])}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full bg-ink px-6 text-paper transition-colors hover:bg-signal"
        >
          {t.whatsappCta} <span aria-hidden="true">→</span>
        </a>
      </header>
      {groups.map(({ trade, demos }) => (
        <section key={trade} className="flex flex-col gap-6">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">{t.trades[trade]}</h2>
          <ul className="grid gap-x-10 gap-y-14 md:grid-cols-3">
            {demos.map(({ ex, demo }, i) =>
              demo ? (
                <li key={ex.id} className="flex flex-col gap-4">
                  <Link href={demoPath(ex.id, lang)} className="group flex flex-col gap-3">
                    <span className="relative block pb-[7%] pr-[13%] transition-transform duration-700 ease-station group-hover:-translate-y-1.5">
                      <MacBook src={exampleShot(ex.id, lang, "mac")} alt="" url={ex.host[lang]} sizes="(min-width: 768px) 30vw, 90vw" />
                      <span className="absolute bottom-0 right-0 w-[25%]">
                        <IPhone src={exampleShot(ex.id, lang, "iphone")} alt="" sizes="120px" bar={ex.bar[lang]} dark={isDarkBar(ex.bar[lang])} />
                      </span>
                    </span>
                    <span className="font-semibold">
                      {String.fromCharCode(65 + i)} · {t.designs[ex.id]}
                    </span>
                  </Link>
                  {/* One fictional business per language: Spain, United States, Brazil. */}
                  <ul className="flex flex-col gap-1.5 border-t border-line pt-3 text-[14px]">
                    {demoLangs.map((l) => (
                      <li key={l}>
                        <Link href={demoPath(ex.id, l)} hrefLang={demoLocale[l]} className="flex items-baseline gap-3 hover:text-signal-deep">
                          <span className="w-6 font-mono text-[12px] uppercase text-steel">{l}</span>
                          <span>{demo.business[l].name}</span>
                          <span className="ml-auto text-[13px] text-steel">{demo.business[l].city}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : null,
            )}
          </ul>
        </section>
      ))}
    </main>
  );
}
