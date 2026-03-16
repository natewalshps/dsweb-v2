import {
  ToggleButtonGroup as MUIToggleButtonGroup,
  ToggleButtonGroupProps as MUIToggleButtonGroupProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCToggleButtonGroupProps = Omit<
// MUIToggleButtonGroupProps,
// 'ref' | 'component'
// >;

export const BCMUIToggleButtonGroup = ({ ...rest }: MUIToggleButtonGroupProps) => (
  <MUIToggleButtonGroup {...rest} />
);
