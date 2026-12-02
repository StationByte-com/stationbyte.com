import type { Messages } from "next-intl";
import Heading from "./Heading";
import WhatsAppCta from "./WhatsAppCta";

type Copy = Messages["pages"]["websites"];

/** The closing band for this offer: one question, one WhatsApp button (replaces the studio's generic next step). */
export default function Closing({ copy }: { copy: Copy }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-paper">
      <div className="shell flex flex-col gap-8 py-28 md:py-32">
        <Heading lines={copy.closingTitle} className="max-w-[860px] text-[clamp(40px,5vw,72px)]" />
        <p data-reveal className="max-w-[520px] text-fog">{copy.closingBody}</p>
        <div data-reveal>
          <WhatsAppCta placement="closing" variant="light" label={copy.ctaPrimary} message={copy.wa.hero} opensLabel={copy.waOpens} />
        </div>
      </div>
    </section>
  );
}
