import { List as MUIList, ListProps as MUIListProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCListProps = Omit<
// MUIListProps,
// 'ref' | 'component'
// >;

export const BCMUIList = ({ ...rest }: MUIListProps) => <MUIList {...rest} />;
