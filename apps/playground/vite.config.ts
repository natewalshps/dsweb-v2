import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  build: {
    // Target modern browsers
    target: "es2022",

    // Rollup optimizations
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom"],
          "mui-vendor": ["@mui/material"],
        },
      },
    },

    // Source maps (disable for production)
    sourcemap: false,

    // Minification
    minify: "esbuild",

    // Chunk size warning limit
    chunkSizeWarningLimit: 1000,
  },

  optimizeDeps: {
    include: ["react", "react-dom", "@mui/material"],
    exclude: ["@optum-mcp/bc-component-lib"],
  },
});
