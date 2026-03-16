import React from "react";
import {
  CssBaseline as MUICssBaseline,
  CssBaselineProps as MUICssBaselineProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCssBaselineProps = Omit<
// MUICssBaselineProps,
// 'ref' | 'component'
// >;

export const BCMUICssBaseline = ({ ...rest }: MUICssBaselineProps) => <MUICssBaseline {...rest} />;
