import React from "react";
import { Chip as MUIChip, ChipProps as MUIChipProps } from "@mui/material";

// Set this to hide arguments from controls in story.
type BCChipProps = Omit<MUIChipProps, "ref" | "children">;

export const BCMUIChip = ({ ...rest }: BCChipProps) => <MUIChip {...rest} />;
