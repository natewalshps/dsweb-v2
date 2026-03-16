import { ThemeOptions } from "@mui/material";

// UHC Theme Variant
export const uhcThemeLight: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: "#002677",
      light: "#4b57a5",
      dark: "#00004a",
    },
    secondary: {
      main: "#0091da",
      light: "#5fc1ff",
      dark: "#0064a8",
    },
    background: {
      default: "#ffffff",
      paper: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: "'UHC Sans', 'Arial', sans-serif",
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

export const uhcThemeLightContrast: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: "#001f5c",
      light: "#3d4e8a",
      dark: "#000033",
    },
    secondary: {
      main: "#0077b3",
      light: "#4da7e0",
      dark: "#004d84",
    },
    background: {
      default: "#fafafa",
      paper: "#eeeeee",
    },
  },
  typography: {
    fontFamily: "'UHC Sans', 'Arial', sans-serif",
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 30,
        },
      },
    },
  },
};

export const uhcThemeDark: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "dark",
    primary: {
      main: "#5c7fb8",
      light: "#8faae6",
      dark: "#2e538c",
    },
    secondary: {
      main: "#4db8ff",
      light: "#8dd4ff",
      dark: "#1a8dcc",
    },
    background: {
      default: "#121212",
      paper: "#1e1e1e",
    },
  },
  typography: {
    fontFamily: "'UHC Sans', 'Arial', sans-serif",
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

export const uhcThemeDarkContrast: ThemeOptions = {
  cssVariables: true,
  palette: {
    mode: "dark",
    primary: {
      main: "#7799cc",
      light: "#aaccff",
      dark: "#446699",
    },
    secondary: {
      main: "#66ccff",
      light: "#99e0ff",
      dark: "#3399cc",
    },
    background: {
      default: "#000000",
      paper: "#1a1a1a",
    },
  },
  typography: {
    fontFamily: "'UHC Sans', 'Arial', sans-serif",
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
