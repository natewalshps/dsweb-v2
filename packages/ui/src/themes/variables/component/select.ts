import { ThemeOptions } from "@mui/material";

import { Tokens } from "../../../types/generated/Tokens";

interface TokensWithSelect extends Tokens {
  select?: {
    desktop?: {
      outlined?: {
        width?: { min?: string };
      };
      menu?: {
        item?: {
          font?: {
            size?: string;
            weight?: number;
            lineHeight?: string;
            color?: string;
          };
          hover?: {
            background?: {
              color?: string;
            };
          };
        };
        border?: {
          width?: string;
          style?: string;
          color?: string;
          radius?: {
            all?: string;
          };
        };
      };
    };
  };
}

export const MuiSelect = (tokens: Tokens): ThemeOptions["components"] => {
  const extendedTokens = tokens as TokensWithSelect;
  const select = extendedTokens.select;

  if (!select || !select.desktop) {
    return {};
  }

  const { outlined, menu } = select.desktop;

  return {
    MuiSelect: {
      styleOverrides: {
        root: {
          // Minimal root styling to avoid interfering with custom variants
          minWidth: outlined?.width?.min || "141px",
        },
        // Only apply outlined-specific styles when NOT using custom StyledSelect
        // The BCSelect component uses StyledSelect with customVariant prop
        // which already handles both outlined and filled variants with !important
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: menu?.item?.font?.size || "14px",
          fontWeight: menu?.item?.font?.weight || 500,
          lineHeight: menu?.item?.font?.lineHeight || "140%",
          color: menu?.item?.font?.color || "#323334",
          "&:hover": {
            backgroundColor: menu?.item?.hover?.background?.color || "#F9F9FA",
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: menu?.border?.radius?.all || "8px",
          border: `${menu?.border?.width || "1px"} ${menu?.border?.style || "solid"} ${menu?.border?.color || "#E5E5E6"}`,
          boxShadow: "none",
        },
      },
    },
  };
};
