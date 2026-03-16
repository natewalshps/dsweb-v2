import React from "react";
import { ButtonBase as MUIButtonBase, ButtonBaseProps as MUIButtonBaseProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCButtonBaseProps = Omit<
// MUIButtonBaseProps,
// 'ref' | 'component'
// >;

export const BCMUIButtonBase = ({ ...rest }: MUIButtonBaseProps) => <MUIButtonBase {...rest} />;
