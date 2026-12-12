// dist/shadcn/theme.css: shadcn / Smooth UI variable aliases + Tailwind v4 @theme.
//
// Every shadcn variable points at an --orx-* semantic variable, so dark mode
// and rebrands flow through without regenerating component code. Note shadcn's
// naming: --accent is the subtle hover surface for menus, NOT the brand accent,
// and --secondary is a quiet button. Optum Orange is exposed as --brand.
import { readFile } from "node:fs/promises";
import { DIST, GENERATED_HEADER, PREFIX, get, readJson, writeOut } from "./config.mjs";

/** shadcn variable -> semantic token path. */
const aliases = {
  background: "color.bg.default",
  foreground: "color.text.default",
  card: "color.surface.raised",
  "card-foreground": "color.text.default",
  popover: "color.surface.raised",
  "popover-foreground": "color.text.default",
  primary: "color.action.primary.bg",
  "primary-foreground": "color.action.primary.fg",
  secondary: "color.action.secondary.bg",
  "secondary-foreground": "color.action.secondary.fg",
  muted: "color.bg.subtle",
  "muted-foreground": "color.text.muted",
  accent: "color.bg.hover",
  "accent-foreground": "color.text.default",
  destructive: "color.feedback.error.solid",
  "destructive-foreground": "color.feedback.error.on-solid",
  border: "color.border.default",
  input: "color.border.input",
  ring: "color.focus.ring",
  "chart-1": "color.dataviz.1",
  "chart-2": "color.dataviz.2",
  "chart-3": "color.dataviz.3",
  "chart-4": "color.dataviz.4",
  "chart-5": "color.dataviz.5",
  "chart-6": "color.dataviz.6",
  sidebar: "color.bg.subtle",
  "sidebar-foreground": "color.text.default",
  "sidebar-primary": "color.action.primary.bg",
  "sidebar-primary-foreground": "color.action.primary.fg",
  "sidebar-accent": "color.bg.hover",
  "sidebar-accent-foreground": "color.text.default",
  "sidebar-border": "color.border.subtle",
  "sidebar-ring": "color.focus.ring",
  // Additions beyond shadcn's defaults
  brand: "color.accent.brand",
  selected: "color.action.selected.bg",
  "selected-foreground": "color.text.default",
  warning: "color.feedback.warning.solid",
  "warning-foreground": "color.feedback.warning.on-solid",
  success: "color.feedback.success.solid",
  "success-foreground": "color.feedback.success.on-solid",
  info: "color.feedback.info.solid",
  "info-foreground": "color.feedback.info.on-solid",
  radius: "shape.control",
};

/** Tailwind v4 theme keys that are not colors. */
const themeExtras = {
  "--font-sans": "font.family.sans",
  "--shadow-sm": "elevation.1",
  "--shadow-md": "elevation.2",
  "--shadow-lg": "elevation.3",
  "--shadow-xl": "elevation.4",
  "--shadow-2xl": "elevation.5",
  "--ease-standard": "motion.ease.standard",
  "--ease-enter": "motion.ease.enter",
  "--ease-exit": "motion.ease.exit",
};

/** Breakpoints must be literal values: CSS does not allow var() inside media queries. */
const breakpoints = {
  "--breakpoint-narrow-tablet": "breakpoint.narrow-tablet",
  "--breakpoint-tablet": "breakpoint.tablet",
  "--breakpoint-desktop": "breakpoint.desktop",
  "--breakpoint-desktop-hd": "breakpoint.desktop-hd",
};

export async function writeShadcn() {
  const css = await readFile(`${DIST}/css/tokens.css`, "utf8");
  const tokens = await readJson(`${DIST}/json/tokens.json`);
  const v = (path) => {
    const name = `--${PREFIX}-${path.replaceAll(".", "-")}`;
    if (!css.includes(`${name}:`)) throw new Error(`shadcn alias points at a missing variable: ${name}`);
    return `var(${name})`;
  };

  const rootLines = Object.entries(aliases).map(([name, path]) => `  --${name}: ${v(path)};`);
  const colorNames = Object.keys(aliases).filter((name) => name !== "radius");
  const themeLines = [
    ...colorNames.map((name) => `  --color-${name}: var(--${name});`),
    "  --radius-sm: calc(var(--radius) - 4px);",
    "  --radius-md: calc(var(--radius) - 2px);",
    "  --radius-lg: var(--radius);",
    "  --radius-xl: calc(var(--radius) + 4px);",
    ...Object.entries(themeExtras).map(([name, path]) => `  ${name}: ${v(path)};`),
    ...Object.entries(breakpoints).map(([name, path]) => `  ${name}: ${get(tokens, path)};`),
  ];

  const out = `/* ${GENERATED_HEADER}
 *
 * Use in a Tailwind v4 + shadcn / Smooth UI app's global stylesheet:
 *   @import "tailwindcss";
 *   @import "@optum-mcp/tokens/css";
 *   @import "@optum-mcp/tokens/css/dark";
 *   @import "@optum-mcp/tokens/shadcn.css";
 */

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *, .dark, .dark *));

:root {
${rootLines.join("\n")}
}

@theme inline {
${themeLines.join("\n")}
}
`;
  await writeOut(`${DIST}/shadcn/theme.css`, out);
}
