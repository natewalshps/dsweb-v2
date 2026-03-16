import React from "react";
import {
  DialogTitle as MUIDialogTitle,
  DialogTitleProps as MUIDialogTitleProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCDialogTitleProps = Omit<
// MUIDialogTitleProps,
// 'ref' | 'component'
// >;

export const BCMUIDialogTitle = ({ ...rest }: MUIDialogTitleProps) => <MUIDialogTitle {...rest} />;
