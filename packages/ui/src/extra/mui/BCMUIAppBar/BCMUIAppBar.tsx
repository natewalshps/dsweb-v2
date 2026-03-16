import { AppBar as MUIAppBar, AppBarProps as MUIAppBarProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCAppBarProps = Omit<
// MUIAppBarProps,
// 'ref' | 'component'
// >;

export const BCMUIAppBar = ({ ...rest }: MUIAppBarProps) => <MUIAppBar {...rest} />;
