import { Breakpoints, ThemeOptions } from "@mui/material";

import { Tokens } from "../../../types/generated/Tokens";

export const MuiDrawer = (
  { drawer }: Tokens,
  mediaQueries: Breakpoints
): ThemeOptions["components"] => {
  return {
    MuiDrawer: {
      styleOverrides: {
        root: {
          "& .MuiDialogTitle-root": {
            padding: drawer?.container.desktop.padding.all,
            paddingBottom: "8px",
            [mediaQueries.down("md")]: {
              padding: drawer?.container.mobile.padding.all,
              paddingBottom: 0,
            },
            [mediaQueries.down("sm")]: {
              padding: 0,
              paddingBottom: "16px",
            },
            "&.hasHeadingShadow": {
              boxShadow: drawer?.container.desktop.boxShadow,
              zIndex: 1,
            },
          },
          "& .MuiDialogContent-root": {
            margin: 0,
            padding: drawer?.container.desktop.padding.all,
            [mediaQueries.down("md")]: {
              padding: drawer?.container.mobile.padding.all,
            },
          },
          "& .MuiDialogTitle-root+.MuiDialogContent-root": {
            paddingTop: 16,
          },
          "& .MuiDialogActions-root": {
            paddingLeft: drawer?.footer.desktop.padding.left,
            paddingRight: drawer?.container.desktop.padding.all,
            paddingTop: drawer?.footer.desktop.padding.top,
            paddingBottom: drawer?.footer.desktop.padding.bottom,
            justifyContent: "center",
            [mediaQueries.down("md")]: {
              paddingLeft: drawer?.footer.mobile.padding.left,
              paddingRight: drawer?.footer.mobile.padding.right,
              paddingTop: drawer?.footer.mobile.padding.top,
              paddingBottom: drawer?.footer.mobile.padding.bottom,
              "> .MuiButtonBase-root": {
                width: "100%",
              },
            },
            [mediaQueries.down("sm")]: {
              paddingBottom: 0,
            },
            "&.hasFooterShadow": {
              boxShadow: drawer?.appbar.desktop.boxShadow,
            },
            "&.hasBorderTop": {
              borderTop: "1px solid rgba(0,0,0,0.12)",
            },
          },
        },
        paper: {
          borderRadius: drawer?.container.desktop.border.radius.all,
          backgroundColor: drawer?.container.desktop.background.color,
          [mediaQueries.down("md")]: {
            borderRadius: drawer?.container.mobile.border.radius.all,
          },
        },
      },
    },
  };
};
