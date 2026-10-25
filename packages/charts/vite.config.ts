import solid from "vite-plugin-solid";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  plugins: lazyPlugins(() => [solid()]),
  // Without these, solid-js resolves to its server build under Vitest and
  // reactivity silently no-ops.
  resolve: {
    conditions: ["development", "browser"],
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    setupFiles: ["./vitest.setup.ts"],
    // Transforming ECharts on every run dominates the runtime otherwise.
    fsModuleCache: true,
  },
});
