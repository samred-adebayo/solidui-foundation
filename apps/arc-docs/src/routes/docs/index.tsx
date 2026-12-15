import { createFileRoute, Link } from "@tanstack/solid-router";

import { A, C, DocPage, H2, List, P } from "@/docs/prose";
import { catalog } from "@/docs/registry";

export const Route = createFileRoute("/docs/")({
  component: Introduction,
});

function Introduction() {
  return (
    <DocPage
      path="/docs"
      title="Introduction"
      lead="Solid Arc is a set of SolidJS components you add to your project as source code, not as a package you depend on."
    >
      <P>
        Each component pairs an <A href="https://ark-ui.com">Ark UI</A> primitive — which
        handles keyboard interaction, focus management and ARIA — with Tailwind v4
        classes. You install a component with the{" "}
        <A href="https://ui.shadcn.com/docs/cli">shadcn CLI</A>, and the file is copied
        into your app. From then on it's your code: there's no upstream to stay in sync
        with and nothing to override.
      </P>

      <H2 id="why">Why copy instead of install</H2>
      <P>
        Component packages decide your markup and styling for you, and changing either
        means fighting the package. Copying the source flips that: you start from a
        working, accessible component and edit it directly. The trade-off is that updates
        are something you pull in on purpose, by re-adding a component, rather than
        through a version bump.
      </P>

      <H2 id="what-you-get">What you get</H2>
      <List>
        <li>
          <Link to="/components" class="font-medium underline underline-offset-4">
            {catalog.length} components
          </Link>{" "}
          — forms, overlays, navigation, layout, feedback and chat — each with a live
          preview and its full source.
        </li>
        <li>
          Two layers per component: a ready-to-use assembled version, and every Ark part
          exported and styled on its own. See{" "}
          <Link to="/docs/composition" class="font-medium underline underline-offset-4">
            Composition
          </Link>
          .
        </li>
        <li>
          A small token set — background, foreground, brand, status colors — that every
          component reads, so one stylesheet restyles everything. See{" "}
          <Link to="/docs/theming" class="font-medium underline underline-offset-4">
            Theming
          </Link>
          .
        </li>
        <li>
          Stable <C>data-slot</C> attributes on every part, for styling from the outside
          and for tests.
        </li>
      </List>

      <H2 id="requirements">What it expects</H2>
      <P>
        SolidJS 1.9, Tailwind CSS v4 and TypeScript, with an <C>@/</C> import alias. It's
        tested with Vite. Icons come from <C>lucide-solid</C>.
      </P>

      <H2 id="credits">Credits</H2>
      <P>
        The approach — and plenty of class strings — come from{" "}
        <A href="https://ui.shadcn.com">shadcn/ui</A>. The behavior is all{" "}
        <A href="https://ark-ui.com">Ark UI</A> and <A href="https://zagjs.com">Zag</A>.
      </P>
    </DocPage>
  );
}
