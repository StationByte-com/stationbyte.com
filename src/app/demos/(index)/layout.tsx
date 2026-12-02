import { DemoHtml, demoMetadata, demoViewport } from "../shell";

export const metadata = demoMetadata;
export const viewport = demoViewport;

/** Root layout for the demos index. The document opens as Spanish; the index's ?lang= sets its text and <main lang>. */
export default function DemosIndexLayout({ children }: { children: React.ReactNode }) {
  return <DemoHtml lang="es">{children}</DemoHtml>;
}
