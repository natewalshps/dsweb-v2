import { SpeedDial as MUISpeedDial, SpeedDialProps as MUISpeedDialProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSpeedDialProps = Omit<
// MUISpeedDialProps,
// 'ref' | 'component'
// >;

export const BCMUISpeedDial = ({ ...rest }: MUISpeedDialProps) => <MUISpeedDial {...rest} />;
