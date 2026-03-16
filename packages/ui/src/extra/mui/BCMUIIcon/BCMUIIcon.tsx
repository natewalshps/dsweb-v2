import { Icon as MUIIcon, IconProps as MUIIconProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCIconProps = Omit<
// MUIIconProps,
// 'ref' | 'component'
// >;

export const BCMUIIcon = ({ ...rest }: MUIIconProps) => <MUIIcon {...rest} />;
