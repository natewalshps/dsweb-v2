import React from "react";
import { Fab as MUIFab, FabProps as MUIFabProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFabProps = Omit<
// MUIFabProps,
// 'ref' | 'component'
// >;

export const BCMUIFab = ({ ...rest }: MUIFabProps) => <MUIFab {...rest} />;
