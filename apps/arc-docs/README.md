# Solid Arc

A shadcn-style component library for **SolidJS + Ark UI**. Beautifully designed,
accessible components you copy into your app and own outright — open code, no
black boxes. Built on [Ark UI](https://ark-ui.com) headless primitives and
styled with Tailwind v4 tokens in shadcn's vocabulary, so the whole system
restyles from one file.

## Stack

- **[SolidJS](https://solidjs.com)** — fine-grained reactivity, no virtual DOM
- **[Ark UI](https://ark-ui.com)** — accessible headless primitives (keyboard + ARIA)
- **[Tailwind CSS v4](https://tailwindcss.com)** — token-based theming via `@tailwindcss/vite`
- **[TanStack Router](https://tanstack.com/router)** — type-safe, file-based routing
- **[TanStack Form](https://tanstack.com/form)** — headless form state
- **[CVA](https://cva.style)** — variant management
- **[lucide-solid](https://lucide.dev)** — icons

## Getting started

```bash
pnpm install
pnpm dev         # builds the registry, then Vite on http://localhost:9500
```

Other scripts:

| Script          | What it does                      |
| --------------- | --------------------------------- |
| `npm run dev`   | Dev server (port 9500)            |
| `npm run build` | Production build + `tsc --noEmit` |
| `npm run serve` | Preview the production build      |
| `npm run lint`  | `oxlint`                          |
| `npm run fmt`   | `oxfmt`                           |

## Component gallery

Every component has a live preview. Run the dev server and open
[`/components`](http://localhost:9500/components) — the sidebar lists all of them,
each route is a working demo of every variant.

## Using the components in your app

Components are distributed as a [shadcn-compatible registry](https://ui.shadcn.com/docs/registry):
the CLI copies the source into your project, installs npm dependencies, pulls in
other components it depends on, and merges any CSS into your stylesheet.

**1. Prerequisites** — a Solid + Vite + Tailwind v4 app with an `@/` alias:

```ts
// vite.config.ts
resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } }
```

```jsonc
// tsconfig.json → compilerOptions
"paths": { "@/*": ["./src/*"] }
```

**2. `components.json`** at the project root:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/index.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}
```

**3. Add components:**

```bash
npx shadcn@latest add https://solidui-components.pages.dev/r/dialog.json
# → components/ui/dialog/dialog.tsx, plus button, spinner, utils and the theme
```

Every preview page shows its install command and the full source, so you can
also copy files by hand: put them in `src/components/ui/<name>/`, and copy
`src/lib/utils.ts` plus the tokens in `src/styles/styles.css`.

Each component exposes two layers:

- **Assembled** — `<Select>`, `<Checkbox>`, `<Switch>`, `<ColorPicker>` … ready to drop in.
- **Parts** — every Ark part is exported and styled (`CheckboxRoot`,
  `CheckboxControl`, `SwitchThumb`, …), plus `XRootProvider` + the `useX()` hook
  for controlling state from outside, and `XContext` for reading it.

## Registry

`registry.json` is the source of truth for what's published (name, title,
description, category, files). Everything derivable — npm deps, registry deps,
component CSS — is inferred by `scripts/build-registry.ts`, which writes
`public/r/*.json` (gitignored; built on `dev` and `build`).

| Script                | What it does                                              |
| --------------------- | --------------------------------------------------------- |
| `pnpm registry:build` | Build `public/r` (set `REGISTRY_URL` to build for another address) |
| `pnpm registry:check` | Fail if a component folder is missing from registry.json           |

**Adding a component:** create `src/components/ui/<name>/<name>.tsx` (+ `index.ts`,
and `<name>.css` if it needs keyframes/global rules — import that file from
`src/styles/styles.css` too), add an entry to `registry.json`, and add
`src/routes/components/<name>.tsx` using `PreviewPage` and `Example` from
`@/docs/preview`, and add a tile specimen for it to `src/docs/specimens.tsx`.
The sidebar, the components index and the landing page read the list from the
registry.

A page only writes its examples. `plugins/example-code.ts` reads the route file
at build time and gives each `<Example>` its code (the imports and helpers it
uses, then its JSX) and the page its list of examples, parts and dependencies,
so the code a visitor sees is the code that runs.

The registry is served from the site, at `https://solidui-components.pages.dev/r`. That
address is written once, in `packages/site/src/config.ts`: a plain build puts it in the
install commands the pages print and in the dependencies between items. To build for
another address, set `VITE_COMPONENTS_URL=https://<host>` (no `/r`); the pages and the
registry both follow. `REGISTRY_URL=http://<host>/r` changes the registry files alone,
which is what the dev script does to point them at the local server.

## Project layout

```
src/
├── components/ui/<name>/   # the component layer — one folder per component
│   ├── <name>.tsx          #   implementation (cva variants, data-slot, etc.)
│   ├── <name>.css          #   optional: keyframes / data-part rules it needs
│   └── index.ts            #   barrel export
├── docs/                   # page template, sidebar, registry catalog, tile specimens
├── routes/
│   ├── index.tsx           # landing page
│   └── components/         # one route per component — the live gallery
├── styles/                 # Tailwind v4 tokens (styles.css) + data-* variants (variants.css)
└── lib/utils.ts            # cn() className merge helper
registry.json               # what's published to the registry
scripts/build-registry.ts   # registry.json → public/r/*.json
```

## Conventions

- Each component lives in `src/components/ui/<name>/` and re-exports from `index.ts`.
- Imports use the `@/` alias (`@/lib/utils`, `@/components/ui/button/button`) so
  the shadcn CLI can rewrite them to the consumer's aliases.
- Ark-backed components export every part, `XRootProvider`, `XContext` and the
  `useX` / `useXContext` hooks.
- Parts carry a `data-slot="<name>"` attribute for styling hooks and testing.
- Props are split with `splitProps`; `class` always merges last via `cn`.
- Variants use CVA; polymorphism uses Ark's `asChild` render-prop pattern.
- Shared custom variants (`data-open`, `data-disabled`, …) live in
  `src/styles/variants.css`; component-specific CSS lives next to the component.

## Notes

- **Dev runs on port 9500** (`server.port` in `vite.config.js`).
- `autoCodeSplitting` is enabled only for production builds — leaving it on in
  dev breaks Solid HMR (route components get extracted into split chunks that
  aren't refresh boundaries).
