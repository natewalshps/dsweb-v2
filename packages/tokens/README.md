# @optum-mcp/tokens

Design tokens for the OptumRx component libraries. One [W3C DTCG](https://www.designtokens.org/) source, built by [Style Dictionary 5](https://styledictionary.com/) into:

- **MUI**: `optum-2026.json`, a drop-in replacement for `packages/ui/src/themes/tokens/optum-v2.json`. Same shape, so the existing `palette()`, `typography()`, `shape()` and `components()` builders work unchanged.
- **shadcn / Smooth UI**: CSS variables and a Tailwind v4 `@theme` layer.
- **JS / TS**: token objects and Motion (`motion/react`) presets.

> **Draft.** Brand values come from Optum's 2026 brand guide (on-screen edition). Tokens tagged `"source": "generated"` in `$extensions.optum` were derived for UI states and need brand approval. See [Open decisions](#open-decisions).

## Commands

```sh
yarn workspace @optum-mcp/tokens build            # build everything, then check contrast
yarn workspace @optum-mcp/tokens build:tokens     # build only
yarn workspace @optum-mcp/tokens check:contrast   # contrast check only (needs a build)
```

`build` exits non-zero if any declared color pair falls below its WCAG minimum, so it can gate CI.

## Source layout

```
src/
  primitive/          raw values; components never reference these
    color.json        brand-2026 palette, warm neutral ramp, alerts, tints, dataviz, night (dark)
    font.json         families, weights, sizes and line heights (sizes unchanged from v2)
    dimension.json    4px space scale, radii, border widths, breakpoints
    effect.json       elevation 1-5
    motion.json       durations, cubic-bezier easings, Motion springs
  semantic/           named for their job; both libraries read from here
    color.light.json  bg, surface, text, icon, border, action, accent, focus, feedback, dataviz
    color.dark.json   same paths, dark values (not yet in scope to ship)
    typography.json   15 text styles x desktop/mobile, ported 1:1 from optum-v2
    layout.json       named spacing, corner radii, stroke widths, focus geometry
  migration/
    v2-color-map.json maps the 49 colors hard-coded in v2 component sections to 2026 tokens
build/
  build.mjs           entry point: two Style Dictionary passes (light, dark) + post-steps
  compose-mui.mjs     v2 component sections + color map + foundations -> optum-2026.json
  contrast.mjs        WCAG check over 26 pairs x 2 modes
  lib/                config, JS, Motion, shadcn and MUI-shape writers
```

**Tiers.** Primitive values hold the brand. Semantic tokens say what a value is for (`color.action.primary.bg`). Change a semantic reference and both libraries follow. A component tier (`src/component/`) is reserved for genuine exceptions; there are none yet.

**Naming.** Paths are lowercase and hyphenated; CSS variables get the `orx` prefix (`--orx-color-action-primary-bg`). The prefix is set once in `build/lib/config.mjs`.

**Provenance.** Every primitive color carries `$extensions.optum.source`: `brand-2026`, `generated` or `v2`. Generated neutrals also record which v2 value they replace.

## Outputs (`dist/`, not committed)

| File | For | Notes |
|---|---|---|
| `css/tokens.css` | everything | `:root` primitives + light semantic, semantic values written as `var()` references |
| `css/tokens.dark.css` | dark mode | applies under `[data-theme="dark"]` or `.dark` |
| `shadcn/theme.css` | shadcn / Smooth UI | shadcn variable aliases + Tailwind v4 `@theme inline` |
| `js/index.js` | JS / TS | `{ light, dark }` resolved values, with `.d.ts` |
| `js/motion.js` | Motion | `duration` (s), `durationMs`, `ease`, `spring`, `reduced` |
| `json/tokens*.json` | tooling, zeroheight | resolved nested values |
| `mui/foundations.json` | MUI | only the v2 foundation sections (palette, typography, focus, ...) |
| `mui/optum-2026.json` | MUI | full v2-shaped token file, ready for a theme variant |
| `reports/v2-migration.md` | review | every remapped color, with use counts per component |
| `reports/contrast.md` | review | every checked pair and ratio, both modes |

The build prints one expected warning: *filtered out token references* for `tokens.dark.css`. The dark file references primitives that live in `tokens.css`, which is intended.

## Using it

### MUI (packages/ui)

Add a theme variant next to `optumV2.ts`; the builders are unchanged:

```ts
// packages/ui/src/themes/optum2026.ts
import { ThemeOptions, unstable_createBreakpoints } from "@mui/material";
import Optum2026Tokens from "@optum-mcp/tokens/mui/optum-2026.json";
import { palette, typography, components, shape, breakpointsFromTokens } from "./variables";

const breakpoints = unstable_createBreakpoints(breakpointsFromTokens(Optum2026Tokens.breakpoints));

export const optumTheme2026LightOptions: ThemeOptions = {
  themeName: "Optum2026",
  breakpoints,
  palette: palette(Optum2026Tokens.palette, Optum2026Tokens.icon),
  shape: shape(Optum2026Tokens.border),
  typography: typography(Optum2026Tokens.typography, Optum2026Tokens.font, breakpoints),
  components: components(Optum2026Tokens, breakpoints),
};
```

This was checked by running the real builders and `createTheme` on both files: all 47 component overrides build, and primary, headings, links and warning text pick up the 2026 values.

### shadcn / Smooth UI (Tailwind v4)

```css
/* app/globals.css */
@import "tailwindcss";
@import "@optum-mcp/tokens/css";
@import "@optum-mcp/tokens/css/dark";
@import "@optum-mcp/tokens/shadcn.css";
```

shadcn's names don't all mean what they seem: `--accent` is the subtle menu-hover surface, and `--secondary` is a quiet button. Optum Orange is exposed as `--brand` (`bg-brand`), never as `--accent`. Extra utilities: `bg-warning`, `bg-success`, `bg-info`, `bg-selected`, `shadow-sm` to `shadow-2xl` (elevation 1-5), `ease-standard` / `ease-enter` / `ease-exit`, and breakpoint variants `narrow-tablet:`, `tablet:`, `desktop:`, `desktop-hd:`.

### Motion

```tsx
import { motion, useReducedMotion } from "motion/react";
import { spring, reduced } from "@optum-mcp/tokens/motion";

const reduce = useReducedMotion();
<motion.div layout transition={reduce ? reduced : spring.gentle} />;
```

## Known gaps

Things token files can't reach. Each needs a small change in `packages/ui`:

1. **`themes/variables/palette.ts:121-125`** builds `text.primary` and `text.secondary` from `neutral[70]` and `neutral[80]` instead of `palette.text.*`. Body text therefore renders `#4E4D49` (warm neutral 70, 8.46:1), not brand Warm Gray `#3D3C38`. Point those lines at `paletteTokens.text.primary` / `.secondary`.
2. **Hard-coded hex values in component builders**: `sideNavigation.ts:50` (`#4B4D4F`), `accordion.ts:94` (`#0C55B8` focus outline), `alert.ts:162` (`#4B4D4F`).
3. **Focus outlines inside v2 component sections** use link blue `#0C55B8`, which the color map turns into Warm Gray along with links. They stay visible (11:1), but they should use `color.focus.ring` (Dark Orange) once each component is migrated. See `reports/v2-migration.md`.
4. **Lockfile.** Run `yarn install` at the repo root to add `style-dictionary` to `yarn.lock`; `yarn install --immutable` fails until then.

## Open decisions

| Decision | Current value | Decide |
|---|---|---|
| Primary action color | Warm Gray fill, white text. Optum Orange fails with white text (3.0:1). | Brand + accessibility |
| Link color | Underlined Warm Gray; the 2026 palette has no link blue | Brand |
| Generated neutrals and dark-mode values | Warm ramp matched to v2 lightness steps | Brand |
| Info status color | Sky Blue fill with Warm Gray text and an icon | Brand |
| Selected / hover tint | Dawn Orange (v2 used Sky Blue as `primary.light`) | Brand |
| Enterprise Sans web license | Assumed available, Arial fallback | Brand + legal |
| Token prefix | `orx` | Design system team |

## Adding or changing a token

1. Change a value: edit the primitive. Change what something uses: edit the semantic reference. Don't put hex values in semantic files.
2. Add a semantic color to **both** `color.light.json` and `color.dark.json`.
3. If it is a foreground/background pair, add it to `build/contrast.mjs`.
4. If MUI or shadcn should see it, map it in `build/lib/mui-shape.mjs` or `build/lib/shadcn.mjs`. Both throw on a missing token, so typos fail the build.
5. Run `build` and read the two reports.
