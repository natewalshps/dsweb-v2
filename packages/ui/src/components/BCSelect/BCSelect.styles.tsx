import { Select as MUISelect, Box, InputLabel } from "@mui/material";
import { styled } from "@mui/material/styles";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

declare module "@mui/material/styles" {
  interface Theme {
    tokens?: {
      select?: {
        desktop?: {
          outlined?: {
            background?: { color?: string };
            font?: { color?: string };
            border?: { color?: string };
            icon?: { color?: string };
            disabled?: {
              background?: { color?: string };
              font?: { color?: string };
              border?: { color?: string };
            };
          };
          filled?: {
            background?: { color?: string };
            font?: { color?: string };
            border?: { color?: string };
            icon?: { color?: string };
            disabled?: {
              background?: { color?: string };
              font?: { color?: string };
              border?: { color?: string };
            };
          };
          menu?: {
            border?: { color?: string };
            item?: {
              background?: { color?: string };
              border?: { color?: string };
              hover?: { background?: { color?: string } };
            };
            cta?: {
              font?: { color?: string };
              background?: { color?: string };
              hover?: { background?: { color?: string } };
            };
          };
        };
      };
    };
  }
}

/** Helper: check if an element's content is horizontally overflowing */
export const isOverflowing = (el: HTMLElement | null) => !!el && el.scrollWidth > el.clientWidth;

