import { CardProps, SxProps, Theme } from "@mui/material";
import { ReactNode } from "react";

type size = "xsmall" | "small" | "medium" | "large" | "xlarge";

export interface BCOverviewCardSection {
  subtitle?: string;
  items?: Array<{ label: ReactNode; value: ReactNode }>;
  footerItems?: Array<{ label: ReactNode; value: ReactNode }>;
}

export interface BCOverviewCardProps extends CardProps {
  dataTestId?: string;
  borderRadiusSize?: `${size}BorderRadius`;
  borderStyle?: "dashed" | "outlined" | "raised" | undefined;
  cardColor:
    | "default"
    | "transparent"
    | "shaded"
    | "shadedBackdrop"
    | "highlight"
    | "neutral"
    | "none";
  title?: string;
  /** Simple mode: Array of items to display. Mutually exclusive with `sections`. When using `items`, groups of 4 items will be separated by dividers if `showGroupDividers` is true. */
  items?: Array<{ label: ReactNode; value: ReactNode }>;
  /** Layout for each key-value pair. 'horizontal': value appears next to the label. 'vertical': value appears below the label. */
  itemLayout?: "horizontal" | "vertical";
  columns?: number;
  /** Only applies in simple mode (when using `items`). Groups items by 4 and shows dividers between groups. */
  showGroupDividers?: boolean;
  /** Only applies in sections mode (when using `sections`). Shows dividers between sections. */
  showSectionDividers?: boolean;
  zeroPadding?: boolean;
  /** Footer items for extra information at the bottom, separated by a divider. In simple mode, applies to the card. In sections mode, each section can have its own footerItems. */
  footerItems?: Array<{ label: ReactNode; value: ReactNode }>;
  /** Sections mode: Array of sections with subtitle, items, and optional footerItems. Mutually exclusive with `items`. */
  sections?: Array<BCOverviewCardSection>;
  sx?: SxProps<Theme>;
}
