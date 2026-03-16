import React from "react";
import { Drawer as MUIDrawer, DrawerProps as MUIDrawerProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCDrawerProps = Omit<
// MUIDrawerProps,
// 'ref' | 'component'
// >;

export const BCMUIDrawer = ({ ...rest }: MUIDrawerProps) => <MUIDrawer {...rest} />;
