import React from "react";
import {
  CircularProgress as MUICircularProgress,
  CircularProgressProps as MUICircularProgressProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCircularProgressProps = Omit<
// MUICircularProgressProps,
// 'ref' | 'component'
// >;

export const BCMUICircularProgress = ({ ...rest }: MUICircularProgressProps) => (
  <MUICircularProgress {...rest} />
);
