import React from "react";
import {
  InputAdornment as MUIInputAdornment,
  InputAdornmentProps as MUIInputAdornmentProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCInputAdornmentProps = Omit<
// MUIInputAdornmentProps,
// 'ref' | 'component'
// >;

export const BCMUIInputAdornment = ({ ...rest }: MUIInputAdornmentProps) => (
  <MUIInputAdornment {...rest} />
);
