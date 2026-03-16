import {
  ListItemButton as MUIListItemButton,
  ListItemButtonProps as MUIListItemButtonProps,
} from "@mui/material";

export const BCListItemButton = ({ ...rest }: MUIListItemButtonProps) => (
  <MUIListItemButton {...rest} />
);

export type { MUIListItemButtonProps as BCListItemButtonProps };
