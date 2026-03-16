import React from "react";
import { SwitchProps } from "@mui/material";

export interface BCSwitchProps extends SwitchProps {
  id?: string;
  enableLabel?: boolean;
  checkedLabel?: string;
  uncheckedLabel?: string;
  labelStyling?: React.CSSProperties;
  switchBoxStyling?: React.CSSProperties;
}
