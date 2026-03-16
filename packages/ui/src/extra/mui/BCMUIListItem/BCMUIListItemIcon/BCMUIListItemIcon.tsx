import {
  ListItemIcon as MUIListItemIcon,
  ListItemIconProps as MUIListItemIconProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type ListItemIconProps = Omit<
// MUIListItemIconProps,
// 'ref' | 'component'
// >;

export const BCMUIListItemIcon = ({ ...rest }: MUIListItemIconProps) => (
  <MUIListItemIcon {...rest} />
);
