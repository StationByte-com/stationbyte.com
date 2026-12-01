import { notFound, redirect } from "next/navigation";
import { demoPath, demoSlugs, isDemoSlug } from "@/demos/registry";

export const dynamicParams = false;
export const generateStaticParams = () => demoSlugs.map((slug) => ({ slug }));

/** /demos/<slug> opens the demo in Spanish, the language the sample businesses work in. */
export default async function DemoRoot({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isDemoSlug(slug)) notFound();
  redirect(demoPath(slug, "es"));
}
