import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { resolve } from "path";
import { platform } from "os";

const isCI = !!process.env.CI;
const isLinux = platform() === "linux";

// Use Chrome channel on macOS/Windows for local dev; bundled Chromium on Linux/CI
const playwrightProvider =
  isCI || isLinux ? playwright() : playwright({ launchOptions: { channel: "chrome" } });

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    testTimeout: 30000,
    hookTimeout: 30000,
    retry: 1,
    browser: {
      enabled: true,
      headless: true,
      provider: playwrightProvider,
      instances: [
        {
          browser: "chromium",
          name: "mobile",
          viewport: { width: 414, height: 896 },
        },
        {
          browser: "chromium",
          name: "tablet",
          viewport: { width: 768, height: 1024 },
        },
        {
          browser: "chromium",
          name: "desktop",
          viewport: { width: 1280, height: 800 },
        },
      ],
    },
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      // Review this values after we have more tests in place, to ensure they are appropriate and not too strict for the current state of the codebase
      thresholds: {
        perFile: true,
        statements: 80,
        branches: 75,
        functions: 75,
        lines: 85,
      },
      exclude: [
        "node_modules/",
        "dist/",
        "**/*.d.ts",
        "**/*.config.*",
        "**/mockData",
        "**/*.stories.tsx",
        "**/*.example.tsx",
        "**/index.ts",
        "**/extra/mui/**",
        "**/themes/**",
      ],
    },
  },
  resolve: {
    alias: {
      "@components": resolve(__dirname, "./src/components"),
      "@utils": resolve(__dirname, "./src/utils"),
      "@hooks": resolve(__dirname, "./src/hooks"),
      "@themes": resolve(__dirname, "./src/themes"),
      "@context": resolve(__dirname, "./src/context"),
      "@types": resolve(__dirname, "./src/types"),
      "@extra": resolve(__dirname, "./src/extra"),
    },
  },
});
