import { createFileRoute, Link } from "@tanstack/solid-router";

import { A, C, Code, DocPage, H2, P } from "@/docs/prose";
import { installCommand } from "@/docs/registry";
import { GITHUB_URL } from "@/docs/site";

export const Route = createFileRoute("/docs/installation")({
  component: Installation,
});

const viteConfig = `import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({
  plugins: [tailwindcss(), solid()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});`;

const tsconfig = `{
  "compilerOptions": {
    "jsx": "preserve",
    "jsxImportSource": "solid-js",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}`;

const componentsJson = `{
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
    "ui": "@/components/ui",
    "utils": "@/lib/utils",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "iconLibrary": "lucide"
}`;

const usage = `import { Button } from "@/components/ui/button/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog/dialog";

export function DeleteProject() {
  return (
    <Dialog>
      <DialogTrigger asChild={(p) => <Button variant="outline" {...p()}>Delete</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this project?</DialogTitle>
          <DialogDescription>Its monitors and history are removed for good.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="destructive">Delete project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`;

function Installation() {
  return (
    <DocPage
      path="/docs/installation"
      title="Installation"
      lead="Set up a Solid + Tailwind v4 app so the shadcn CLI can add components to it. You do this once."
    >
      <H2 id="create">1. Start from a Solid app with Tailwind v4</H2>
      <P>
        Any Vite + SolidJS project works. If you're starting fresh, create one and add
        Tailwind:
      </P>
      <Code
        lang="bash"
        code={`npm create vite@latest my-app -- --template solid-ts
cd my-app
npm install tailwindcss @tailwindcss/vite`}
      />
      <P>
        Then make <C>src/index.css</C> import Tailwind, and import that file from{" "}
        <C>src/index.tsx</C>:
      </P>
      <Code title="src/index.css" lang="css" code={`@import "tailwindcss";`} />

      <H2 id="alias">2. Add the @/ alias</H2>
      <P>
        Components import each other through <C>@/components/ui/…</C> and{" "}
        <C>@/lib/utils</C>. Point <C>@</C> at <C>src</C> in both Vite and TypeScript:
      </P>
      <Code title="vite.config.ts" lang="typescript" code={viteConfig} />
      <Code title="tsconfig.json (merge into yours)" lang="json" code={tsconfig} />

      <H2 id="components-json">3. Add components.json</H2>
      <P>
        This tells the CLI where your stylesheet is and where to put files. If you change
        the aliases here, the CLI rewrites imports to match.
      </P>
      <Code title="components.json" lang="json" code={componentsJson} />

      <H2 id="add">4. Add a component</H2>
      <Code lang="bash" code={installCommand("dialog")} />
      <P>
        The first component you add also brings in <C>lib/utils.ts</C> (the <C>cn()</C>{" "}
        class helper) and the theme: design tokens, base styles and a few <C>data-*</C>{" "}
        variants, merged into <C>src/index.css</C>. Dependencies come along too — Dialog
        installs Button, which installs Spinner.
      </P>
      <P>
        Every component's command is on its page under{" "}
        <Link to="/components" class="font-medium underline underline-offset-4">
          Components
        </Link>
        .
      </P>

      <H2 id="use">5. Use it</H2>
      <Code title="src/delete-project.tsx" code={usage} />

      <H2 id="fonts">Fonts</H2>
      <P>
        The theme sets <C>--font-sans</C> to IBM Plex Sans and <C>--font-mono</C> to
        JetBrains Mono. Load them (for example from{" "}
        <A href="https://fonts.google.com/specimen/IBM+Plex+Sans">Google Fonts</A>
        ), or change both variables to fonts you already use — see{" "}
        <Link to="/docs/theming" class="font-medium underline underline-offset-4">
          Theming
        </Link>
        .
      </P>

      <H2 id="manual">Without the CLI</H2>
      <P>
        Every component page has a Source panel with each file. Copy them into{" "}
        <C>src/components/ui/&lt;name&gt;/</C>, add <C>src/lib/utils.ts</C>, and install
        the packages the file imports — usually <C>@ark-ui/solid</C>, <C>lucide-solid</C>,{" "}
        <C>class-variance-authority</C>, <C>clsx</C>, <C>tailwind-merge</C> and{" "}
        <C>tw-animate-css</C>. Copy the tokens and base styles from{" "}
        <A href={`${GITHUB_URL}/blob/main/packages/tokens/src/tokens.css`}>
          packages/tokens/src/tokens.css
        </A>{" "}
        and{" "}
        <A href={`${GITHUB_URL}/blob/main/packages/ui/src/styles/variants.css`}>
          packages/ui/src/styles/variants.css
        </A>
        .
      </P>
    </DocPage>
  );
}
