import React from "react";
import { CardMedia as MUICardMedia, CardMediaProps as MUICardMediaProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCardMediaProps = Omit<
// MUICardMediaProps,
// 'ref' | 'component'
// >;

export const BCMUICardMedia = ({ ...rest }: MUICardMediaProps) => <MUICardMedia {...rest} />;
