import {
  AvatarGroup as MUIAvatarGroup,
  AvatarGroupProps as MUIAvatarGroupProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCAvatarGroupProps = Omit<
// MUIAvatarGroupProps,
// 'ref' | 'component'
// >;

export const BCMUIAvatarGroup = ({ ...rest }: MUIAvatarGroupProps) => <MUIAvatarGroup {...rest} />;
