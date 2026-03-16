import { ReactNode } from "react";
import { InputLabelProps } from "@mui/material";
import { BCTooltipPopoverProps } from "@components/BCTooltipPopover";

export interface BCInputLabelWithPopoverProps {
  popoverProps?: BCTooltipPopoverProps;
  inputLabelProps?: InputLabelProps;
  instructionText?: string;
  children: ReactNode;
}
