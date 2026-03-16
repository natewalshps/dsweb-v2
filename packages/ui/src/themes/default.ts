import { ThemeOptions } from "@mui/material";

// Default Theme Variant
export const defaultThemeLight: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2",
      light: "#42a5f5",
      dark: "#1565c0",
    },
    secondary: {
      main: "#dc004e",
      light: "#ff5983",
      dark: "#9a0036",
    },
    background: {
      default: "#ffffff",
      paper: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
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

export const defaultThemeLightContrast: ThemeOptions = {
  palette: {
    mode: "light",
    primary: {
      main: "#0d47a1",
      light: "#5472d3",
      dark: "#002171",
    },
    secondary: {
      main: "#b71c1c",
      light: "#f05545",
      dark: "#7f0000",
    },
    background: {
      default: "#fafafa",
      paper: "#eeeeee",
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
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

export const defaultThemeDark: ThemeOptions = {
  palette: {
    mode: "dark",
    primary: {
      main: "#90caf9",
      light: "#e3f2fd",
      dark: "#42a5f5",
    },
    secondary: {
      main: "#f48fb1",
      light: "#ffc1e3",
      dark: "#bf5f82",
    },
    background: {
      default: "#121212",
      paper: "#1e1e1e",
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
  },
};

export const defaultThemeDarkContrast: ThemeOptions = {
  palette: {
    mode: "dark",
    primary: {
      main: "#64b5f6",
      light: "#9be7ff",
      dark: "#2286c3",
    },
    secondary: {
      main: "#f06292",
      light: "#ff94c2",
      dark: "#ba2d65",
    },
    background: {
      default: "#000000",
      paper: "#1a1a1a",
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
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
