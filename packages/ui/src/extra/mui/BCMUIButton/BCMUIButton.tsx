import React from "react";
import { Button as MUIButton, ButtonProps as MUIButtonProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCButtonProps = Omit<
// MUIButtonProps,
// 'ref' | 'component'
// >;

export const BCMUIButton = ({ ...rest }: MUIButtonProps) => <MUIButton {...rest} />;
