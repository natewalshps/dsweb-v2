import { Avatar as MUIAvatar, AvatarProps as MUIAvatarProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCAvatarProps = Omit<
// MUIAvatarProps,
// 'ref' | 'component'
// >;

export const BCMUIAvatar = ({ ...rest }: MUIAvatarProps) => <MUIAvatar {...rest} />;
