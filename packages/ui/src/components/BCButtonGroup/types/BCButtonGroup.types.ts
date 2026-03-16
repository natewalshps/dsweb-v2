import { ButtonProps as BCButtonProps, SxProps, Theme } from "@mui/material";
import React from "react";

/**
 * Configuration for individual buttons within the ButtonGroup
 */
export interface BCButtonConfig extends Omit<BCButtonProps, "children"> {
  /** Unique identifier for the button */
  id: string;
  /** Button label text (visible to users and screen readers) */
  label: string;
  /** Click handler for the button */
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /** ARIA label for better accessibility (overrides label for screen readers) */
  ariaLabel?: string;
  /** Additional button description for screen readers */
  ariaDescribedBy?: string;
}

/**
 * Props for BCButtonGroup component
 */
export interface BCButtonGroupProps {
  /** Array of button configurations to render */
  buttons: BCButtonConfig[];
  /** ARIA label for the button group (used as fieldset legend) */
  ariaLabel?: string;
  /** ARIA description for the button group (id that points to external description) */
  ariaDescribedBy?: string;
  /** ID of the currently selected/active button */
  activeButtonId?: string;
  /** Whether to show visual indicator for active button */
  showActiveIndicator?: boolean;
  /** Enable keyboard navigation with arrow keys */
  enableKeyboardNavigation?: boolean;
  /** Gap between buttons in pixels (default 16) */
  gapPx?: number;
  /** Default variant for all buttons (can be overridden per button) */
  defaultVariant?: "contained" | "outlined" | "text";
  /** Default color for all buttons (can be overridden per button) */
  defaultColor?: "primary" | "secondary" | "error" | "info" | "warning" | "success";
  /** Style overrides for the container */
  sx?: SxProps<Theme>;
}

export interface UseBCButtonGroupParams {
  buttons: BCButtonGroupProps["buttons"];
  enableKeyboardNavigation: boolean;
}
