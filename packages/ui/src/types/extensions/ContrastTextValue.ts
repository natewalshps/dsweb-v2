/**
 * Contrast text type definition.
 * This file is separate to avoid circular dependencies between
 * PaletteTokensExtensions and generated PaletteTokens.
 */

/**
 * Contrast text can be either:
 * - A simple string (hex color)
 * - An object mapping contrast ratio thresholds to colors
 *
 * When using an object, keys represent minimum contrast ratios:
 * - "0": Used when contrast ratio is < 1
 * - "1": Used when contrast ratio is >= 1 and < 2
 * - "2": Used when contrast ratio is >= 2 and < 3
 * - "3": Used when contrast ratio is >= 3 and < 4
 * - "4": Used when contrast ratio is >= 4
 *
 * @example
 * // Simple string format
 * contrastText: "#FFFFFF"
 *
 * @example
 * // Object format with thresholds
 * contrastText: {
 *   "0": "#4B4D4F",  // Low contrast
 *   "1": "#323334",  // Below WCAG AA
 *   "3": "#FFFFFF",  // WCAG AA compliant
 *   "4": "#FFFFFF"   // WCAG AAA compliant
 * }
 */
export type ContrastTextValue =
  | string
  | {
      "0"?: string;
      "1"?: string;
      "2"?: string;
      "3"?: string;
      "4"?: string;
    };
