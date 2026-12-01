import { DemoHtml, demoMetadata, demoViewport } from "../shell";

export const metadata = demoMetadata;
export const viewport = demoViewport;

/** Root layout for the demos index (written in Spanish, for us and for prospects in Spain). */
export default function DemosIndexLayout({ children }: { children: React.ReactNode }) {
  return <DemoHtml lang="es">{children}</DemoHtml>;
}
