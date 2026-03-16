import {
  SnackbarContent as MUISnackbarContent,
  SnackbarContentProps as MUISnackbarContentProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSnackbarContentProps = Omit<
// MUISnackbarContentProps,
// 'ref' | 'component'
// >;

export const BCMUISnackbarContent = ({ ...rest }: MUISnackbarContentProps) => (
  <MUISnackbarContent {...rest} />
);
