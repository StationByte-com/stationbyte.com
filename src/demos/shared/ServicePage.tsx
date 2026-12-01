import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import type { DemoBusiness, DemoContact, DemoLang, DemoService, LogoProps } from "../types";
import { LanguageSwitch, accentText } from "./AddOns";
import { ui } from "./ui";

/** Copyright year, fixed when the page is built (pages are static). */
const YEAR = new Date().getFullYear();

/** An extra page ("Página extra" add-on): one service with its own URL, in the demo's brand colours. */
export default function ServicePage({
  lang,
  business: b,
  Logo,
  contact,
  service,
  others,
  href,
  paths,
}: {
  lang: DemoLang;
  business: DemoBusiness;
  Logo: ComponentType<LogoProps>;
  contact: DemoContact;
  service: DemoService;
  others: DemoService[];
  href: (page?: string) => string;
  paths: Record<DemoLang, string>;
}) {
  const t = ui[lang];
  const { brand } = b;
  return (
    <div style={{ background: brand.paper, color: brand.ink }}>
      <header className="sticky top-0 z-40 border-b border-black/10 backdrop-blur" style={{ background: `${brand.paper}ee` }}>
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3 md:px-10">
          <Link href={href()} className="flex items-center">
            <Logo variant="full" size={40} />
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitch lang={lang} paths={paths} />
            <a href={contact.call} target="_blank" rel="noopener" className="hidden min-h-11 items-center rounded-full px-5 text-[15px] font-semibold sm:flex" style={{ background: brand.primary, color: brand.onPrimary }}>
              {t.call} {b.phoneDisplay}
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1120px] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-10 md:py-24">
        <div className="flex flex-col gap-5">
          <Link href={href()} className="text-[14px] font-medium opacity-70 hover:opacity-100">← {t.backHome}</Link>
          <h1 className="text-[clamp(34px,5vw,58px)] font-extrabold leading-[1.05] tracking-[-0.03em]">{service.title}</h1>
          <p className="text-[18px] leading-relaxed opacity-80">{service.intro}</p>
          {service.priceFrom && <p className="text-[22px] font-bold" style={{ color: accentText(brand) }}>{service.priceFrom}</p>}
          <div className="flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener" className="flex min-h-12 items-center rounded-full px-6 font-semibold" style={{ background: brand.primary, color: brand.onPrimary }}>
              {t.askQuote}
            </a>
            <a href={contact.call} target="_blank" rel="noopener" className="flex min-h-12 items-center rounded-full border px-6 font-semibold" style={{ borderColor: brand.ink }}>
              {t.call} {b.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
          <Image src={`/images/demos/${service.image}.webp`} alt={service.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" preload />
        </div>
      </section>

      <section className="bg-white px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-[1120px] gap-12 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">{t.includes}</h2>
            <ul className="flex flex-col gap-3 text-[16px]">
              {service.includes.map((i) => (
                <li key={i} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-1.5 size-2.5 shrink-0 rounded-[3px]" style={{ background: brand.primary }} />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">{t.howWeWork}</h2>
            <ol className="flex flex-col gap-4">
              {service.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full text-[14px] font-bold" style={{ background: brand.primary, color: brand.onPrimary }}>{i + 1}</span>
                  <span className="flex flex-col"><strong>{s.title}</strong><span className="opacity-75">{s.body}</span></span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-10">
        <div className="mx-auto flex max-w-[860px] flex-col gap-4">
          <h2 className="text-[28px] font-bold tracking-[-0.02em]">{t.questions}</h2>
          {service.faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-black/10 bg-white px-5">
              <summary className="flex min-h-14 cursor-pointer items-center font-semibold">{f.q}</summary>
              <p className="pb-5 opacity-80">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-white px-5 py-16 md:px-10">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-6">
            <h2 className="text-[28px] font-bold tracking-[-0.02em]">{t.servicesTitle}</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={href(o.slug)} className="flex h-full flex-col gap-2 rounded-2xl border border-black/10 p-6 transition-colors hover:border-black/40">
                    <span className="text-[20px] font-bold">{o.title}</span>
                    <span className="opacity-75">{o.summary}</span>
                    <span className="mt-2 font-semibold" style={{ color: accentText(brand) }}>{t.seeService} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <footer className="px-5 py-10 text-[14px] md:px-10" style={{ background: brand.ink, color: brand.paper }}>
        <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-4">
          <span>© {YEAR} {b.name} · {b.city}</span>
          <span className="opacity-70">{t.legal.join(" · ")}</span>
        </div>
      </footer>
    </div>
  );
}
