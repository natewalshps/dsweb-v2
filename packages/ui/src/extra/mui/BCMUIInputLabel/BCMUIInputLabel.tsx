import React from "react";
import { InputLabel as MUIInputLabel, InputLabelProps as MUIInputLabelProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCInputLabelProps = Omit<
// MUIInputLabelProps,
// 'ref' | 'component'
// >;

export const BCMUIInputLabel = ({ ...rest }: MUIInputLabelProps) => <MUIInputLabel {...rest} />;
