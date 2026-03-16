import React from "react";
import { useTheme } from "@mui/material";
import { BCTabs } from "../BCTabs";
import { BCTab } from "../BCTabs/BCTab";
import { BCTabsNavigationProps } from "./types/BCTabsNavigationProps";

export const BCTabsNavigation: React.FC<BCTabsNavigationProps> = ({
  currentValue,
  tabs,
  handleNavigate,
  ariaLabel,
  sx = {},
  ...rest
}) => {
  const theme = useTheme();
  // @ts-expect-error - tokens is added to theme but not in type definition
  const tabsFocusOutline = theme.tokens?.tabs?.focus?.outline;
  // Fallback to global focus outline if tabs-specific is not available
  // @ts-expect-error - tokens is added to theme but not in type definition
  const focusOutline = tabsFocusOutline || theme.tokens?.focus?.outline;

  return (
    <>
      <BCTabs
        value={currentValue}
        onChange={handleNavigate}
        aria-label={ariaLabel ?? "Tabs Navigation"}
        centered={false}
        variant="scrollable"
        scrollButtons="auto"
        role="navigation"
        slotProps={{
          indicator: { sx: { height: 3 } },
        }}
        sx={{
          ".MuiTab-root": {
            textTransform: "none",
            "&:focus:not(.Mui-selected)": {
              outline: focusOutline
                ? `${focusOutline.width} ${focusOutline.style} ${focusOutline.color}`
                : "2px solid #1976d2",
              outlineOffset: focusOutline?.offset || "-2px",
              zIndex: 1,
            },
            "&:focus-visible:not(.Mui-selected)": {
              outline: focusOutline
                ? `${focusOutline.width} ${focusOutline.style} ${focusOutline.color}`
                : "2px solid #1976d2",
              outlineOffset: focusOutline?.offset || "-2px",
              zIndex: 1,
            },
            "&.Mui-selected": {
              fontWeight: 500,
              outline: "none",
            },
            "&.Mui-selected:focus": {
              outline: "none",
            },
            "&.Mui-selected:focus-visible": {
              outline: "none",
            },
          },
          ...sx,
        }}
        {...rest}
      >
        {tabs.map((tab) => (
          <BCTab
            key={tab.path}
            label={tab.label}
            value={tab.path}
            disableRipple
            aria-current={tab.path === currentValue ? "page" : undefined}
          />
        ))}
      </BCTabs>
    </>
  );
};

export default BCTabsNavigation;
