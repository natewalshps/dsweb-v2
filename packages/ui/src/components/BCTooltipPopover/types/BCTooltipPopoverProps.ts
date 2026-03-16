import { ReactNode } from "react";

import { PopoverProps } from "@mui/material";

export interface BCTooltipPopoverProps extends Omit<PopoverProps, "open"> {
  icon?: ReactNode;
  isInlineWithLabel?: boolean;
  placement: "bottom" | "bottom-end" | "bottom-start" | "top" | "right";
  dataTestId?: string;
}
