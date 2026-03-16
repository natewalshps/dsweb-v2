import {
  SpeedDialAction as MUISpeedDialAction,
  SpeedDialActionProps as MUISpeedDialActionProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type SpeedDialActionProps = Omit<
// MUISpeedDialActionProps,
// 'ref' | 'component'
// >;

export const BCMUISpeedDialAction = ({ ...rest }: MUISpeedDialActionProps) => (
  <MUISpeedDialAction {...rest} />
);
