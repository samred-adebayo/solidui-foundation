# solidui-foundation

SolidJS building blocks in one monorepo: components, charts, visual effects, page sections
and the design tokens they share, plus the docs apps that show them. Built on Solid 1.9,
Ark UI 5 and Tailwind CSS 4, with [Vite+](https://viteplus.dev/guide/) (`vp`) and pnpm as
the toolchain.

The packages are private and ship as `.tsx` source. Each docs app builds a shadcn-style
registry from them, so components are copied into a project rather than installed.

## Packages

| Package            | What it is                                                                         |
| ------------------ | ---------------------------------------------------------------------------------- |
| `@solidui/ui`      | Solid Arc: shadcn-style components on Ark UI.                                      |
| `@solidui/charts`  | Static charts on Apache ECharts, a SolidJS port of EvilCharts.                     |
| `@solidui/effects` | Visual effects: backgrounds, spotlights, marquees.                                 |
| `@solidui/blocks`  | Page sections built from `ui`, `effects` and `charts`.                             |
| `@solidui/tokens`  | Design tokens (light and dark), the Tailwind `@theme` mapping, the theme switcher. |

## Apps

All three are TanStack Solid Start apps.

| App                | What it is                              | Dev command         | Port |
| ------------------ | --------------------------------------- | ------------------- | ---- |
| `apps/arc-docs`    | Docs and registry for `@solidui/ui`     | `vp run dev:arc`    | 9500 |
| `apps/charts-docs` | Docs and registry for `@solidui/charts` | `vp run dev:charts` | 9501 |
| `apps/blocks`      | Gallery and registry for the blocks     | `vp run dev:blocks` | 9502 |

## Commands

| Task                             | Command                                                    |
| -------------------------------- | ---------------------------------------------------------- |
| Install                          | `vp install`                                               |
| Dev server for one app           | `vp run dev:arc`, `vp run dev:charts`, `vp run dev:blocks` |
| Format + lint + type check (all) | `vp check` (`--fix` to fix)                                |
| Tests (all packages)             | `vp run -r test`                                           |
| Build (all packages)             | `vp run -r build`                                          |
| Everything: check, tests, build  | `vp run ready`                                             |

`vp install` downloads the pinned Node (`devEngines.runtime`) and pnpm
(`devEngines.packageManager`), so neither needs installing by hand.

On a fresh clone, run `vp run -r build` (or start a dev server) once before `vp check` or
`vp run ready`. Each app's `routeTree.gen.ts` is generated, not committed, and the type
check fails without it.

## Rules of the repo

- **Shared versions live in the catalog** in `pnpm-workspace.yaml`; manifests use
  `"catalog:"`. For a major bump, edit the version there and run `vp install`. The Solid
  group moves together. `vite-plus` and the `vite` core alias are a pair: bump both, then
  run `vp install` and `vp migrate`.
- **fmt and lint are configured only in the root `vite.config.ts`.** `vp check` ignores
  package-level blocks.
- **Registries are generated.** `registry.json` and `public/r` come from the
  `build-registry` scripts; `node scripts/build-registry.ts --check` in `packages/ui`
  verifies the committed file.

## Commit hooks and CI

- `vp install` runs `prepare` → `vp config`, which installs the pre-commit hook.
- The hook runs `vp staged` → `vp check --fix` on staged files (`staged` in the root
  `vite.config.ts`).
- Skip once with `VP_GIT_HOOKS=0 git commit …`; turn off for a clone with `vp hooks disable`.
- CI (`.github/workflows/ci.yml`) builds once, then runs `vp run ready`, on pushes to
  `main` and on pull requests. Dependabot keeps the Action versions current.

## License

MIT, see [LICENSE](LICENSE). `@solidui/charts` is a port of
[EvilCharts](https://evilcharts.com) by Gurbinder; its attribution is in
[apps/charts-docs/LICENSE](apps/charts-docs/LICENSE).
