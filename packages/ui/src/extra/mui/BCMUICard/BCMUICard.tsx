import React from "react";
import { Card as MUICard, CardProps as MUICardProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCardProps = Omit<
// MUICardProps,
// 'ref' | 'component'
// >;

export const BCMUICard = ({ ...rest }: MUICardProps) => <MUICard {...rest} />;
