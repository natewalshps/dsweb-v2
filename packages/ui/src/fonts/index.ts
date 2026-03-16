/**
 * Enterprise Font Families
 *
 * Import this module to register Enterprise Sans and Enterprise Serif @font-face declarations.
 *
 * Usage in your application:
 * ```ts
 * // Import font CSS (registers @font-face declarations)
 * import "@optum-mcp/bc-component-lib/fonts";
 *
 * // Use the font family constants in your theme or styles
 * import { ENTERPRISE_SANS, ENTERPRISE_SERIF, ENTERPRISE_SANS_CONDENSED } from "@optum-mcp/bc-component-lib/fonts";
 * ```
 */

import "./enterprise-fonts.css";

/** Enterprise Sans font-family string for use in CSS/MUI theme typography */
export const ENTERPRISE_SANS = "'Enterprise Sans', Arial, sans-serif";

/** Enterprise Sans Condensed font-family string for use in CSS/MUI theme typography */
export const ENTERPRISE_SANS_CONDENSED = "'Enterprise Sans Condensed', Arial, sans-serif";

/** Enterprise Serif font-family string for use in CSS/MUI theme typography */
export const ENTERPRISE_SERIF = "'Enterprise Serif', Georgia, serif";

/** All available Enterprise font families */
export const ENTERPRISE_FONT_FAMILIES = {
  sans: ENTERPRISE_SANS,
  sansCondensed: ENTERPRISE_SANS_CONDENSED,
  serif: ENTERPRISE_SERIF,
} as const;

export type EnterpriseFontFamily = keyof typeof ENTERPRISE_FONT_FAMILIES;
