import React from "react";
import { InputBase as MUIInputBase, InputBaseProps as MUIInputBaseProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCInputBaseProps = Omit<
// MUIInputBaseProps,
// 'ref' | 'component'
// >;

export const BCMUIInputBase = ({ ...rest }: MUIInputBaseProps) => <MUIInputBase {...rest} />;
