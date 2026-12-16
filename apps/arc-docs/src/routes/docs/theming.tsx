import { createFileRoute } from "@tanstack/solid-router";
import { createSignal, For, onMount } from "solid-js";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { A, C, Code, DocPage, H2, P } from "@/docs/prose";
import { GITHUB_URL } from "@/docs/site";

export const Route = createFileRoute("/docs/theming")({
  component: Theming,
});

const groups: { title: string; tokens: { name: string; use: string }[] }[] = [
  {
    title: "Surfaces and text",
    tokens: [
      { name: "background", use: "Page background" },
      { name: "foreground", use: "Body text, primary buttons" },
      { name: "muted", use: "Hover fills, tracks, subtle panels" },
      { name: "muted-foreground", use: "Secondary text, icons" },
      { name: "popover", use: "Menus, dialogs, inputs" },
      { name: "popover-foreground", use: "Text on popovers" },
      { name: "border", use: "Borders and dividers" },
      { name: "ring", use: "Focus rings" },
    ],
  },
  {
    title: "Brand",
    tokens: [
      { name: "brand", use: "Accent buttons, checked states, links" },
      { name: "brand-foreground", use: "Text on brand" },
    ],
  },
  {
    title: "Status",
    tokens: [
      { name: "success", use: "Text and icons" },
      { name: "success-subtle", use: "Soft background" },
      { name: "success-border", use: "Soft border" },
      { name: "warning", use: "Text and icons" },
      { name: "warning-subtle", use: "Soft background" },
      { name: "warning-border", use: "Soft border" },
      { name: "destructive", use: "Text, icons, invalid fields" },
      { name: "destructive-subtle", use: "Soft background" },
      { name: "destructive-border", use: "Soft border" },
    ],
  },
];

function TokenTable(props: { tokens: { name: string; use: string }[] }) {
  // Read the live values so this table can't drift from the stylesheet.
  const [values, setValues] = createSignal<Record<string, string>>({});
  onMount(() => {
    const style = getComputedStyle(document.documentElement);
    setValues(
      Object.fromEntries(
        props.tokens.map((t) => [t.name, style.getPropertyValue(`--${t.name}`).trim()]),
      ),
    );
  });

  return (
    <div class="overflow-x-auto rounded-lg border border-border">
      <table class="w-full text-left text-sm">
        <thead class="bg-muted/50 text-muted-foreground">
          <tr>
            <th class="px-3 py-2 font-medium">Token</th>
            <th class="px-3 py-2 font-medium">Used for</th>
            <th class="px-3 py-2 font-medium">Value</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border">
          <For each={props.tokens}>
            {(t) => (
              <tr>
                <td class="px-3 py-2">
                  <span class="flex items-center gap-2.5">
                    <span
                      class="size-5 shrink-0 rounded border border-border"
                      style={{ background: `var(--${t.name})` }}
                    />
                    <code class="font-mono text-xs">{t.name}</code>
                  </span>
                </td>
                <td class="px-3 py-2 text-muted-foreground">{t.use}</td>
                <td class="px-3 py-2 font-mono text-xs whitespace-nowrap text-muted-foreground">
                  {values()[t.name]}
                </td>
              </tr>
            )}
          </For>
        </tbody>
      </table>
    </div>
  );
}

function Theming() {
  return (
    <DocPage
      path="/docs/theming"
      title="Theming"
      lead="Every component reads the same handful of CSS variables. Change them in one place and the whole set follows."
    >
      <H2 id="how">How it works</H2>
      <P>
        Tokens are plain CSS variables on <C>:root</C>. A Tailwind <C>@theme inline</C>{" "}
        block maps each one to a color, so <C>--brand</C> becomes <C>bg-brand</C>,{" "}
        <C>text-brand</C>, <C>border-brand/40</C> and so on. The CLI writes both into your
        stylesheet when you add your first component.
      </P>
      <Code
        title="src/index.css (excerpt)"
        lang="css"
        code={`@theme inline {
  --color-brand: var(--brand);
  --color-brand-foreground: var(--brand-foreground);
}

:root {
  --brand: oklch(0.5 0.134 242.749);
  --brand-foreground: oklch(0.977 0.013 236.62);
}`}
      />
      <P>
        For lighter tints, use Tailwind's opacity modifier instead of a new token:{" "}
        <C>bg-brand/10</C>, <C>bg-foreground/15</C>.
      </P>

      <For each={groups}>
        {(group) => (
          <>
            <H2 id={group.title.toLowerCase().replace(/\W+/g, "-")}>{group.title}</H2>
            <TokenTable tokens={group.tokens} />
          </>
        )}
      </For>

      <H2 id="change-brand">Changing the brand color</H2>
      <P>
        Set <C>--brand</C> and a readable <C>--brand-foreground</C>. Anything using the{" "}
        <C>brand</C> variant — buttons, checked switches and checkboxes, the sliding
        segment indicator — picks it up.
      </P>
      <Code
        lang="css"
        code={`:root {
  --brand: oklch(0.55 0.2 300);            /* violet */
  --brand-foreground: oklch(0.98 0.01 300);
}`}
      />
      <div class="flex flex-wrap items-center gap-3 rounded-lg border border-border p-4">
        <Button variant="brand">Brand button</Button>
        <Badge variant="brand">Badge</Badge>
        <span class="text-sm text-muted-foreground">
          — both read <C>--brand</C> right now.
        </span>
      </div>

      <H2 id="status-colors">Status colors</H2>
      <P>
        Each status has three tokens: a saturated color for text and icons, and a{" "}
        <C>-subtle</C> background with a matching <C>-border</C> for soft surfaces like
        alerts and rich toasts. The pale pairs are opaque, so stacked toasts don't show
        through each other.
      </P>

      <H2 id="type">Fonts and radius</H2>
      <P>
        <C>--font-sans</C> and <C>--font-mono</C> live in the same <C>@theme</C> block;
        change them to any loaded font. Corner radius uses Tailwind's scale directly (
        <C>rounded-md</C> for controls, <C>rounded-xl</C> for dialogs and cards), so to
        change it, edit the component classes — they're in your codebase.
      </P>
      <P>
        The full token file is{" "}
        <A href={`${GITHUB_URL}/blob/main/packages/tokens/src/tokens.css`}>
          packages/tokens/src/tokens.css
        </A>
        .
      </P>
    </DocPage>
  );
}
