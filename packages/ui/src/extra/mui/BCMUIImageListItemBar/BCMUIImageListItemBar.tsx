import React from "react";
import {
  ImageListItemBar as MUIImageListItemBar,
  ImageListItemBarProps as MUIImageListItemBarProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCImageListItemBarProps = Omit<
// MUIImageListItemBarProps,
// 'ref' | 'component'
// >;

export const BCMUIImageListItemBar = ({ ...rest }: MUIImageListItemBarProps) => (
  <MUIImageListItemBar {...rest} />
);
