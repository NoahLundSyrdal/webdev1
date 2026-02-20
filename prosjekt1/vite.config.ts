import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// @ts-expect-error: configDefaults is needed for tests, but not used in the build.
import { configDefaults } from "vitest/config";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [react()],
  base: "/project1",
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/tests/setup.ts",
  },
});
