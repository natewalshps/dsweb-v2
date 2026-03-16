import React from "react";
import { Dialog as MUIDialog, DialogProps as MUIDialogProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCDialogProps = Omit<
// MUIDialogProps,
// 'ref' | 'component'
// >;

export const BCMUIDialog = ({ ...rest }: MUIDialogProps) => <MUIDialog {...rest} />;
