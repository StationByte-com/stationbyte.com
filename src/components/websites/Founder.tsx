import Image from "next/image";
import type { Messages } from "next-intl";
import Eyebrow from "@/components/motion/Eyebrow";
import WhatsAppCta from "./WhatsAppCta";

type Copy = Messages["pages"]["websites"];

/** Who's behind it: a real face and a direct line, the honest stand-in for testimonials while the offer is new. */
export default function Founder({ copy }: { copy: Copy }) {
  const f = copy.founder;
  return (
    <section className="shell py-24 md:py-28">
      <div data-reveal className="grid items-center gap-10 rounded-[22px] border border-line bg-white p-7 md:grid-cols-[auto_minmax(0,1fr)] md:gap-14 md:p-12">
        <div className="relative size-28 overflow-hidden rounded-[22px] bg-ink md:size-56">
          <Image src="/images/pablo-italo.webp" alt={f.photoAlt} fill sizes="(min-width: 768px) 224px, 112px" className="object-cover" />
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <Eyebrow className="text-signal-deep">{f.eyebrow}</Eyebrow>
          <h2 className="display text-[clamp(30px,3.4vw,48px)]">
            <span className="line-mask"><span>{f.title[0]}</span></span>{" "}
            <span className="line-mask" style={{ "--reveal-delay": "90ms" } as React.CSSProperties}><span>{f.title[1]}</span></span>
          </h2>
          <p className="max-w-[620px] text-steel">{f.body}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <WhatsAppCta placement="founder" variant="primary" label={f.cta} message={copy.wa.sticky} opensLabel={copy.waOpens} />
            <span className="flex flex-col leading-tight">
              <span className="font-semibold">{f.name}</span>
              <span className="text-[14px] text-steel">{f.role}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
