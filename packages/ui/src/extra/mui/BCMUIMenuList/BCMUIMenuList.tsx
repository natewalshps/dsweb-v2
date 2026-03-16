import { MenuList as MUIMenuList, MenuListProps as MUIMenuListProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCMenuListProps = Omit<
// MUIMenuListProps,
// 'ref' | 'component'
// >;

export const BCMUIMenuList = ({ ...rest }: MUIMenuListProps) => <MUIMenuList {...rest} />;
