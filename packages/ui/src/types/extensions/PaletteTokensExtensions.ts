/**
 * Type extensions for generated PaletteTokens.
 * These extensions add additional properties to the generated types
 * without modifying the auto-generated files.
 */

import { PaletteTokens as GeneratedPaletteTokens } from "../generated/PaletteTokens";
import { ContrastTextValue } from "./ContrastTextValue";

export type { ContrastTextValue };

/**
 * Extended color interface with contrastText support
 */
interface ColorWithContrast {
  dark: string;
  light: string;
  main: string;
  contrastText: ContrastTextValue;
}

/**
 * Extended PaletteTokens interface that includes contrastText
 * for primary, secondary, error, warning, info, and success colors.
 */
export interface ExtendedPaletteTokens extends Omit<
  GeneratedPaletteTokens,
  "primary" | "secondary" | "error" | "warning" | "info" | "success"
> {
  primary: ColorWithContrast;
  secondary: ColorWithContrast;
  error: ColorWithContrast;
  warning: ColorWithContrast;
  info: ColorWithContrast;
  success: ColorWithContrast;
}
