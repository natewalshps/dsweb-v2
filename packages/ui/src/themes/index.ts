import { createTheme } from "@mui/material";
import {
  defaultThemeDark,
  defaultThemeLight,
  defaultThemeDarkContrast,
  defaultThemeLightContrast,
} from "@themes/default";

import {
  optumThemeDark,
  optumThemeLightOptions,
  optumThemeDarkContrast,
  optumThemeLightContrast,
} from "@themes/optum";

import {
  uhcThemeDark,
  uhcThemeLight,
  uhcThemeDarkContrast,
  uhcThemeLightContrast,
} from "@themes/uhc";

import {
  optumThemeV2LightOptions,
  optumThemeV2LightContrast,
  optumThemeV2Dark,
  optumThemeV2DarkContrast,
} from "@themes/optumV2";

// Theme factory function
export const createThemeByModeAndVariant = (
  mode: "light" | "light-contrast" | "dark" | "dark-contrast",
  variant: "default" | "optum" | "uhc" | "optumV2"
) => {
  const themeMap = {
    default: {
      light: defaultThemeLight,
      "light-contrast": defaultThemeLightContrast,
      dark: defaultThemeDark,
      "dark-contrast": defaultThemeDarkContrast,
    },
    optum: {
      light: optumThemeLightOptions,
      "light-contrast": optumThemeLightContrast,
      dark: optumThemeDark,
      "dark-contrast": optumThemeDarkContrast,
    },
    optumV2: {
      light: optumThemeV2LightOptions,
      "light-contrast": optumThemeV2LightContrast,
      dark: optumThemeV2Dark,
      "dark-contrast": optumThemeV2DarkContrast,
    },
    uhc: {
      light: uhcThemeLight,
      "light-contrast": uhcThemeLightContrast,
      dark: uhcThemeDark,
      "dark-contrast": uhcThemeDarkContrast,
    },
  };

  return createTheme(themeMap[variant][mode]);
};

// Named exports for themes
const defaultTheme = createTheme(defaultThemeLight);

const optumThemeLight = createTheme(optumThemeLightOptions);

const optumThemeV2Light = createTheme(optumThemeV2LightOptions);

export {
  defaultTheme,
  optumThemeLight,
  optumThemeLightOptions,
  optumThemeV2Light,
  optumThemeV2LightOptions,
};

export { type ThemeOptions as BCThemeOptions } from "@mui/material";
