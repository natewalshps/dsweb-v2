import React from "react";
import {
  CardActionArea as MUICardActionArea,
  CardActionAreaProps as MUICardActionAreaProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCardActionAreaProps = Omit<
// MUICardActionAreaProps,
// 'ref' | 'component'
// >;

export const BCMUICardActionArea = ({ ...rest }: MUICardActionAreaProps) => (
  <MUICardActionArea {...rest} />
);
