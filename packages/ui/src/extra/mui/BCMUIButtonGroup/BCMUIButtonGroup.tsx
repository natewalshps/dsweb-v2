import React from "react";
import {
  ButtonGroup as MUIButtonGroup,
  ButtonGroupProps as MUIButtonGroupProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCButtonGroupProps = Omit<
// MUIButtonGroupProps,
// 'ref' | 'component'
// >;

export const BCMUIButtonGroup = ({ ...rest }: MUIButtonGroupProps) => <MUIButtonGroup {...rest} />;
