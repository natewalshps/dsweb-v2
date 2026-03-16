import { CardProps, SxProps, Theme } from "@mui/material";
import { ReactNode } from "react";

type size = "xsmall" | "small" | "medium" | "large" | "xlarge";
export interface BCBasicCardProps extends CardProps {
  dataTestId?: string;
  bottomDivider?: boolean;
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
  cardType?: "selectable" | "actionable" | "clickable" | "backdrop";
  children?: ReactNode;
  hasGutterBottom?: boolean;
  zeroPadding?: boolean;
  sx?: SxProps<Theme>;
}
