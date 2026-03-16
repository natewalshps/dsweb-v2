import { MenuItem as MUIMenuItem, MenuItemProps as MUIMenuItemProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCMenuItemProps = Omit<
// MUIMenuItemProps,
// 'ref' | 'component'
// >;

export const BCMUIMenuItem = ({ ...rest }: MUIMenuItemProps) => <MUIMenuItem {...rest} />;
