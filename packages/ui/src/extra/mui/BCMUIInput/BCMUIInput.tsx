import React from "react";
import { Input as MUIInput, InputProps as MUIInputProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCInputProps = Omit<
// MUIInputProps,
// 'ref' | 'component'
// >;

export const BCMUIInput = ({ ...rest }: MUIInputProps) => <MUIInput {...rest} />;
