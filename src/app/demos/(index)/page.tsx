import { redirect } from "next/navigation";
import DemosIndexView, { demoIndexHref, demoIndexMetadata } from "../index-view";

type Props = { searchParams: Promise<{ lang?: string }> };

/** The Spanish index. Older ?lang=en and ?lang=pt links move to their own addresses. */
export async function generateMetadata() {
  return demoIndexMetadata("es");
}

export default async function DemosIndex({ searchParams }: Props) {
  const { lang } = await searchParams;
  if (lang === "en" || lang === "pt") redirect(demoIndexHref(lang));
  return <DemosIndexView lang="es" />;
}
