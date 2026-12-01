import type { DemoModule } from "./types";

/**
 * Every demo, loaded on demand so each page only ships its own design. Add a demo by creating
 * src/demos/<slug>/index.ts (default export: DemoModule) and listing its slug here.
 */
export const demoLoaders = {
  "reformas-a": () => import("./reformas-a"),
  "reformas-b": () => import("./reformas-b"),
  "reformas-c": () => import("./reformas-c"),
  "fontaneria-a": () => import("./fontaneria-a"),
  "fontaneria-b": () => import("./fontaneria-b"),
  "fontaneria-c": () => import("./fontaneria-c"),
  "electricidad-a": () => import("./electricidad-a"),
  "electricidad-b": () => import("./electricidad-b"),
  "electricidad-c": () => import("./electricidad-c"),
  "pintura-a": () => import("./pintura-a"),
  "pintura-b": () => import("./pintura-b"),
  "pintura-c": () => import("./pintura-c"),
} satisfies Record<string, () => Promise<{ default: DemoModule }>>;

export type DemoSlug = keyof typeof demoLoaders;
export const demoSlugs = Object.keys(demoLoaders) as DemoSlug[];
export const isDemoSlug = (s: string): s is DemoSlug => s in demoLoaders;

export async function loadDemo(slug: string): Promise<DemoModule | null> {
  return isDemoSlug(slug) ? (await demoLoaders[slug]()).default : null;
}

/** /demos/<slug>/<lang>[/<page>] */
export const demoPath = (slug: string, lang: string, page?: string) => `/demos/${slug}/${lang}${page ? `/${page}` : ""}`;
