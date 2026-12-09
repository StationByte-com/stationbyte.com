import type { Metadata } from "next";
import { pageMetadata } from "@/content/seo";
import PageHero from "@/components/site/PageHero";
import NextStep from "@/components/site/NextStep";
import JsonLd from "@/components/site/JsonLd";
import { ids } from "@/content/schema";
import Cta from "@/components/motion/Cta";
import Eyebrow from "@/components/motion/Eyebrow";
import TileGlyph, { glyphs } from "@/components/brand/TileGlyph";
import { BrowserFrame, PhoneFrame } from "@/components/site/Frames";
import BookingFlow from "@/components/visuals/BookingFlow";
import Architecture from "@/components/visuals/Architecture";
import { appScreens, appShot, calenspot, calenspotOffers } from "@/content/work";
import { absoluteUrl } from "@/content/seo";
import { loadLocale } from "@/i18n/copy";
import { localeInfo } from "@/i18n/locales";
import ClientMessages from "@/i18n/ClientMessages";

export async function generateMetadata({ params }: PageProps<"/[locale]/work/calenspot">): Promise<Metadata> {
  const { locale, copy } = await loadLocale(params);
  const p = copy.pages.calenspot;
  return pageMetadata({ locale, title: p.title, description: copy.calenspot.description, path: "/work/calenspot", og: "calenspot", ogAlt: p.ogAlt, type: "article" });
}

const heading = (lines: readonly string[]) => (
  <h2 className="display text-[clamp(34px,4vw,56px)]">
    <span className="line-mask"><span>{lines[0]}</span></span>{" "}
    {lines[1] && (
      <span className="line-mask" style={{ "--reveal-delay": "90ms" } as React.CSSProperties}><span>{lines[1]}</span></span>
    )}
  </h2>
);

