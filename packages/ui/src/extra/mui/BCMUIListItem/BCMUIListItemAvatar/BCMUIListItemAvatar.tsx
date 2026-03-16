import {
  ListItemAvatar as MUIListItemAvatar,
  ListItemAvatarProps as MUIListItemAvatarProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCListItemAvatarProps = Omit<
// MUIListItemAvatarProps,
// 'ref' | 'component'
// >;

export const BCMUIListItemAvatar = ({ ...rest }: MUIListItemAvatarProps) => (
  <MUIListItemAvatar {...rest} />
);
