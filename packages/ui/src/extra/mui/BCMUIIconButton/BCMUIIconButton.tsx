import { IconButton as MUIIconButton, IconButtonProps as MUIIconButtonProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCIconButtonProps = Omit<
// MUIIconButtonProps,
// 'ref' | 'component'
// >;

export const BCMUIIconButton = ({ ...rest }: MUIIconButtonProps) => <MUIIconButton {...rest} />;
