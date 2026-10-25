import { createFileRoute } from "@tanstack/solid-router";

import { A, C, Code, DocPage, H2, P } from "@/docs/prose";

export const Route = createFileRoute("/docs/composition")({
  component: Composition,
});

function Composition() {
  return (
    <DocPage
      path="/docs/composition"
      title="Composition"
      lead="Use a component as-is, rebuild it from its parts, or drive it from outside. The same file supports all three."
    >
      <H2 id="layers">Assembled and parts</H2>
      <P>
        Most components ship an assembled version for the common case, built from exported
        parts you can use directly. Checkbox, for example:
      </P>
      <Code
        title="Assembled"
        code={`<Checkbox defaultChecked>
  <CheckboxLabel>Email me a weekly summary</CheckboxLabel>
</Checkbox>`}
      />
      <Code
        title="From parts — swap the icon, move the label, add a description"
        code={`<CheckboxRoot defaultChecked class="items-start">
  <CheckboxControl class="mt-0.5">
    <CheckboxIndicator>
      <StarIcon />
    </CheckboxIndicator>
  </CheckboxControl>
  <div class="flex flex-col">
    <CheckboxLabel>Featured</CheckboxLabel>
    <span class="text-sm text-muted-foreground">Pinned to the top of the list.</span>
  </div>
  <CheckboxHiddenInput />
</CheckboxRoot>`}
      />
      <P>
        Parts are the Ark parts with styling applied, named <C>ComponentPart</C>. When the
        component has a wrapper that renders its parts for you — <C>Checkbox</C>,{" "}
        <C>Switch</C>, <C>SegmentGroup</C>, <C>TreeViewNodes</C> — the bare root is
        exported too (<C>CheckboxRoot</C>, <C>SwitchRoot</C>).
      </P>

      <H2 id="outside">Controlling state from outside</H2>
      <P>
        Every Ark-based component exports its hook and a <C>RootProvider</C>. Create the
        machine with the hook, pass it to the provider, and call its API from anywhere — a
        keyboard shortcut, a route change, a websocket message.
      </P>
      <Code
        code={`import { Button } from "@/components/ui/button/button";
import {
  DialogContent,
  DialogRootProvider,
  DialogTitle,
  useDialog,
} from "@/components/ui/dialog/dialog";

export function SessionExpired() {
  const dialog = useDialog();
  onSessionExpired(() => dialog().setOpen(true));

  return (
    <DialogRootProvider value={dialog}>
      <DialogContent>
        <DialogTitle>Your session expired</DialogTitle>
        <Button onClick={() => dialog().setOpen(false)}>Sign in again</Button>
      </DialogContent>
    </DialogRootProvider>
  );
}`}
      />
      <P>
        Simple cases don't need this: <C>open</C> + <C>onOpenChange</C>, <C>value</C> +{" "}
        <C>onValueChange</C> and friends work on the regular root.
      </P>

      <H2 id="context">Reading state inside</H2>
      <P>
        Inside a component, read its state with the context hook (
        <C>useSelectContext()</C>) or the render-prop <C>Context</C> part:
      </P>
      <Code
        code={`<Select collection={plans}>
  …
  <SelectContext>
    {(select) => <p>{select().value.length} selected</p>}
  </SelectContext>
</Select>`}
      />

      <H2 id="as-child">Rendering as another element</H2>
      <P>
        Parts accept <C>asChild</C>, a render function that receives the part's props.
        Spread them onto your own element — a router link, a Button — and it keeps the
        part's behavior and accessibility.
      </P>
      <Code
        code={`<DialogTrigger
  asChild={(props) => <Button variant="outline" {...props()}>Edit profile</Button>}
/>

<Button asChild={(props) => <Link to="/settings" {...props()}>Settings</Link>} />`}
      />

      <H2 id="styling">Styling from the outside</H2>
      <P>
        Every rendered part has a stable <C>data-slot</C>, and Ark adds state attributes
        like <C>data-state</C>, <C>data-highlighted</C> and <C>data-disabled</C>. Target
        them from a parent without touching the component:
      </P>
      <Code
        code={`<Card class="[&_[data-slot=card-title]]:text-lg">…</Card>

<Tabs class="[&_[data-slot=tabs-trigger][data-selected]]:text-brand">…</Tabs>`}
      />
      <P>
        Each component's page lists its parts in the Source panel, and Ark's{" "}
        <A href="https://ark-ui.com/docs/guides/styling">styling guide</A> documents every
        state attribute.
      </P>
    </DocPage>
  );
}
