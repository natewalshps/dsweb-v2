import {
  ShapeOptions as MaterialShapeOptions,
  Shape as MaterialShape,
  TypeBackground as MaterialTypeBackground,
  Theme as MaterialTheme,
  DeprecatedThemeOptions as MaterialDeprecatedThemeOptions,
  TypeText as MaterialTypeText,
  ThemeOptions as MaterialThemeOptions,
} from "@mui/material/styles";

declare module "@mui/material/styles" {
  export interface Palette {
    affirmative: Palette["primary"];
    accent: Palette["primary"];
  }
  export interface PaletteOptions {
    affirmative?: PaletteOptions["primary"];
    accent?: PaletteOptions["primary"];

    /**
     * @deprecated This property is deprecated and will be removed in future versions.
     * Please use the standard palette colors instead.
     */
    tint?: {
      error?: string;
      info?: string;
      alert?: string;
      success?: string;
      info2?: string;
      info3?: string;
    };
  }

  export interface ShapeSizeOptions {
    xsmall: number | string;
    small: number | string;
    medium: number | string;
    large: number | string;
    xlarge: number | string;
  }

  export interface ShapeOptions extends MaterialShapeOptions {
    corner: {
      desktop: ShapeSizeOptions;
      mobile: ShapeSizeOptions;
    };
  }

  export interface Shape extends MaterialShape {
    corner: {
      desktop: ShapeSizeOptions;
      mobile: ShapeSizeOptions;
    };
  }

  export interface TypeBackground extends MaterialTypeBackground {
    secondary: string;
    gray: string;
    accent: string;
    accent2: string;
  }

  export interface TypeText extends MaterialTypeText {
    primary: string;
    secondary: string;
    disabled: string;
    tint?: string;
    onAccent?: string;
  }

  export interface Theme extends MaterialTheme {
    themeName?: string;
  }

  export interface DeprecatedThemeOptions extends MaterialDeprecatedThemeOptions {
    themeName?: string;
  }

  export interface ThemeOptions extends MaterialThemeOptions {
    themeName?: string;
  }
}

declare module "@mui/material/Button" {
  export interface ButtonPropsColorOverrides {
    affirmative: true;
    accent: true;
  }
}
