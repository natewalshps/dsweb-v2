import {
  ToggleButton as MUIToggleButton,
  ToggleButtonProps as MUIToggleButtonProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCToggleButtonProps = Omit<
// MUIToggleButtonProps,
// 'ref' | 'component'
// >;

export const BCMUIToggleButton = ({ ...rest }: MUIToggleButtonProps) => (
  <MUIToggleButton {...rest} />
);
