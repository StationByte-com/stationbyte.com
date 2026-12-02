import { DemoHtml, demoMetadata, demoViewport } from "../shell";

export const metadata = demoMetadata;
export const viewport = demoViewport;

/** Root layout for the Spanish demos index at /demos and for each demo's /demos/<slug> redirect. */
export default function DemosIndexLayout({ children }: { children: React.ReactNode }) {
  return <DemoHtml lang="es">{children}</DemoHtml>;
}
