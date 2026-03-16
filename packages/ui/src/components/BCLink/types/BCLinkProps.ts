import { LinkProps } from "@mui/material";
import { ReactNode } from "react";

export interface BCAccessibleLinkProps extends LinkProps {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  iconTitle?: string;
  dataTestid?: string;
  isBold?: boolean;
  displayIconInline?: boolean;
}
