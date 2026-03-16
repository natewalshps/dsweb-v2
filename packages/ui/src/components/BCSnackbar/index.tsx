import { Snackbar as MUISnackbar, SnackbarProps as MUISnackbarProps } from "@mui/material";

export const BCSnackbar = ({ ...rest }: MUISnackbarProps) => <MUISnackbar {...rest} />;
export type { MUISnackbarProps as BCSnackbarProps };
