import {
  TableContainer as MUITableContainer,
  TableContainerProps as MUITableContainerProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type TableContainerProps = Omit<
// MUITableContainerProps,
// 'ref' | 'component'
// >;

export const BCMUITableContainer = ({ ...rest }: MUITableContainerProps) => (
  <MUITableContainer {...rest} />
);
