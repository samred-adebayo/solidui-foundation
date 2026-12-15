import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    // charts-docs measured 90 as the width its code was closest to; arc-docs
    // was at 80. One width for the whole workspace.
    printWidth: 90,
    htmlWhitespaceSensitivity: "ignore",
    sortImports: { order: "asc" },
    sortTailwindcss: {
      stylesheet: "./apps/arc-docs/src/styles/styles.css",
      functions: ["clsx", "cn", "cva"],
      preserveWhitespace: false,
    },
    // Hand-maintained or generated files oxfmt would otherwise rewrite:
    //   .mdx/.md  tables padded, *emphasis* rewritten to _emphasis_
    //   .css      token files are kept readable by hand
    //   .json     registry.json files are generated, and registry tests compare
    //             the committed file against the generator byte for byte
    ignorePatterns: [
      "**/*.mdx",
      "**/*.md",
      "**/*.css",
      "**/*.json",
      "**/routeTree.gen.ts",
    ],
    overrides: [
      {
        files: ["apps/charts-docs/**"],
        options: {
          sortTailwindcss: {
            stylesheet: "./apps/charts-docs/src/styles/styles.css",
            functions: ["clsx", "cn", "cva"],
            preserveWhitespace: false,
          },
        },
      },
    ],
  },
  lint: {
    env: { builtin: true },
    categories: { correctness: "warn" },
    jsPlugins: [
      { name: "vite-plus", specifier: "vite-plus/oxlint-plugin" },
      "eslint-plugin-solid",
    ],
    plugins: [
      "eslint",
      "typescript",
      "unicorn",
      "node",
      "promise",
      "import",
      "jsx-a11y",
      "oxc",
    ],
    ignorePatterns: ["**/dist/**", "**/routeTree.gen.ts", "**/public/r/**"],
    settings: {
      // Solid writes `for` on a <label>, where React writes `htmlFor`.
      "jsx-a11y": { attributes: { for: ["htmlFor", "for"] } },
    },
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",

      // identifier usage is important
      "solid/jsx-no-duplicate-props": 2,
      "solid/jsx-no-undef": [2, { typescriptEnabled: true }],
      "solid/jsx-uses-vars": 2,
      "solid/no-unknown-namespaces": 0,
      // security problems
      "solid/no-innerhtml": 2,
      "solid/jsx-no-script-url": 2,
      // reactivity
      "solid/components-return-once": 1,
      "solid/no-destructure": 2,
      "solid/prefer-for": 2,
      "solid/reactivity": 1,
      "solid/event-handlers": 1,
      // these rules are mostly style suggestions
      "solid/imports": 1,
      "solid/style-prop": 1,
      "solid/no-react-deps": 1,
      "solid/no-react-specific-props": 1,
      "solid/self-closing-comp": 1,
      "solid/no-array-handlers": 0,
      // handled by Solid compiler, opt-in style suggestion
      "solid/prefer-show": 0,
      // only necessary for resource-constrained environments
      "solid/no-proxy-apis": 0,
      // deprecated
      "solid/prefer-classlist": 0,

      // `({ content, ...file }) => file` names a key only to leave it out.
      "no-unused-vars": ["warn", { ignoreRestSiblings: true }],
      // The components build ARIA widgets (group, listbox, option, status,
      // separator, img) on divs, spans and SVGs on purpose. The native tag the
      // rule suggests would change the markup the styles are written against.
      "jsx-a11y/prefer-tag-over-role": "off",
      // A table cell is not a control. The rule's own defaults plus `td`.
      "jsx-a11y/control-has-associated-label": [
        "warn",
        {
          ignoreElements: [
            "audio",
            "canvas",
            "embed",
            "input",
            "textarea",
            "tr",
            "video",
            "td",
          ],
        },
      ],
    },
    overrides: [
      {
        // Solid assigns a ref variable through `ref={el}`, which the rule cannot
        // see: every `let el!: HTMLElement` reads as never assigned. TypeScript
        // still reports a variable that is used before it is assigned.
        files: ["**/*.tsx"],
        rules: { "no-unassigned-vars": "off" },
      },
      {
        // `<Button asChild={(p) => <a href="…" {...p()} />}>label</Button>`: the
        // anchor gets its content through the spread props, which the rule
        // cannot follow. Limited to the folders that use the Ark asChild idiom.
        files: [
          "packages/blocks/src/components/blocks/**",
          "apps/blocks/src/components/**",
          "apps/arc-docs/src/routes/components/**",
        ],
        rules: { "jsx-a11y/anchor-has-content": "off" },
      },
      {
        // chart.on(…) and zrender's .on(…) register ECharts listeners. Like a
        // DOM event handler they run later and read current values on purpose.
        files: ["packages/charts/src/**"],
        rules: { "solid/reactivity": [1, { customReactiveFunctions: ["on"] }] },
      },
      {
        // Tests read signals and memos outside a tracked scope to assert on
        // the current value.
        files: ["**/*.test.ts", "**/*.test.tsx"],
        rules: { "solid/reactivity": "off" },
      },
    ],
    options: { typeAware: true, typeCheck: true },
  },
  run: {
    cache: false,
  },
  staged: {
    "*": "vp check --fix",
  },
});
