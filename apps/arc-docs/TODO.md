# TODO

A shadcn-style component library for **SolidJS + Ark UI**. The component layer
lives in `src/components/ui/<name>/`. This file tracks what's next.

---

## 🅿️ Parked (not now)

### Make it distributable

Turn the `ui/` folder into an installable registry like shadcn — so components
can be pulled into other projects instead of living only inside this app.

- [x] `components.json` documented for consumers (README → "Using the components")
- [x] `registry.json` + per-component entries; deps/CSS inferred by `scripts/build-registry.ts`
- [x] Internal imports use `@/lib/utils` / `@/components/ui/*` → registryDependencies
- [x] `add` flow — `npx shadcn add <url>/r/<name>.json` (verified in a clean Solid app)
- [ ] Publish registry — host picked: the docs site on Cloudflare Pages, at `https://solidui-components.pages.dev/r`; live after the first deploy (root README, "Deploying")

### Missing components

Ark UI primitives / common shadcn components not yet ported.

- [x] Separator _(implemented — component, preview, sidebar entry)_
- [x] Attachment _(implemented — media/content/actions/trigger/group, states, preview)_
- [x] Progress _(implemented — root/label/value-text/track/range, h+v orientation, indeterminate; preview, sidebar entry. Later extended with circle/circle-track/circle-range for the circular variant — see Ring. Indeterminate now actually animates (sliding shimmer / traveling arc) instead of rendering a static shape — Ark clears width/dasharray when value=null and expects consumer CSS for the `[data-state=indeterminate]` visual, per its styling guide. Also fixed a double-rotation bug: `ProgressCircle` no longer applies its own `-rotate-90` since Ark's `CircleRange` already rotates -90deg internally (zag-js v1.41.2) — the extra rotation was putting the arc start at 6 o'clock instead of 12)_
- [x] Ring _(user-contributed, ported from an app, then redesigned for correctness — circular gauge composing the Progress circle primitives. Now extends Ark `Progress.Root` props verbatim (no more custom `value: number|null` that shadowed Ark and broke indeterminate); adds only `size`/`stroke`/`label`/`tone`. Indeterminate is `defaultValue={null}` (a controlled `value={null}` is ambiguous → Ark falls back to default = determinate). Uptime threshold coloring moved out of the library into an app helper in the preview — lib provides the `tone` mechanism, app owns the policy. own `ui/ring/` folder; preview, sidebar entry)_
- [ ] Skeleton
- [x] Collapsible _(implemented — root/trigger/indicator/content, height + partial-collapse animation, rotating indicator, disabled/nested/controlled; preview, sidebar entry)_
- [x] Bubble _(new shadcn component — presentational; root/content/reactions/group, 7 variants, start/end align, asChild link/button content, reactions side/align, collapsible compose; preview, sidebar entry)_
- [x] Marker _(new shadcn component — presentational; root/icon/content, default/border/separator variants, asChild link/button root, role=status; preview, sidebar entry. Shimmer example skipped — utility not in repo)_
- [x] Message _(new shadcn component — presentational row layout; group/avatar/content/header/footer, start/end align, avatar footer-shift, ghost px-0; composes Avatar+Bubble+Marker; preview, sidebar entry. Also added `group-data-[align=end]/message:self-end` to Bubble)_
- [ ] **MessageScroller — parked (big: it's a scroll-behavior engine, not a
      styling port).** Unlike Bubble/Marker/Message, its value is the headless
      logic in shadcn's `@shadcn/react/message-scroller` package — there is **no
      Ark/Solid primitive**, so it'd be a from-scratch reimplementation of the
      scroll state machine in SolidJS (~300–500 lines). Parts to build:
      `MessageScrollerProvider` (state owner) + `MessageScroller` (frame) +
      `Viewport` + `Content` + `Item` (with `messageId` + `scrollAnchor`) +
      `Button`, plus hooks `useMessageScroller` (scrollToEnd/Start/Message),
      `useMessageScrollerVisibility` (currentAnchorId/visibleMessageIds),
      `useMessageScrollerScrollable` (start/end edges). Behaviors: follow live
      edge only while at it, release on any interaction, anchor new turn near
      top with `scrollPreviousItemPeek`, `defaultScrollPosition="last-anchor"`,
      `preserveScrollOnPrepend` (the fiddly one), `data-autoscrolling`,
      `content-visibility:auto` rows. Composes the Message component as rows.
      **Decide scope when picking up:** core-behavior MVP vs full fidelity.
