import React from "react";
import { AppBar as MUIAppBar, AppBarProps as MUIAppBarProps } from "@mui/material";

export const BCAppBar = ({ ...rest }: MUIAppBarProps) => <MUIAppBar {...rest} />;
export type { MUIAppBarProps as BCAppBarProps };
