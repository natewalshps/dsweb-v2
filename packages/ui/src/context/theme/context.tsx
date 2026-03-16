import React, { useMemo } from "react";
import { Theme, ThemeProvider as MuiThemeProvider } from "@mui/material";
import { createThemeByModeAndVariant } from "@themes/index";

export interface BCOptumMcpThemeContextProps {
  mode: "light" | "light-contrast" | "dark" | "dark-contrast";
  variant?: "default" | "optum" | "uhc" | "optumV2";
  theme?: Theme;
}

const BCThemeContext = React.createContext<BCOptumMcpThemeContextProps>({
  mode: "light",
  variant: "default",
});

export const BCThemeConsumer = BCThemeContext.Consumer;

export const BCThemeProvider: React.FC<React.PropsWithChildren<BCOptumMcpThemeContextProps>> = ({
  children,
  mode,
  variant,
  theme,
}) => {
  const contextValue = useMemo(() => ({ mode, variant, theme }), [mode, variant, theme]);
  const themeByModeAndVariant = useMemo(
    () => createThemeByModeAndVariant(mode, variant || "default"),
    [mode, variant]
  );
  return (
    <MuiThemeProvider theme={contextValue.theme ?? themeByModeAndVariant}>
      {children}
    </MuiThemeProvider>
  );
};

export default BCThemeProvider;
