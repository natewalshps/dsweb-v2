import { Toolbar as MUIToolbar, ToolbarProps as MUIToolbarProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCToolbarProps = Omit<
// MUIToolbarProps,
// 'ref' | 'component'
// >;

export const BCMUIToolbar = ({ ...rest }: MUIToolbarProps) => <MUIToolbar {...rest} />;
