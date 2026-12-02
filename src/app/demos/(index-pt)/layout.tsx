import { DemoHtml, demoMetadata, demoViewport } from "../shell";

export const metadata = demoMetadata;
export const viewport = demoViewport;

/** Root layout for the Portuguese demos index at /demos/pt. */
export default function DemosIndexPtLayout({ children }: { children: React.ReactNode }) {
  return <DemoHtml lang="pt">{children}</DemoHtml>;
}
