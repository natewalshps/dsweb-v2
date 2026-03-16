import { Snackbar as MUISnackbar, SnackbarProps as MUISnackbarProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSnackbarProps = Omit<
// MUISnackbarProps,
// 'ref' | 'component'
// >;

export const BCMUISnackbar = ({ ...rest }: MUISnackbarProps) => <MUISnackbar {...rest} />;
