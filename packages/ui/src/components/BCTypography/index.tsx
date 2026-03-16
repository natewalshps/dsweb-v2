import React from "react";
import { Typography as MUITypography, TypographyProps as MUITypographyProps } from "@mui/material";

export const BCTypography = ({ ...rest }: MUITypographyProps) => <MUITypography {...rest} />;

export type { MUITypographyProps as BCTypographyProps };
