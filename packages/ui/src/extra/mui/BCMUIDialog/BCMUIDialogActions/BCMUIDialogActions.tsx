import React from "react";
import {
  DialogActions as MUIDialogActions,
  DialogActionsProps as MUIDialogActionsProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCDialogActionsProps = Omit<
// MUIDialogActionsProps,
// 'ref' | 'component'
// >;

export const BCMUIDialogActions = ({ ...rest }: MUIDialogActionsProps) => (
  <MUIDialogActions {...rest} />
);
