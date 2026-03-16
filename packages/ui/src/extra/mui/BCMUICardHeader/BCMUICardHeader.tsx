import React from "react";
import { CardHeader as MUICardHeader, CardHeaderProps as MUICardHeaderProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCardHeaderProps = Omit<
// MUICardHeaderProps,
// 'ref' | 'component'
// >;

export const BCMUICardHeader = ({ ...rest }: MUICardHeaderProps) => <MUICardHeader {...rest} />;
