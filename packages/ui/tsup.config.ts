import { defineConfig } from "tsup";

// Explicitly externalize all dependencies to avoid bundling them
const external = [
  // Peer dependencies
  "react",
  "react-dom",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "react-dom/client",

  // MUI dependencies
  "@mui/material",
  "@mui/system",
  "@mui/icons-material",
  "@mui/x-data-grid",
  "@mui/x-date-pickers",
  "@mui/x-tree-view",

  // Emotion styling
  "@emotion/react",
  "@emotion/styled",

  // Fonts
  "@fontsource-variable/open-sans",
  "@fontsource-variable/roboto",

  // Date utilities
  "dayjs",
  /dayjs\/.*/,

  // Externalize deep imports to prevent bundling submodules
  /@mui\/.*/,
  /@emotion\/.*/,
  /@fontsource-variable\/.*/,
];

export default defineConfig({
  entry: [
    "src/index.tsx",
    "src/extra/mui/index.ts",
    "src/components/index.ts",
    "src/hooks/index.ts",
    "src/utils/index.ts",
    "src/themes/index.ts",
    "src/fonts/index.ts",
    "src/icons/index.tsx",
  ],
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  // External dependencies - prevents bundling them into output
  external,
  // Enable tree-shaking for smaller bundles
  treeshake: {
    preset: "recommended",
    moduleSideEffects: false,
  },
  // Enable minification for production builds
  minify: process.env.NODE_ENV === "production",
  // Enable code splitting to create separate chunks
  splitting: true,
  // Preserve import structure for better tree-shaking by consumers
  bundle: true,
  // Target modern browsers to reduce polyfills
  target: "es2022",
  // Additional esbuild optimizations
  esbuildOptions(options) {
    options.alias = {
      "@": "./src",
      "@components": "./src/components",
      "@utils": "./src/utils",
      "@libs": "./src/libs",
      "@themes": "./src/themes",
      "@context": "./src/context",
      "@hooks": "./src/hooks",
      "@types": "./src/types",
      "@config": "./src/config",
      "@extra": "./src/extra",
      "@icons": "./src/icons",
    };
    // Mark side-effect-free packages (exclude console.warn to preserve warnings)
    options.pure = ["console.log"];
    // Optimize for size
    options.legalComments = "none";
    options.treeShaking = true;
    // Allow loading font files
    options.loader = {
      ...options.loader,
      ".ttf": "file",
      ".otf": "file",
      ".woff": "file",
      ".woff2": "file",
    };
    // Ensure font assets are output to a predictable location
    options.assetNames = "fonts/[name]";
  },
});
