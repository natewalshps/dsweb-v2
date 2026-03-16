import React from "react";
import { Box } from "@mui/material";
import { BCButton } from "../BCButton";
import { BCButtonGroupProps } from "./types/BCButtonGroup.types";
import { useBCButtonGroup } from "./hooks/useBCButtonGroup";

/**
 * BCButtonGroup - Accessible button group component for UI actions
 */
export const BCButtonGroup: React.FC<BCButtonGroupProps> = ({
  buttons,
  ariaLabel,
  ariaDescribedBy,
  activeButtonId,
  showActiveIndicator = false,
  enableKeyboardNavigation = true,
  gapPx = 16,
  defaultVariant = "contained",
  defaultColor = "primary",
  sx,
}) => {
  const { groupRef, setButtonRef } = useBCButtonGroup({
    buttons,
    enableKeyboardNavigation,
  });

  if (buttons.length === 0) {
    console.warn("BCButtonGroup: No buttons provided");
    return null;
  }

  return (
    <Box
      ref={groupRef}
      role="group"
      aria-label={ariaLabel || "Button group"}
      aria-describedby={ariaDescribedBy}
      sx={{
        display: "inline-flex",
        flexWrap: "nowrap",
        alignItems: "center",
        gap: `${gapPx}px`,
        ...sx,
      }}
    >
      {buttons.map((buttonConfig) => {
        const {
          id,
          label,
          variant,
          color,
          onClick,
          disabled = false,
          ariaLabel: buttonAriaLabel,
          ariaDescribedBy: buttonAriaDescribedBy,
          startIcon,
          endIcon,
          sx: buttonSx,
          ...restButtonProps
        } = buttonConfig;

        // Use button-specific variant/color, or fall back to defaults
        const buttonVariant = variant ?? defaultVariant;
        const buttonColor = color ?? defaultColor;

        const isActive = activeButtonId === id;

        return (
          <BCButton
            key={id}
            ref={(el) => setButtonRef(id, el)}
            variant={showActiveIndicator && isActive ? "contained" : buttonVariant}
            color={buttonColor}
            onClick={onClick}
            disabled={disabled}
            aria-label={buttonAriaLabel || label}
            aria-describedby={buttonAriaDescribedBy}
            aria-pressed={showActiveIndicator ? isActive : undefined}
            aria-current={isActive ? "true" : undefined}
            startIcon={startIcon}
            endIcon={endIcon}
            sx={{
              "&:focus-visible": {
                outline: "2px solid",
                outlineOffset: "2px",
                zIndex: 1,
              },
              borderRadius: 999,
              ...buttonSx,
            }}
            {...restButtonProps}
            tabIndex={disabled ? -1 : 0}
          >
            {label}
          </BCButton>
        );
      })}
    </Box>
  );
};

export default BCButtonGroup;
