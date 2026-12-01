import { demoLangs, type DemoLang } from "@/demos/types";
import { DemoHtml, demoMetadata, demoViewport } from "../../../shell";

export const metadata = demoMetadata;
export const viewport = demoViewport;

/** Root layout for one demo in one language: the document's language follows the URL (/demos/<slug>/<es|en|pt>). */
export default async function DemoLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <DemoHtml lang={(demoLangs as string[]).includes(lang) ? (lang as DemoLang) : "es"}>{children}</DemoHtml>;
}
