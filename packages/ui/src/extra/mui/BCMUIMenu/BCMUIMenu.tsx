import { Menu as MUIMenu, MenuProps as MUIMenuProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCMenuProps = Omit<
// MUIMenuProps,
// 'ref' | 'component'
// >;

export const BCMUIMenu = ({ ...rest }: MUIMenuProps) => <MUIMenu {...rest} />;
