import { defineConfig } from "vitest/config";

export default defineConfig({
  // Reads the "@/*" alias from tsconfig.json.
  resolve: { tsconfigPaths: true },
  test: { environment: "jsdom" },
});
