import { ListItem as MUIListItem, ListItemProps as MUIListItemProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCListItemProps = Omit<
// MUIListItemProps,
// 'ref' | 'component'
// >;

export const BCMUIListItem = ({ ...rest }: MUIListItemProps) => <MUIListItem {...rest} />;
