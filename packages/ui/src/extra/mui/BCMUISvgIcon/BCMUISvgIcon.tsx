import { SvgIcon as MUISvgIcon, SvgIconProps as MUISvgIconProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSvgIconProps = Omit<
// MUISvgIconProps,
// 'ref' | 'component'
// >;
export type { SvgIconProps as BCMUISvgIconProps } from "@mui/material";
export const BCMUISvgIcon = ({ ...rest }: MUISvgIconProps) => <MUISvgIcon {...rest} />;
