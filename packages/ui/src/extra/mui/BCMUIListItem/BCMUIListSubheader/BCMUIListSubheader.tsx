import {
  ListSubheader as MUIListSubheader,
  ListSubheaderProps as MUIListSubheaderProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type ListSubheaderProps = Omit<
// MUIListSubheaderProps,
// 'ref' | 'component'
// >;

export const BCMUIListSubheader = ({ ...rest }: MUIListSubheaderProps) => (
  <MUIListSubheader {...rest} />
);