- [x] Breadcrumb _(implemented — root/list/item/link/page/separator/ellipsis, asChild polymorphic link (router Link compatible), custom separator, dropdown + collapsed-ellipsis compose with DropdownMenu; preview, sidebar entry)_
- [ ] Carousel
- [ ] Menubar
- [ ] Navigation Menu
- [x] Resizable / Splitter _(splitter)_
- [x] Scroll Area
- [x] Pin Input _(implemented on Ark's PinInput — root/label/control/input/hidden-input/separator; numeric/alphanumeric/mask/otp/disabled/invalid/controlled; individually-boxed gapped slots (not shadcn's input-otp connected look — that lib is React-only); re-exports usePinInput/RootProvider; preview, sidebar entry)_
- [x] Number Input / Editable / Rating / Color Picker / Tree View
- [x] Drawer, Password Input, Toggle, Toggle Group, Segment Group, Steps, Clipboard, Listbox, Fieldset

---

## 🔎 Polish & audit (current focus)

Findings from a pass over the 34 components in `src/components/ui/`.
Evidence noted per item; nothing here is fixed yet.

### Dark mode — the big gap

- [ ] **No dark theme tokens.** `src/styles/styles.css` defines only `:root`
      (light) values for `--background`, `--foreground`, `--border`, etc. There
      is **no `.dark { … }` override**, and **zero `dark:` utilities** anywhere
      in `ui/`. Despite using shadcn's token vocabulary, the library is
      effectively light-only. Decide: `.dark` class strategy vs
      `prefers-color-scheme`, then add the full token set.
- [x] **Hardcoded overlay/border colors** won't adapt to a theme:
      `bg-black/20` backdrops in `dialog.tsx:38`, `sheet.tsx:111`,
      `command.tsx:580`; `border-black/8` in `avatar.tsx:19`.
      Tokenize (e.g. `bg-overlay`, `border-border`).

### Consistency

- [x] **`data-slot`** added to `button` and `spinner`. (`toast` already had it
      on every part in `toaster.tsx`; the `toast.ts` singleton has no DOM.)
- [ ] **No `ui/index.ts` barrel.** Every import is by full path
      (`~/components/ui/button`). A barrel (or per-component barrels only) is a
      DX choice worth making explicit — and matters for the distribution plan.
- [x] **Empty `ui/separator/` directory** — now implemented.
- [x] **Combobox `resetFilterOnOpen` — promoted to module export.** After a
      value is selected the input holds its label and the collection stays
      filtered to it, so reopening shows only that one item. Fix clears the
      query when the popup opens via click (`input-click`/`trigger-click`, not
      `input-change`, and not on close). Exported from `ui/combobox`, but
      generalized to take a **thunk** — `resetFilterOnOpen(() => filter(""))` —
      not `filter` itself. Rationale: the reset-on-open problem has two
      independent axes — the _query_ (universal: always "clear it so reopening
      shows the full collection") and the _items_ (varies: static, mutated,
      backend-loaded, async). The collection's own `reset()` conflates them
      ("clear query + restore `initialItems`"), which is wrong once items aren't
      a hardcoded array — it wipes Creatable's upserted tags and would clobber
      backend-loaded items. So the helper owns only the query axis; items stay
      the consumer's concern. Thunk form is data-source-agnostic: static/mutated
      pass `() => filter("")`, async passes `() => list().setFilterText("")`
      (no `useListCollection.filter` at all). All 6 previews wired onto it,
      including Basic (was the odd one using unguarded `() => reset()`, which
      fired on every open/close and could clobber a type-to-open filter).

### Docs / hygiene

- [x] **README** rewritten — real intro, stack, scripts, dev (`port 9500`),
      `/previews` pointer, layout + conventions.

### Verified OK (not issues)

- Interactive components (dropdown-menu, combobox, command, popover, select,
  tooltip) style focus/active via Ark `data-highlighted` / `data-state`, not
  `focus-visible` — this is correct, not a gap.
- No `any` / `as any`, no stray `TODO`/`FIXME` in `ui/`.
- Icon-only triggers that need labels use `sr-only` (dialog, sheet, command,
  pagination, toaster).
