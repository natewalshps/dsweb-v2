import type { StorybookConfig } from "@storybook/react-vite";
import type { UserConfig } from "vite";

import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that use Yarn PnP or are set up within a monorepo.
 */
function getAbsolutePath(value: string) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    // Read stories from packages/ui (colocated with components)
    "../../../packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  staticDirs: ["../../../static"],
  addons: [
    getAbsolutePath("@chromatic-com/storybook"),
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-onboarding"),
  ],
  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
    options: {},
  },

  // Core optimizations - safe and minimal
  core: {
    disableTelemetry: true,
  },

  // Safe Vite build optimizations
  viteFinal: async (config: UserConfig) => {
    return mergeConfig(config, {
      resolve: {
        alias: {
          // Resolve imports from packages/ui source directly (no build needed)
          "@optum-mcp/bc-component-lib": fileURLToPath(
            new URL("../../../packages/ui/src/index.tsx", import.meta.url)
          ),
          "@components": fileURLToPath(
            new URL("../../../packages/ui/src/components", import.meta.url)
          ),
          "@extra": fileURLToPath(new URL("../../../packages/ui/src/extra", import.meta.url)),
          "@utils": fileURLToPath(new URL("../../../packages/ui/src/utils", import.meta.url)),
          "@hooks": fileURLToPath(new URL("../../../packages/ui/src/hooks", import.meta.url)),
          "@themes": fileURLToPath(new URL("../../../packages/ui/src/themes", import.meta.url)),
          "@context": fileURLToPath(new URL("../../../packages/ui/src/context", import.meta.url)),
          "@types": fileURLToPath(new URL("../../../packages/ui/src/types", import.meta.url)),
        },
      },
      build: {
        target: "es2022",
        minify: "esbuild",
        sourcemap: false,
        reportCompressedSize: true,
        chunkSizeWarningLimit: 1000,
      },
      esbuild: {
        // Keep function and class names for proper code display in Storybook
        keepNames: true,
      },
      optimizeDeps: {
        include: ["react", "react-dom", "@mui/material"],
        // Exclude the workspace package to force source resolution
        exclude: ["@optum-mcp/bc-component-lib"],
      },
    });
  },

  // TypeScript configuration for better docs generation
  typescript: {
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      // Include component display names
      compilerOptions: {
        allowSyntheticDefaultImports: true,
        esModuleInterop: true,
      },
    },
  },
};

export default config;