export const StyledSelect = styled(MUISelect, {
  shouldForwardProp: (prop) => prop !== "customVariant",
})<{ customVariant?: "outlined" | "filled" }>(({ theme, customVariant = "outlined" }) => {
  const selectTokens = theme.tokens?.select?.desktop;
  const outlinedColors = selectTokens?.outlined;
  const filledColors = selectTokens?.filled;

  return {
    "&&": {
      width: 207,
      opacity: 1,
      borderRadius: "999px",
      overflow: "visible",
      backgroundColor:
        customVariant === "outlined"
          ? outlinedColors?.background?.color || theme.palette.common.white
          : filledColors?.background?.color || theme.palette.grey[800],
      color:
        customVariant === "outlined"
          ? outlinedColors?.font?.color || theme.palette.grey[800]
          : filledColors?.font?.color || theme.palette.common.white,

      "& .MuiOutlinedInput-root, & .MuiFilledInput-root": {
        borderRadius: 999,
        overflow: "visible",
        backgroundColor:
          customVariant === "outlined"
            ? `${outlinedColors?.background?.color || theme.palette.common.white} !important`
            : `${filledColors?.background?.color || theme.palette.grey[800]} !important`,
        color:
          customVariant === "outlined"
            ? `${outlinedColors?.font?.color || theme.palette.grey[800]} !important`
            : `${filledColors?.font?.color || theme.palette.common.white} !important`,
      },

      ...(customVariant === "filled"
        ? {
            "& .MuiFilledInput-root": {
              border: `1px solid ${filledColors?.border?.color || theme.palette.common.white}`,
              outline: "none",
            },
            "&:hover .MuiFilledInput-root": {
              borderColor: filledColors?.border?.color || theme.palette.common.white,
            },
            "&.Mui-focused .MuiFilledInput-root, &:focus-within .MuiFilledInput-root": {
              borderColor: filledColors?.border?.color || theme.palette.common.white,
              outline: "none",
            },
          }
        : {}),

      "& .MuiOutlinedInput-input, & .MuiFilledInput-input": {
        padding: "10px 16px",
        paddingLeft: customVariant === "filled" ? "50px" : "16px",
        paddingRight: "32px",
        display: "block",
        color:
          customVariant === "outlined"
            ? `${outlinedColors?.font?.color || theme.palette.grey[800]} !important`
            : `${filledColors?.font?.color || theme.palette.common.white} !important`,
        fontFamily: theme.typography.fontFamily || "Enterprise Sans VF",
        fontWeight: theme.typography.h1?.fontWeight ?? 600,
        fontSize: 14,
        lineHeight: "140%",
        letterSpacing: 0,
        textAlign: "left",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      },

      "& .MuiOutlinedInput-notchedOutline": {
        borderColor:
          customVariant === "outlined"
            ? `${outlinedColors?.border?.color || theme.palette.grey[800]} !important`
            : `${filledColors?.border?.color || theme.palette.common.white} !important`,
        borderWidth: 1,
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        borderColor:
          customVariant === "outlined"
            ? `${outlinedColors?.border?.color || theme.palette.grey[800]} !important`
            : `${filledColors?.border?.color || theme.palette.common.white} !important`,
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderColor:
          customVariant === "outlined"
            ? `${outlinedColors?.border?.color || theme.palette.grey[800]} !important`
            : `${filledColors?.border?.color || theme.palette.common.white} !important`,
      },

      "& .MuiSelect-icon": {
        color:
          customVariant === "outlined"
            ? `${outlinedColors?.icon?.color || theme.palette.grey[800]} !important`
            : `${filledColors?.icon?.color || theme.palette.common.white} !important`,
        right: 12,
      },

      "&:focus, &.Mui-focused": {
        outline: `2px solid ${theme.palette.primary.main} !important`,
        outlineOffset: "2px",
        zIndex: 1,
        overflow: "visible",
      },

      "&.Mui-disabled": {
        backgroundColor:
          customVariant === "outlined"
            ? `${outlinedColors?.disabled?.background?.color || "#f5f5f5"} !important`
            : `${filledColors?.disabled?.background?.color || "#666"} !important`,
        opacity: 0.6,
        cursor: "not-allowed",
        pointerEvents: "none",

        "& .MuiOutlinedInput-root, & .MuiFilledInput-root": {
          backgroundColor:
            customVariant === "outlined"
              ? `${outlinedColors?.disabled?.background?.color || "#f5f5f5"} !important`
              : `${filledColors?.disabled?.background?.color || "#666"} !important`,
          color:
            customVariant === "outlined"
              ? `${outlinedColors?.disabled?.font?.color || "#999"} !important`
              : `${filledColors?.disabled?.font?.color || "#ccc"} !important`,
        },

        "& .MuiOutlinedInput-input, & .MuiFilledInput-input": {
          color:
            customVariant === "outlined"
              ? `${outlinedColors?.disabled?.font?.color || "#999"} !important`
              : `${filledColors?.disabled?.font?.color || "#ccc"} !important`,
          cursor: "not-allowed",
          WebkitTextFillColor:
            customVariant === "outlined"
              ? `${outlinedColors?.disabled?.font?.color || "#999"} !important`
              : `${filledColors?.disabled?.font?.color || "#ccc"} !important`,
        },

        "& .MuiOutlinedInput-notchedOutline": {
          borderColor:
            customVariant === "outlined"
              ? `${outlinedColors?.disabled?.border?.color || "#ccc"} !important`
              : `${filledColors?.disabled?.border?.color || "#888"} !important`,
        },

        ...(customVariant === "filled"
          ? {
              "& .MuiFilledInput-root": {
                border: `1px solid ${filledColors?.disabled?.border?.color || "#888"} !important`,
              },
            }
          : {}),

        "& .MuiSelect-icon": {
          color:
            customVariant === "outlined"
              ? `${outlinedColors?.disabled?.border?.color || "#ccc"} !important`
              : `${filledColors?.disabled?.border?.color || "#888"} !important`,
        },
      },
    },
  };
});

// Container for the entire select component
export const SelectContainer = styled(Box)({
  display: "inline-block",
});

// Styled label for the select
export const StyledInputLabel = styled(InputLabel, {
  shouldForwardProp: (prop) => prop !== "isDisabled",
})<{ isDisabled?: boolean }>(({ theme, isDisabled }) => ({
  marginBottom: theme.spacing(0.5),
  fontWeight: 500,
  fontSize: 14,
  color: isDisabled
    ? theme.tokens?.select?.desktop?.outlined?.disabled?.font?.color || "#999"
    : "inherit",
}));

