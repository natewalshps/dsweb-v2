import React from "react";
import { Chip as MuiChip, ChipProps } from "@mui/material";

export const BCChip: React.FC<ChipProps> = ({ ...props }) => {
  return <MuiChip {...props} />;
};

export default BCChip;

export type { ChipProps as BCChipProps } from "@mui/material";
