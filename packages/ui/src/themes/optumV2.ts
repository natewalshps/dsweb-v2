import { ThemeOptions, unstable_createBreakpoints } from "@mui/material";

import OptumV2Tokens from "./tokens/optum-v2.json";

import { palette, typography, components, shape, breakpointsFromTokens } from "./variables";

const breakpoints = unstable_createBreakpoints(breakpointsFromTokens(OptumV2Tokens.breakpoints));

// Optum V2 Theme Variant - uses Enterprise Sans font family
export const optumThemeV2LightOptions: ThemeOptions = {
  themeName: "OptumV2",
  breakpoints,
  palette: palette(OptumV2Tokens.palette, OptumV2Tokens.icon),
  shape: shape(OptumV2Tokens.border),
  typography: typography(OptumV2Tokens.typography, OptumV2Tokens.font, breakpoints),
  components: components(OptumV2Tokens, breakpoints),
};

export const optumThemeV2LightContrast: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: "#e65500",
      light: "#ff8833",
      dark: "#a83d00",
    },
    secondary: {
      main: "#001f5c",
      light: "#3d4e8a",
      dark: "#000033",
    },
    background: {
      default: "#fafafa",
      paper: "#f0f0f0",
    },
  },
  typography: {
    fontFamily: "'Enterprise Sans', 'Arial', sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30,
          "&.xyz-button": {
            borderRadius: 4,
          },
        },
      },
    },
  },
};

export const optumThemeV2Dark: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "dark",
    primary: {
      main: "#ff8533",
      light: "#ffb366",
      dark: "#cc5500",
    },
    secondary: {
      main: "#5c7fb8",
      light: "#8faae6",
      dark: "#2e538c",
    },
    background: {
      default: "#1a1a1a",
      paper: "#2a2a2a",
    },
  },
  typography: {
    fontFamily: "'Enterprise Sans', 'Arial', sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30,
          "&.xyz-button": {
            borderRadius: 4,
          },
        },
      },
    },
  },
};

export const optumThemeV2DarkContrast: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "dark",
    primary: {
      main: "#ffa366",
      light: "#ffd699",
      dark: "#cc7033",
    },
    secondary: {
      main: "#7799cc",
      light: "#aaccff",
      dark: "#446699",
    },
    background: {
      default: "#0d0d0d",
      paper: "#1f1f1f",
    },
  },
  typography: {
    fontFamily: "'Enterprise Sans', 'Arial', sans-serif",
  },
};
