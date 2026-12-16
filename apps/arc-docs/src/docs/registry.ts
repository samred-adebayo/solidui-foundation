/**
 * Docs-side view of registry.json — the single source of truth for which
 * components exist. Drives the sidebar, the landing page and the component pages.
 */
import registry from "@solidui/ui/registry.json";

export type Category =
  | "form"
  | "overlay"
  | "navigation"
  | "layout"
  | "feedback"
  | "data-display"
  | "chat";

export interface CatalogItem {
  name: string;
  title: string;
  description: string;
  category: Category;
  files: string[];
}

export const categoryLabels: Record<Category, string> = {
  form: "Forms",
  overlay: "Overlays",
  navigation: "Navigation",
  layout: "Layout",
  feedback: "Feedback",
  "data-display": "Data display",
  chat: "Chat",
};

export const catalog: CatalogItem[] = registry.items
  .filter((item) => item.type === "registry:ui")
  .map((item) => ({
    name: item.name,
    title: item.title,
    description: item.description,
    category: ((item as { categories?: string[] }).categories?.[0] ??
      "layout") as Category,
    files: item.files.map((f) => f.path),
  }));

export const catalogByCategory = (Object.keys(categoryLabels) as Category[])
  .map((category) => ({
    category,
    label: categoryLabels[category],
    items: catalog.filter((item) => item.category === category),
  }))
  .filter((group) => group.items.length > 0);

/** Every component in the order the sidebar lists them. */
export const catalogInOrder: CatalogItem[] = catalogByCategory.flatMap(
  (group) => group.items,
);

export function getItem(name: string): CatalogItem | undefined {
  return catalog.find((item) => item.name === name);
}

/**
 * Where the built registry (public/r) is served from. Pages are prerendered at
 * build time, where there is no `window.location`, so the origin is fixed: the
 * dev server in dev, the deployed site otherwise. Keep in step with
 * REGISTRY_URL in packages/ui/scripts/build-registry.ts.
 */
export const registryUrl = (): string =>
  import.meta.env.VITE_REGISTRY_URL ??
  (import.meta.env.DEV ? "http://localhost:9500/r" : "https://solid-arc.brimble.app/r");

export const installCommand = (name: string): string =>
  `npx shadcn@latest add ${registryUrl()}/${name}.json`;

/** A file as the build highlighted it, and as it is written, for copying. */
export type Source = { html: string; code: string };

// Component sources, loaded on demand for the "Source" panel. Keys are
// relative to this file; registry paths are relative to packages/ui.
const sources = import.meta.glob<Source>(
  "../../../../packages/ui/src/components/ui/*/*.{ts,tsx,css}",
  { query: "?shiki" },
);

export async function loadSource(path: string): Promise<Source | undefined> {
  return sources[`../../../../packages/ui/${path}`]?.();
}

export const componentPath = (name: string): string => `/components/${name}`;
