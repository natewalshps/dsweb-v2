import { ThemeOptions, unstable_createBreakpoints } from "@mui/material";

import OptumTokens from "./tokens/optum.json";

import { palette, typography, components, shape, breakpointsFromTokens } from "./variables";

const breakpoints = unstable_createBreakpoints(breakpointsFromTokens(OptumTokens.breakpoints));

// Optum Theme Variant
export const optumThemeLightOptions: ThemeOptions = {
  themeName: "Optum",
  breakpoints,
  palette: palette(OptumTokens.palette, OptumTokens.icon),
  shape: shape(OptumTokens.border),
  typography: typography(OptumTokens.typography, OptumTokens.font, breakpoints),
  components: components(OptumTokens, breakpoints),
};

export const optumThemeLightContrast: ThemeOptions = {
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
    fontFamily: "'Optum Sans', 'Arial', sans-serif",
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

export const optumThemeDark: ThemeOptions = {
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
    fontFamily: "'Optum Sans', 'Arial', sans-serif",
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

export const optumThemeDarkContrast: ThemeOptions = {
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
    fontFamily: "'Optum Sans', 'Arial', sans-serif",
  },
};
