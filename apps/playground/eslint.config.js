// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([
    // Build outputs
    "dist",
    "dist-ssr",
    "storybook-static",
    "*.tsbuildinfo",

    // Dependencies
    "node_modules",

    // Package manager
    ".yarn/cache",
    ".yarn/install-state.gz",
    ".yarn/unplugged",
    ".pnp.*",

    // Coverage and testing
    "coverage",
    ".nyc_output",
    "cypress/screenshots",
    "cypress/videos",

    // Cache directories
    ".cache",
    ".parcel-cache",
    ".vite",

    // Environment files
    "*.local",
    ".env",
    ".env.*",
  ]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
  ...storybook.configs["flat/recommended"],
]);
