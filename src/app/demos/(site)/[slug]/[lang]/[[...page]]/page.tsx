import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoLangs, demoLocale, type DemoLang } from "@/demos/types";
import { demoPath, demoSlugs, loadDemo } from "@/demos/registry";
import { DemoBar, WhatsAppFloat } from "@/demos/shared/AddOns";
import { demoContact } from "@/demos/shared/ui";
import ServicePage from "@/demos/shared/ServicePage";

type Params = { slug: string; lang: string; page?: string[] };

export const dynamicParams = false;

/** Every demo, in every language, home plus each service page, built at deploy time. */
export async function generateStaticParams(): Promise<Params[]> {
  const all: Params[] = [];
  for (const slug of demoSlugs) {
    const demo = await loadDemo(slug);
    if (!demo) continue;
    for (const lang of demoLangs) {
      all.push({ slug, lang, page: [] });
      for (const s of demo.copy[lang].services) all.push({ slug, lang, page: [s.slug] });
    }
  }
  return all;
}

async function resolve(params: Promise<Params>) {
  const { slug, lang, page } = await params;
  const demo = await loadDemo(slug);
  if (!demo || !(demoLangs as string[]).includes(lang) || (page && page.length > 1)) notFound();
  const l = lang as DemoLang;
  const copy = demo.copy[l];
  const serviceIndex = page?.[0] ? copy.services.findIndex((s) => s.slug === page[0]) : -1;
  if (page?.[0] && serviceIndex < 0) notFound();
  // The same page in each language: service pages are matched by position, since their slugs are translated.
  const paths = Object.fromEntries(
    demoLangs.map((x) => [x, demoPath(slug, x, serviceIndex >= 0 ? demo.copy[x].services[serviceIndex]?.slug : undefined)]),
  ) as Record<DemoLang, string>;
  const business = demo.business[l];
  return { demo, lang: l, copy, business, Logo: demo.logos[l], contact: demoContact(l, business.name, slug), serviceIndex, paths, href: (p?: string) => demoPath(slug, l, p) };
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { copy, business, serviceIndex, lang } = await resolve(params);
  const s = serviceIndex >= 0 ? copy.services[serviceIndex] : null;
  return {
    title: s ? `${s.title} · ${business.name}` : copy.title,
    description: s ? s.summary : copy.description,
    other: { "content-language": demoLocale[lang] },
  };
}

export default async function DemoPage({ params }: { params: Promise<Params> }) {
  const { demo, lang, copy, business, Logo, contact, serviceIndex, paths, href } = await resolve(params);
  const { Home } = demo;
  return (
    <div id="top">
      <DemoBar lang={lang} />
      {/* One main landmark around the design (its own header and footer included: they are the demo's content). */}
      <main id="main">
        {serviceIndex >= 0 ? (
          <ServicePage lang={lang} business={business} Logo={Logo} contact={contact} service={copy.services[serviceIndex]} others={copy.services.filter((_, i) => i !== serviceIndex)} href={href} paths={paths} />
        ) : (
          <Home lang={lang} copy={copy} meta={demo.meta} business={business} Logo={Logo} contact={contact} href={href} paths={paths} />
        )}
      </main>
      <WhatsAppFloat lang={lang} contact={contact} />
    </div>
  );
}
