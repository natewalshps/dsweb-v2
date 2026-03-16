import React from "react";
import {
  CardActions as MUICardActions,
  CardActionsProps as MUICardActionsProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCardActionsProps = Omit<
// MUICardActionsProps,
// 'ref' | 'component'
// >;

export const BCMUICardActions = ({ ...rest }: MUICardActionsProps) => <MUICardActions {...rest} />;
