// Builds every token output. Run with `yarn workspace @optum-mcp/tokens build`.
//
//   dist/css/tokens.css          --orx-* variables, primitives + light semantic (:root)
//   dist/css/tokens.dark.css     dark semantic overrides ([data-theme="dark"], .dark)
//   dist/json/tokens.json        resolved nested values, light
//   dist/json/tokens.dark.json   resolved nested values, dark semantic color only
//   dist/js/index.js + .d.ts     { light, dark } token objects for JS/TS
//   dist/js/motion.js + .d.ts    Motion (motion/react) presets
//   dist/shadcn/theme.css        shadcn / Smooth UI aliases + Tailwind v4 @theme
//   dist/mui/foundations.json    optum-v2-shaped foundation sections (palette, typography, ...)
//   dist/mui/optum-2026.json     drop-in replacement for optum-v2.json (see compose-mui.mjs)
//   dist/reports/*.md            migration and contrast reports
import { mkdir, rm } from "node:fs/promises";
import StyleDictionary from "style-dictionary";

import { PREFIX, DARK_SELECTOR, DIST, SRC } from "./lib/config.mjs";
import { writeJs } from "./lib/js.mjs";
import { writeMotion } from "./lib/motion.mjs";
import { writeShadcn } from "./lib/shadcn.mjs";
import { writeMuiFoundations } from "./lib/mui-shape.mjs";
import { composeMui } from "./compose-mui.mjs";

const cssTransforms = [
  "name/kebab",
  "color/css",
  "fontFamily/css",
  "cubicBezier/css",
  "shadow/css/shorthand",
  "typography/css/shorthand",
];
const notSpring = (token) => token.$type !== "spring";

const primitives = [`${SRC}/primitive/**/*.json`];
const sharedSemantic = [`${SRC}/semantic/typography.json`, `${SRC}/semantic/layout.json`];

await rm(DIST, { recursive: true, force: true });
await mkdir(`${DIST}/reports`, { recursive: true });

// Pass 1: primitives + light semantic. Everything except dark overrides.
const light = new StyleDictionary({
  source: [...primitives, `${SRC}/semantic/color.light.json`, ...sharedSemantic],
  usesDtcg: true,
  log: { verbosity: "default" },
  platforms: {
    css: {
      prefix: PREFIX,
      transforms: cssTransforms,
      buildPath: `${DIST}/css/`,
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          filter: notSpring,
          options: { selector: ":root", outputReferences: true },
        },
      ],
    },
    json: {
      transforms: ["fontFamily/css"],
      buildPath: `${DIST}/json/`,
      files: [{ destination: "tokens.json", format: "json/nested" }],
    },
  },
});

// Pass 2: dark semantic color only. Primitives are included so references
// resolve, but only tokens from color.dark.json are written out.
const dark = new StyleDictionary({
  include: primitives,
  source: [`${SRC}/semantic/color.dark.json`],
  usesDtcg: true,
  log: { verbosity: "default" },
  platforms: {
    css: {
      prefix: PREFIX,
      transforms: cssTransforms,
      buildPath: `${DIST}/css/`,
      files: [
        {
          destination: "tokens.dark.css",
          format: "css/variables",
          filter: (token) => token.isSource,
          // Primitives live in tokens.css, so var() references stay valid.
          options: { selector: DARK_SELECTOR, outputReferences: true },
        },
      ],
    },
    json: {
      transforms: ["fontFamily/css"],
      buildPath: `${DIST}/json/`,
      files: [
        { destination: "tokens.dark.json", format: "json/nested", filter: (token) => token.isSource },
      ],
    },
  },
});

await light.buildAllPlatforms();
await dark.buildAllPlatforms();

await writeJs();
await writeMotion();
await writeShadcn();
await writeMuiFoundations();
await composeMui();

console.log(`\n✔ Tokens built to ${DIST}`);
