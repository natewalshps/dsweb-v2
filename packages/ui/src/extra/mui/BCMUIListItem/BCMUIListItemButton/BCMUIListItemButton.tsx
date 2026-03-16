import {
  ListItemButton as MUIListItemButton,
  ListItemButtonProps as MUIListItemButtonProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type ListItemButtonProps = Omit<
// MUIListItemButtonProps,
// 'ref' | 'component'
// >;

export const BCMUIListItemButton = ({ ...rest }: MUIListItemButtonProps) => (
  <MUIListItemButton {...rest} />
);
