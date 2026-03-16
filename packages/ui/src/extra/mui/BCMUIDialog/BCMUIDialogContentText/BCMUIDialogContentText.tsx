import React from "react";
import {
  DialogContentText as MUIDialogContentText,
  DialogContentTextProps as MUIDialogContentTextProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCDialogContentTextProps = Omit<
// MUIDialogContentTextProps,
// 'ref' | 'component'
// >;

export const BCMUIDialogContentText = ({ ...rest }: MUIDialogContentTextProps) => (
  <MUIDialogContentText {...rest} />
);
