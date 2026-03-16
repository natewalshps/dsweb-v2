import { tabClasses, ThemeOptions } from "@mui/material";

import { Tokens } from "../../../types/generated/Tokens";

export const MuiTabs = ({ tabs, focus }: Tokens): ThemeOptions["components"] => ({
  MuiTab: {
    defaultProps: {
      focusRipple: false,
    },
    styleOverrides: {
      root: {
        fontSize: tabs.label.desktop.font.size,
        fontWeight: tabs.label.desktop.font.weight,
        "&:hover": {
          color: tabs.label.desktop.hover.font.color,
        },
        "&.Mui-focusVisible:after": {
          content: "none",
        },
        "&.Mui-focusVisible": {
          outlineWidth: focus.outline.width,
          outlineStyle: focus.outline.style,
          outlineColor: focus.outline.color,
          outlineOffset: 2,
        },
        [`&.${tabClasses.selected}`]: {
          color: tabs.label.desktop.hover.font.color,
          fontWeight: tabs.label.desktop.font.weight,
        },
      },
    },
  },
  MuiTabs: {
    defaultProps: {
      centered: true,
      variant: "fullWidth",
    },
    styleOverrides: {
      flexContainer: {
        marginRight: 4,
        marginLeft: 4,
      },
      indicator: {
        background: tabs.indicator.desktop.active.background.color,
        height: tabs.indicator.desktop.active.height,
        borderRadius: tabs.indicator.desktop.active.border.radius.all,
      },
    },
  },
});
