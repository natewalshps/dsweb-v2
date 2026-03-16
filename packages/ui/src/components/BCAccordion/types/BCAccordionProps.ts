import { SxProps } from "@mui/material";
import React from "react";

/**
 * Represents a single accordion panel.
 */
export type BCAccordionItem = {
  /** Unique identifier for the panel */
  id: string;
  /** Title displayed in the accordion summary */
  title: React.ReactNode;
  /** Content rendered inside the panel when expanded */
  content: React.ReactNode;
  /** Optional adornment displayed on the right side of the header */
  rightAdornment?: React.ReactNode;
  /** Whether the panel is disabled */
  disabled?: boolean;
};

/**
 * Props for the BCAccordion component.
 */
export type BCAccordionProps = {
  /** Array of accordion panels to render */
  items: BCAccordionItem[];
  /**
   * When true, multiple panels may be open at the same time.
   * @default true
   */
  allowMultiple?: boolean;
  /** IDs of panels to open by default (uncontrolled) */
  defaultOpenIds?: string[];
  /** IDs of currently open panels (controlled) */
  openIds?: string[];
  /** Callback when open panels change */
  onChangeOpenIds?: (ids: string[]) => void;
  /** Additional class name */
  className?: string;
  /** Custom styles */
  sx?: SxProps;
  /** Custom expand icon (MUI handles rotation automatically) */
  expandIcon?: React.ReactNode;
  /** Render function for full control over expand/collapse icons based on state */
  renderExpandIcon?: (expanded: boolean) => React.ReactNode;
};
