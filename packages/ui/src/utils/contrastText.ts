import { getContrastRatio } from "@mui/material";
import { ContrastTextValue } from "@/types/extensions/PaletteTokensExtensions";

/**
 * Resolves the contrast text color based on the contrast ratio between
 * the main color and background.
 *
 * @param contrastTextValue - Either a string color or an object with contrast ratio thresholds
 * @param mainColor - The main color to check contrast against
 * @param backgroundColor - The background color
 * @returns The resolved contrast text color
 *
 * @example
 * // Simple string value
 * resolveContrastText("#FFFFFF", "#002677", "#FFFFFF") // returns "#FFFFFF"
 *
 * @example
 * // Object with thresholds
 * resolveContrastText(
 *   { "0": "#000000", "1": "#4B4D4F", "3": "#FFFFFF" },
 *   "#002677",
 *   "#FFFFFF"
 * ) // calculates contrast and returns appropriate color
 */
export function resolveContrastText(
  contrastTextValue: ContrastTextValue,
  mainColor: string,
  backgroundColor: string
): string {
  // If it's a simple string, return it directly
  if (typeof contrastTextValue === "string") {
    return contrastTextValue;
  }

  // Calculate contrast ratio
  const contrastRatio = getContrastRatio(mainColor, backgroundColor);

  // Find the appropriate color based on contrast ratio thresholds
  // Check from highest to lowest threshold
  const thresholds = ["4", "3", "2", "1", "0"] as const;

  for (const threshold of thresholds) {
    const thresholdValue = parseFloat(threshold);
    if (contrastRatio >= thresholdValue && contrastTextValue[threshold]) {
      return contrastTextValue[threshold];
    }
  }

  // Fallback: return the lowest threshold value or white as last resort
  return contrastTextValue["0"] || contrastTextValue["1"] || "#FFFFFF";
}