export default async function CalenspotCaseStudy({ params }: PageProps<"/[locale]/work/calenspot">) {
  const { locale, copy } = await loadLocale(params);
  const p = copy.pages.calenspot;
  const k = copy.calenspot;
  const a = k.app;
  return (
    <ClientMessages locale={locale} copy={copy} visuals={["booking", "architecture"]}>
    <main id="main">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.articleHeadline,
          description: k.description,
          url: absoluteUrl(locale, "/work/calenspot"),
          inLanguage: localeInfo[locale].hreflang,
          image: "https://stationbyte.com/images/calenspot-desktop.webp",
          datePublished: "2026-11-05",
          dateModified: "2026-12-09",
          author: { "@id": ids.org },
          publisher: { "@id": ids.org },
          isPartOf: { "@id": ids.site },
          about: {
            "@type": "SoftwareApplication",
            name: calenspot.name,
            alternateName: calenspot.formerName,
            url: calenspot.url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web, iOS, iPadOS, Android",
            installUrl: [calenspot.appStore, calenspot.googlePlay],
            offers: calenspotOffers,
          },
        }}
      />
      <PageHero
        trail={[{ href: "/work", label: copy.nav.work }]}
        current={calenspot.name}
        eyebrow={p.eyebrow}
        title={p.heading}
        lede={k.summary}
      >
        <Cta href={calenspot.url} arrow="↗" external>
          {copy.common.visitCalenspot}
        </Cta>
      </PageHero>

      <section className="shell flex flex-col gap-10 pb-28 md:pb-32">
        <dl data-reveal className="grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {k.facts.map((f) => (
            <div key={f.k} className="flex flex-col gap-2 bg-paper p-6">
              <dt className="eyebrow text-steel">{f.k}</dt>
              <dd className="text-[17px] font-medium leading-snug">{f.v}</dd>
            </div>
          ))}
        </dl>
        <div>
          <BrowserFrame
            src="/images/calenspot-desktop.webp"
            alt={copy.home.work.desktopAlt}
            url="calenspot.com"
            sizes="(min-width: 1440px) 1312px, 92vw"
            priority
          />
        </div>
        <p data-reveal className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 text-[15px] text-steel">
          <span aria-hidden="true" className="mt-1.5 size-2.5 shrink-0 rounded-[3px] bg-signal" />
          <span>
            <b className="font-medium text-ink">{p.disclaimerBold}</b> {p.disclaimer} {p.formerly}
          </span>
        </p>
      </section>

      {/* The problem */}
      <section className="border-t border-line">
        <div className="shell flex flex-wrap gap-12 py-28 md:py-32">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-5">
            <div data-reveal><Eyebrow className="text-steel">{p.problemEyebrow}</Eyebrow></div>
            {heading(p.problemTitle)}
          </div>
          <p data-reveal className="min-w-0 flex-[999_1_560px] self-end text-[clamp(18px,1.6vw,22px)] leading-normal text-steel">
            {k.problem}
          </p>
        </div>
      </section>

      {/* How a booking works */}
      <section className="relative overflow-hidden bg-ink text-paper">
        <div className="shell flex flex-col gap-14 py-28 md:py-32">
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow className="text-fog">{p.flowEyebrow}</Eyebrow></div>
            {heading(p.flowTitle)}
          </div>
          <BookingFlow />
        </div>
      </section>

      {/* What we built */}
      <section className="border-t border-edge bg-ink text-paper">
        <div className="shell flex flex-col gap-14 py-28 md:py-32">
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow className="text-fog">{p.builtEyebrow}</Eyebrow></div>
            {heading(p.builtTitle)}
          </div>
          <ul className="grid gap-px overflow-hidden rounded-[22px] border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4">
            {k.built.map((b, i) => (
              <li key={b.title} data-reveal style={{ "--reveal-delay": `${(i % 4) * 60}ms` } as React.CSSProperties} className="group flex flex-col gap-3 bg-graphite p-7 transition-colors duration-500 hover:bg-[#1c1c1f]">
                <div className="flex items-start justify-between gap-4 pb-2">
                  <TileGlyph {...glyphs[i % glyphs.length]} tone="dark" className="size-10" />
                  <span className={`font-mono text-[13px] ${i === 1 ? "text-signal-ink" : "text-fog"}`}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.03em]">{b.title}</h3>
                <p className="text-[15px] text-fog">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The apps: real screens from the iPhone, iPad and Android app */}
      <section className="border-b border-line">
        <div className="shell flex flex-col gap-14 py-28 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
              <div data-reveal><Eyebrow className="text-steel">{a.eyebrow}</Eyebrow></div>
              {heading(a.title)}
            </div>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
              <p data-reveal className="text-[clamp(18px,1.6vw,22px)] leading-normal text-steel">{a.body}</p>
              <ul data-reveal className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {a.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px]">
                    <span aria-hidden="true" className="mt-[7px] size-2 shrink-0 rounded-[2px] bg-signal" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div data-reveal className="flex flex-wrap items-center gap-6">
                <Cta href={calenspot.appStore} variant="link" arrow="↗" external>{a.appStore}</Cta>
                <Cta href={calenspot.googlePlay} variant="link" arrow="↗" external>{a.googlePlay}</Cta>
              </div>
            </div>
          </div>
          <ul className="mx-[calc(-1*clamp(16px,4.5vw,64px))] flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden px-[clamp(16px,4.5vw,64px)] pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
            {appScreens.map((screen, i) => (
              <li
                key={screen}
                data-reveal
                style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                className="flex w-[72%] shrink-0 snap-center flex-col gap-5 sm:w-[44%] md:w-auto"
              >
                <PhoneFrame src={appShot(locale, screen)} alt={a.screens[i].alt} aspect="aspect-[600/1304]" sizes="(min-width: 768px) 30vw, 72vw" className="mx-auto w-full max-w-[320px]" />
                <div className="mx-auto flex w-full max-w-[320px] flex-col gap-1.5">
                  <h3 className="text-[19px] font-semibold tracking-[-0.03em]">{a.screens[i].title}</h3>
                  <p className="text-[15px] text-steel">{a.screens[i].body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p data-reveal className="text-[13px] text-steel">{a.sample}</p>
        </div>
      </section>

      {/* How: phone + engineering notes */}
      <section className="shell flex flex-wrap items-center gap-16 py-28 md:py-32">
        <div data-reveal className="relative mx-auto w-full max-w-[340px] flex-[0_1_340px]">
          <PhoneFrame src="/images/calenspot-mobile.webp" alt={copy.home.work.mobileAlt} sizes="340px" />
        </div>
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-10">
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow className="text-steel">{p.howEyebrow}</Eyebrow></div>
            {heading(p.howTitle)}
          </div>
          <ol className="flex flex-col border-t border-ink">
            {k.notes.map((n, i) => (
              <li key={n.title} data-reveal className="grid gap-3 border-b border-line py-7 md:grid-cols-[56px_1fr]">
                <span className="font-mono text-[13px] text-signal-deep">0{i + 1}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[22px] font-semibold tracking-[-0.03em]">{n.title}</h3>
                  <p className="text-steel">{n.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack */}
      <section className="border-t border-line bg-white">
        <div className="shell flex flex-wrap gap-12 py-24 md:py-28">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-5">
            <div data-reveal><Eyebrow className="text-steel">{p.stackEyebrow}</Eyebrow></div>
            {heading([p.stackTitle])}
            <p data-reveal className="max-w-[340px] text-steel">
              {p.stackNote}
            </p>
          </div>
          <div data-reveal className="min-w-0 flex-[999_1_720px]">
            <Architecture />
          </div>
        </div>
      </section>

      {/* Live today */}
      <section className="shell flex flex-col gap-12 py-28 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-5">
            <div data-reveal><Eyebrow className="text-steel">{p.liveEyebrow}</Eyebrow></div>
            {heading(p.liveTitle)}
          </div>
          <p data-reveal className="max-w-[420px] text-steel">
            {p.liveNote}
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {k.pricing.map((plan, i) => (
            <li
              key={plan.plan}
              data-reveal
              style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
              className={`flex flex-col gap-6 rounded-[22px] border p-8 ${i === 1 ? "border-ink bg-ink text-paper" : "border-line bg-white"}`}
            >
              <span className={`eyebrow ${i === 1 ? "text-signal-ink" : "text-steel"}`}>{plan.plan}</span>
              <span className="text-[44px] font-semibold leading-none tracking-[-0.04em]">{plan.price}</span>
              <span className={`text-[15px] ${i === 1 ? "text-fog" : "text-steel"}`}>{plan.note}</span>
            </li>
          ))}
        </ul>
        <div data-reveal>
          <Cta href={calenspot.url} variant="link" arrow="↗" external>
            {p.seeLive}
          </Cta>
        </div>
      </section>

      <NextStep title={p.nextStep} />
    </main>
    </ClientMessages>
  );
}
