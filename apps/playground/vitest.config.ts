import { defineConfig, mergeConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import viteConfig from "./vite.config";
import { platform } from "os";

const isCI = !!process.env.CI;
const isLinux = platform() === "linux";

// Use Chrome channel on macOS/Windows for local dev; bundled Chromium on Linux/CI
const playwrightProvider =
  isCI || isLinux ? playwright() : playwright({ launchOptions: { channel: "chrome" } });

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      include: ["**/*.test.{ts,tsx,js,jsx}"],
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
    },
    optimizeDeps: {
      include: ["react", "react-dom", "@mui/material", "@mui/icons-material"],
    },
  })
);
