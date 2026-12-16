import { defineConfig } from "vite-plus";

// Only the node scripts are tested here: the components are exercised by the
// three sites that render them.
export default defineConfig({
  test: {
    environment: "node",
    include: ["scripts/**/*.{test,spec}.ts"],
  },
});
