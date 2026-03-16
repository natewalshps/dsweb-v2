import { ThemeOptions } from "@mui/material";

import { Tokens } from "@/types/generated/Tokens";
import { PaletteTokens } from "@/types/generated/PaletteTokens";
import { resolveContrastText } from "@utils/contrastText";

interface PaletteText {
  palette: {
    text: {
      onAccent: string;
    };
    icon: {
      primary: string;
      secondary: string;
    };
  };
}

type CustomThemeOptions = ThemeOptions & PaletteText;

export const palette = (
  paletteTokens: PaletteTokens,
  iconTokens: Tokens["icon"]
): CustomThemeOptions["palette"] => ({
  primary: {
    main: paletteTokens.primary.main,
    light: paletteTokens.primary.light,
    dark: paletteTokens.primary.dark,
    ...(paletteTokens.primary?.contrastText
      ? {
          contrastText: resolveContrastText(
            paletteTokens.primary.contrastText,
            paletteTokens.primary.main,
            paletteTokens.background.default
          ),
        }
      : {}),
  },
  secondary: {
    main: paletteTokens.secondary.main,
    light: paletteTokens.secondary.light,
    dark: paletteTokens.secondary.dark,
    ...(paletteTokens.secondary?.contrastText
      ? {
          contrastText: resolveContrastText(
            paletteTokens.secondary.contrastText,
            paletteTokens.secondary.main,
            paletteTokens.background.default
          ),
        }
      : {}),
  },
  error: {
    main: paletteTokens.error.main,
    light: paletteTokens.error.light,
    dark: paletteTokens.error.dark,
    ...(paletteTokens.error?.contrastText
      ? {
          contrastText: resolveContrastText(
            paletteTokens.error.contrastText,
            paletteTokens.error.main,
            paletteTokens.background.default
          ),
        }
      : {}),
  },
  warning: {
    main: paletteTokens.warning.main,
    light: paletteTokens.warning.light,
    dark: paletteTokens.warning.dark,
    ...(paletteTokens.warning?.contrastText
      ? {
          contrastText: resolveContrastText(
            paletteTokens.warning.contrastText,
            paletteTokens.warning.main,
            paletteTokens.background.default
          ),
        }
      : {}),
  },
  info: {
    main: paletteTokens.tint.info,
    light: paletteTokens.neutral[2],
    dark: paletteTokens.neutral[5],
    ...(paletteTokens.info?.contrastText
      ? {
          contrastText: resolveContrastText(
            paletteTokens.info.contrastText,
            paletteTokens.tint.info,
            paletteTokens.background.default
          ),
        }
      : {}),
  },
  success: {
    main: paletteTokens.success.main,
    light: paletteTokens.success.light,
    dark: paletteTokens.success.dark,
    ...(paletteTokens.success?.contrastText
      ? {
          contrastText: resolveContrastText(
            paletteTokens.success.contrastText,
            paletteTokens.success.main,
            paletteTokens.background.default
          ),
        }
      : {}),
  },
  grey: {
    50: paletteTokens.neutral[2],
    100: paletteTokens.neutral[5],
    200: paletteTokens.neutral[10],
    300: paletteTokens.neutral[20],
    400: paletteTokens.neutral[30],
    500: paletteTokens.neutral[42],
    600: paletteTokens.neutral[56],
    700: paletteTokens.neutral[70],
    800: paletteTokens.neutral[80],
    900: paletteTokens.neutral[90],
  },
  text: {
    primary: paletteTokens.neutral[70],
    secondary: paletteTokens.neutral[80],
    disabled: paletteTokens.neutral[30],
    tint: paletteTokens.neutral[70],
    onAccent: paletteTokens.text.onAccent,
  },
  background: {
    paper: paletteTokens.background.paper,
    default: paletteTokens.background.default,
    secondary: paletteTokens.background.secondary,
    gray: paletteTokens.background.gray,
    accent: paletteTokens.background.accent,
  },
  tint: {
    error: paletteTokens.tint.error,
    info: paletteTokens.tint.info,
    alert: paletteTokens.tint.alert,
    success: paletteTokens.tint.success,
    info2: paletteTokens.tint.info2,
    info3: paletteTokens.info.dark,
  },
  icon: {
    primary: iconTokens.color.primary,
    secondary: iconTokens.color.secondary,
  },
});
