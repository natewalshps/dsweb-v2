import type { Preview } from "@storybook/react-vite";
import { BCThemeProvider, createThemeByModeAndVariant } from "@optum-mcp/bc-component-lib";
import React from "react";
import "./fonts.css";
// Font family options for the toolbar
const fontFamilyMap: Record<string, string> = {
  "enterprise-sans": "'Enterprise Sans', Arial, sans-serif",
  "enterprise-serif": "'Enterprise Serif', Georgia, serif",
  "enterprise-sans-condensed": "'Enterprise Sans Condensed', Arial, sans-serif",
  system: "system-ui, -apple-system, sans-serif",
};

// Custom viewports based on theme breakpoints
const customViewports = {
  mobile: {
    name: "Mobile (xs: 0-540px)",
    styles: {
      width: "375px",
      height: "667px",
    },
  },
  narrowTablet: {
    name: "Narrow Tablet (sm: 541px)",
    styles: {
      width: "541px",
      height: "800px",
    },
  },
  tablet: {
    name: "Tablet (md: 769px)",
    styles: {
      width: "769px",
      height: "1024px",
    },
  },
  desktop: {
    name: "Desktop (lg: 1049px)",
    styles: {
      width: "1049px",
      height: "768px",
    },
  },
  desktopHd: {
    name: "Desktop HD (xl: 1441px)",
    styles: {
      width: "1441px",
      height: "900px",
    },
  },
};

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      options: customViewports,
    },
    docs: {
      source: {
        // Use the custom code provided in story parameters
        type: "code",
      },
    },

    a11y: {
      test: "todo",
      config: {
        rules: [
          {
            // Avoid axe-core issue with color-contrast in Storybook
            id: "color-contrast",
            enabled: true,
          },
        ],
      },
      // Run axe-core after component updates
      manual: false,
    },
  },
  globalTypes: {
    fontFamily: {
      description: "Font family to use for the preview",
      toolbar: {
        title: "Font Family",
        icon: "verified",
        items: [
          { value: "enterprise-sans", title: "Enterprise Sans" },
          { value: "enterprise-serif", title: "Enterprise Serif" },
          { value: "enterprise-sans-condensed", title: "Enterprise Sans Condensed" },
          { value: "system", title: "System Default" },
        ],
        dynamicTitle: true,
      },
    },
    themeVariant: {
      description: "Theme variant to use",
      toolbar: {
        title: "Theme Variant",
        icon: "paintbrush",
        items: [
          { value: "default", title: "Default", icon: "browser" },
          { value: "optum", title: "Optum", icon: "heart" },
          { value: "optumV2", title: "Optum V2", icon: "heart" },
          { value: "uhc", title: "UHC", icon: "shield" },
        ],
        dynamicTitle: true,
      },
    },
    themeMode: {
      description: "Light, dark and contrast modes",
      toolbar: {
        title: "Theme Mode",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "light-contrast", title: "Light High Contrast", icon: "contrast" },
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "dark-contrast", title: "Dark High Contrast", icon: "starhollow" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    fontFamily: "enterprise-sans",
    themeVariant: "optumV2",
    themeMode: "light",
    viewport: { value: "desktop", isRotated: false },
  },
  decorators: [
    (Story, context) => {
      const themeMode = (context.globals.themeMode || "light") as
        | "light"
        | "light-contrast"
        | "dark"
        | "dark-contrast";
      const themeVariant = (context.globals.themeVariant || "default") as
        | "default"
        | "optum"
        | "optumV2"
        | "uhc";
      const selectedFont = (context.globals.fontFamily || "enterprise-sans") as string;
      const fontFamily = fontFamilyMap[selectedFont] || fontFamilyMap["enterprise-sans"];

      // Create theme based on selected variant and mode
      let theme;
      try {
        theme = createThemeByModeAndVariant(themeMode, themeVariant);
      } catch (error) {
        console.error("Error creating theme:", error);
        // Fallback to default theme
        theme = createThemeByModeAndVariant("light", "default");
      }

      // Override the font family if a custom font is selected
      if (theme.typography) {
        theme = {
          ...theme,
          typography: {
            ...theme.typography,
            fontFamily,
          },
        };
      }

      return React.createElement(
        "div",
        { style: { fontFamily } },
        React.createElement(
          BCThemeProvider,
          { mode: themeMode, variant: themeVariant, theme },
          React.createElement(Story)
        )
      );
    },
  ],
};

export default preview;
