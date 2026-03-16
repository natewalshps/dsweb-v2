import { SelectProps as MUISelectProps } from "@mui/material";
import { ReactNode, MouseEvent } from "react";

export interface BCSelectMenuItem {
  value: string;
  label: string;
  className?: string;
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLLIElement>) => void;
  icon?: ReactNode;
  disableRipple?: boolean;
  /** Mark as AI action item to automatically inject AI icons (only shown for filled variant) */
  isAiAction?: boolean;
  /** Type of AI action - determines which icon to show. Defaults to 'summary' */
  aiActionType?: "question" | "summary" | "customize_experience";
  /** Show border bottom on this menu item. Defaults to false */
  showBorder?: boolean;
}

export type BCSelectProps = Omit<MUISelectProps, "children"> & {
  prefix?: string;
  menuItems?: BCSelectMenuItem[];
  children?: ReactNode;
  /** 'outlined' renders on white bg, 'filled' renders on dark bg (pill) */
  variant?: "outlined" | "filled";
  /** Optional label to display above the select */
  label?: string;
  /** Optional default label/placeholder text when no value is selected */
  defaultLabel?: string;
  /** ARIA label for accessibility */
  ariaLabel?: string;
  /** ARIA describedby for additional context */
  ariaDescribedBy?: string;
  /** Data test ID for testing */
  dataTestId?: string;
};
