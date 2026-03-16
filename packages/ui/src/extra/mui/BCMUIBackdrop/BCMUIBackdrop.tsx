import { Backdrop as MUIBackdrop, BackdropProps as MUIBackdropProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCBackdropProps = Omit<
// MUIBackdropProps,
// 'ref' | 'component'
// >;

export const BCMUIBackdrop = ({ ...rest }: MUIBackdropProps) => <MUIBackdrop {...rest} />;
