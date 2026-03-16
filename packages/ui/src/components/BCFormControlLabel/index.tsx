import React from "react";
import {
  FormControlLabel as MUIFormControlLabel,
  FormControlLabelProps as MUIFormControlLabelProps,
} from "@mui/material";

export const BCFormControlLabel = ({ ...rest }: MUIFormControlLabelProps) => (
  <MUIFormControlLabel {...rest} />
);

export type { MUIFormControlLabelProps as BCFormControlLabelProps };
