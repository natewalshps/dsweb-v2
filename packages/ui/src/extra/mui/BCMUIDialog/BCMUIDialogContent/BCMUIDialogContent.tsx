import React from "react";
import {
  DialogContent as MUIDialogContent,
  DialogContentProps as MUIDialogContentProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCDialogContentProps = Omit<
// MUIDialogContentProps,
// 'ref' | 'component'
// >;

export const BCMUIDialogContent = ({ ...rest }: MUIDialogContentProps) => (
  <MUIDialogContent {...rest} />
);
