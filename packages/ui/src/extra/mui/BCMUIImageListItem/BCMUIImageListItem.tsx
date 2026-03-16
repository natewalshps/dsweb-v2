import React from "react";
import {
  ImageListItem as MUIImageListItem,
  ImageListItemProps as MUIImageListItemProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCImageListItemProps = Omit<
// MUIImageListItemProps,
// 'ref' | 'component'
// >;

export const BCMUIImageListItem = ({ ...rest }: MUIImageListItemProps) => (
  <MUIImageListItem {...rest} />
);
