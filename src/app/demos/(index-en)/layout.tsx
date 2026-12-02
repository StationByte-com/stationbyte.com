import { DemoHtml, demoMetadata, demoViewport } from "../shell";

export const metadata = demoMetadata;
export const viewport = demoViewport;

/** Root layout for the English demos index at /demos/en. */
export default function DemosIndexEnLayout({ children }: { children: React.ReactNode }) {
  return <DemoHtml lang="en">{children}</DemoHtml>;
}
