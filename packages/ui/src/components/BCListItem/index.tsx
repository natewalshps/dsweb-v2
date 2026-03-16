import { ListItem as MUIListItem, ListItemProps as MUIListItemProps } from "@mui/material";

export const BCListItem = ({ ...rest }: MUIListItemProps) => <MUIListItem {...rest} />;

export type { MUIListItemProps as BCListItemProps };
