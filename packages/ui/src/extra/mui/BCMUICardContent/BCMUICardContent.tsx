import React from "react";
import {
  CardContent as MUICardContent,
  CardContentProps as MUICardContentProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCardContentProps = Omit<
// MUICardContentProps,
// 'ref' | 'component'
// >;

export const BCMUICardContent = ({ ...rest }: MUICardContentProps) => <MUICardContent {...rest} />;
