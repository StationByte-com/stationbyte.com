import Link from "next/link";
import { examples, exampleShot, exampleTrades, isDarkBar, whatsappHref } from "@/content/websites";
import { IPhone, MacBook } from "@/components/websites/DeviceFrames";
import { demoPath, loadDemo } from "@/demos/registry";
import { demoLangs, demoLocale } from "@/demos/types";

const tradeNames = { reformas: "Reformas", fontaneria: "Fontanería", electricidad: "Electricidad", pintura: "Pintura" } as const;

export const metadata = {
  title: "Webs de ejemplo",
  description: "Doce webs de ejemplo para oficios, cada una como un negocio ficticio en España, Estados Unidos y Brasil.",
};

/** Index of every demo, grouped by trade: the place to pick one to send a prospect. */
export default async function DemosIndex() {
  const groups = await Promise.all(
    exampleTrades.map(async (trade) => ({
      trade,
      demos: await Promise.all(examples[trade].map(async (ex) => ({ ex, demo: await loadDemo(ex.id) }))),
    })),
  );
  return (
    <main className="shell flex flex-col gap-16 py-16 md:py-24">
      <header className="flex flex-col gap-4">
        <p className="eyebrow text-signal-deep">StationByte · Demos</p>
        <h1 className="display text-[clamp(40px,6vw,80px)]">Webs de ejemplo</h1>
        <p className="max-w-[620px] text-steel">
          Doce diseños, tres por oficio, cada uno como un negocio ficticio en España, Estados Unidos y Brasil, con todos los extras activados: varios idiomas, páginas de servicio, ficha de Google, reseñas e imagen de
          marca.{" "}
          <Link href="/es/websites" className="text-signal-deep underline underline-offset-2">
            Ver planes y precios
          </Link>
        </p>
        <a
          href={whatsappHref("Hola, he visto las webs de ejemplo y quiero una para mi negocio: ", "es")}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-12 w-fit items-center gap-2.5 rounded-full bg-ink px-6 text-paper transition-colors hover:bg-signal"
        >
          ¿Te gusta? Pídela por WhatsApp <span aria-hidden="true">→</span>
        </a>
      </header>
      {groups.map(({ trade, demos }) => (
        <section key={trade} className="flex flex-col gap-6">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">{tradeNames[trade]}</h2>
          <ul className="grid gap-x-10 gap-y-14 md:grid-cols-3">
            {demos.map(({ ex, demo }, i) =>
              demo ? (
                <li key={ex.id} className="flex flex-col gap-4">
                  <Link href={demoPath(ex.id, "es")} className="group flex flex-col gap-3">
                    <span className="relative block pb-[7%] pr-[13%] transition-transform duration-700 ease-station group-hover:-translate-y-1.5">
                      <MacBook src={exampleShot(ex.id, "es", "mac")} alt="" url={ex.host.es} sizes="(min-width: 768px) 30vw, 90vw" />
                      <span className="absolute bottom-0 right-0 w-[25%]">
                        <IPhone src={exampleShot(ex.id, "es", "iphone")} alt="" sizes="120px" bar={ex.bar.es} dark={isDarkBar(ex.bar.es)} />
                      </span>
                    </span>
                    <span className="font-semibold">
                      {String.fromCharCode(65 + i)} · {demo.meta.design}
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
