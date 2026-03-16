import { defineConfig, mergeConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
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
    plugins: [
      storybookTest({
        configDir: ".storybook",
      }),
    ],
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "@mui/material",
        "@mui/material/Typography",
        "@mui/material/Stack",
        "@mui/material/IconButton",
        "@mui/material/utils",
        "@mui/icons-material/CalendarMonthOutlined",
        "@mui/icons-material/ChevronRight",
        "@mui/icons-material/KeyboardDoubleArrowLeft",
        "@mui/icons-material/KeyboardDoubleArrowRight",
        "@mui/icons-material/Event",
        "@mui/icons-material/CancelRounded",
        "@mui/x-date-pickers/AdapterDayjs",
        "@mui/x-date-pickers/LocalizationProvider",
        "@mui/x-date-pickers/DatePicker",
        "@mui/x-data-grid",
        "dayjs",
        "dayjs/plugin/isBetween",
        "clsx",
        "@mui/icons-material",
      ],
    },
    test: {
      globals: true,
      watch: false,
      setupFiles: [".storybook/vitest.setup.ts"],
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
        fileParallelism: false,
      },
    },
  })
);
