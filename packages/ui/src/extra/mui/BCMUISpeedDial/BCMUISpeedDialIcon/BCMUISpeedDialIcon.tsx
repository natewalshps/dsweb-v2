import {
  SpeedDialIcon as MUISpeedDialIcon,
  SpeedDialIconProps as MUISpeedDialIconProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type SpeedDialIconProps = Omit<
// MUISpeedDialIconProps,
// 'ref' | 'component'
// >;

export const BCMUISpeedDialIcon = ({ ...rest }: MUISpeedDialIconProps) => (
  <MUISpeedDialIcon {...rest} />
);
