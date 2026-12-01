import type { Metadata } from "next";
import { pageMetadata } from "@/content/seo";
import PageHero from "@/components/site/PageHero";
import Eyebrow from "@/components/motion/Eyebrow";
import { demoLangFor } from "@/content/websites";
import SiteDuo from "@/components/websites/SiteDuo";
import { Plans, ExtrasQuote } from "@/components/websites/Pricing";
import Gallery from "@/components/websites/Gallery";
import HowItWorks from "@/components/websites/HowItWorks";
import Founder from "@/components/websites/Founder";
import Closing from "@/components/websites/Closing";
import HeroCta from "@/components/websites/HeroCta";
import StickyCta from "@/components/websites/StickyCta";
import { CurrencyProvider } from "@/components/websites/Currency";
import { Link } from "@/i18n/navigation";
import { loadLocale } from "@/i18n/copy";
import { localeInfo } from "@/i18n/locales";

export async function generateMetadata({ params }: PageProps<"/[locale]/websites">): Promise<Metadata> {
  const { locale, copy } = await loadLocale(params);
  const p = copy.pages.websites;
  return pageMetadata({ locale, title: p.title, description: p.description, path: "/websites", og: "websites", ogAlt: p.ogAlt });
}

const delay = (ms: number) => ({ style: { "--reveal-delay": `${ms}ms` } as React.CSSProperties });

const heading = (lines: readonly string[]) => (
  <h2 className="display text-[clamp(34px,4vw,56px)]">
    <span className="line-mask"><span>{lines[0]}</span></span>{" "}
    {lines[1] && (
      <span className="line-mask" {...delay(90)}><span>{lines[1]}</span></span>
    )}
  </h2>
);

const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 text-signal" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/**
 * Landing page for local businesses (trades first): a ready-made website for a small monthly fee. Built around one
 * action, WhatsApp, in the order a prospect decides: what it is and costs, what we promise, plans, how it works,
 * examples, who is behind it, extras, questions.
 */
export default async function WebsitesPage({ params }: PageProps<"/[locale]/websites">) {
  const { locale, copy } = await loadLocale(params);
  const p = copy.pages.websites;
  const demoLang = demoLangFor(locale);
  const lang = localeInfo[locale].htmlLang;

  return (
    <CurrencyProvider locale={locale} lang={lang}>
      <main id="main">
        <PageHero
          compact
          current={p.current}
          eyebrow={p.eyebrow}
          title={p.heading}
          lede={p.lede}
          visual={<SiteDuo desktopAlt={p.demoDesktopAlt} phoneAlt={p.demoPhoneAlt} badge={p.demoBadge} tradesLabel={p.tradesLabel} trades={[...p.trades]} lang={demoLang} />}
        >
          <HeroCta copy={p} />
        </PageHero>

        {/* Promises: the risk reversal, answered before any price. */}
        <section aria-label={p.promisesLabel} className="shell pb-24 md:pb-28">
          <ul className="grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {p.promises.map((f, i) => (
              <li key={f.title} data-reveal className="flex flex-col gap-3 bg-paper p-7" {...delay(i * 70)}>
                <Check />
                <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{f.title}</h3>
                <p className="text-[15px] text-steel">{f.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <Plans copy={p} />

        <HowItWorks copy={p} lang={demoLang} />

        <Gallery copy={p.gallery} demoLang={demoLang} />

        <Founder copy={p} />

        <ExtrasQuote copy={p} />

        {/* Questions, objections first. */}
        <section className="shell grid gap-12 py-24 md:py-28 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="flex min-w-0 flex-col gap-5">
            <div data-reveal><Eyebrow className="text-signal-deep">{p.faqEyebrow}</Eyebrow></div>
            {heading(p.faqTitle)}
          </div>
          <ul data-reveal className="min-w-0 border-t border-ink">
            {p.faq.map((f) => (
              <li key={f.q} className="border-b border-line">
                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(18px,1.6vw,22px)] font-semibold tracking-[-0.02em] transition-colors hover:text-signal-deep [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-lg transition-[transform,background-color,color] duration-500 ease-station group-open:rotate-45 group-open:bg-ink group-open:text-paper">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[640px] pb-7 text-steel">{f.a}</p>
                </details>
              </li>
            ))}
            <li className="py-6">
              <Link href="/terms" className="text-[15px] font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-signal">
                {p.termsLink} →
              </Link>
            </li>
          </ul>
        </section>

        <Closing copy={p} />
        <StickyCta copy={p} />
      </main>
    </CurrencyProvider>
  );
}
