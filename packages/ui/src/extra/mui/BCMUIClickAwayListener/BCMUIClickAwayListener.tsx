import React from "react";
import {
  ClickAwayListener as MUIClickAwayListener,
  ClickAwayListenerProps as MUIClickAwayListenerProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCClickAwayListenerProps = Omit<
// MUIClickAwayListenerProps,
// 'ref' | 'component'
// >;

export const BCMUIClickAwayListener = ({ ...rest }: MUIClickAwayListenerProps) => (
  <MUIClickAwayListener {...rest} />
);
