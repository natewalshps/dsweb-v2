import React from "react";
import {
  BottomNavigationAction as MUIBottomNavigationAction,
  BottomNavigationActionProps as MUIBottomNavigationActionProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCBottomNavigationActionProps = Omit<
// MUIBottomNavigationActionProps,
// 'ref' | 'component'
// >;

export const BCMUIBottomNavigationAction = ({ ...rest }: MUIBottomNavigationActionProps) => (
  <MUIBottomNavigationAction {...rest} />
);