// Wrapper for tooltip span
export const TooltipWrapper = styled("span")({
  display: "inline-block",
});

// Container box for the select input
export const SelectBox = styled(Box)({
  position: "relative",
  display: "inline-block",
  overflow: "visible",
});

// AI Icon for filled variant
export const StyledAiIcon = styled(AutoAwesomeIcon, {
  shouldForwardProp: (prop) => prop !== "isDisabled",
})<{ isDisabled?: boolean }>(({ theme, isDisabled }) => ({
  position: "absolute",
  left: 24,
  top: "50%",
  transform: "translateY(-50%)",
  color: isDisabled
    ? theme.tokens?.select?.desktop?.filled?.disabled?.font?.color || "#ccc"
    : theme.palette.common.white,
  opacity: isDisabled ? 0.6 : 1,
  fontSize: 16,
  zIndex: 3,
  pointerEvents: "none",
}));

// Prefix container for renderValue
export const PrefixContainer = styled("span")({
  display: "flex",
  alignItems: "center",
  gap: 8,
  width: "100%",
});

// Prefix text
export const PrefixText = styled("span")({
  flexShrink: 0,
});

// Value text with truncation
export const ValueText = styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  flexShrink: 1,
  minWidth: 0,
  marginLeft: "4px",
});

// Menu item label span
export const MenuItemLabel = styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  flexGrow: 1,
  minWidth: 0,
});

// Helper to get menu styles
export const getMenuPaperStyles = (theme: any) => {
  const menuTokens = theme.tokens?.select?.desktop?.menu;

  return {
    elevation: 0,
    sx: {
      borderRadius: "8px",
      border: "1px solid",
      borderColor: menuTokens?.border?.color || theme.palette.grey[200],
      overflow: "hidden",
      boxShadow: "none",
      "& .MuiList-root": {
        p: 0,
      },
      "& .bc-menu-item": {
        display: "flex",
        alignItems: "center",
        gap: 1,
        padding: "10px 16px",
        fontSize: 14,
        fontWeight: 500,
        lineHeight: "20px",
        letterSpacing: "0%",
        backgroundColor: menuTokens?.item?.background?.color || theme.palette.common.white,
        overflow: "hidden",
        position: "relative",
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: "primary.main",
          outlineOffset: "-2px",
          zIndex: 1,
        },
        "&[data-show-border='true']": {
          borderBottom: "1px solid",
          borderColor: menuTokens?.item?.border?.color || theme.palette.grey[200],
        },
      },
      "& .bc-menu-cta": {
        display: "flex",
        alignItems: "center",
        gap: 1,
        padding: "10px 16px",
        fontSize: 14,
        fontWeight: 600,
        color: menuTokens?.cta?.font?.color || theme.palette.primary.main,
        backgroundColor: menuTokens?.cta?.background?.color || "#FFF5E6",
        overflow: "hidden",
        "&:focus-visible": {
          outline: "2px solid",
          outlineColor: menuTokens?.cta?.font?.color || theme.palette.primary.main,
          outlineOffset: "-2px",
          zIndex: 1,
        },
      },
      "& .bc-menu-cta:first-of-type": {
        borderTop: "1px solid",
        borderColor: menuTokens?.item?.border?.color || theme.palette.grey[200],
      },
      "& .bc-menu-item.MuiMenuItem-root:hover": {
        backgroundColor: menuTokens?.item?.hover?.background?.color || theme.palette.grey[50],
      },
      "& .bc-menu-cta.MuiMenuItem-root:hover": {
        backgroundColor: menuTokens?.cta?.hover?.background?.color || "#FFF0D9",
      },
    },
  };
};

// Tooltip styles
export const tooltipStyles = {
  tooltip: {
    sx: {
      padding: "6px 10px",
      maxWidth: 300,
      whiteSpace: "normal",
      wordBreak: "break-word",
    },
  },
};

export const triggerTooltipStyles = {
  tooltip: {
    sx: {
      padding: "8px 24px",
    },
  },
};
