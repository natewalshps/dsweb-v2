import {
  ScopedCssBaseline as MUIScopedCssBaseline,
  ScopedCssBaselineProps as MUIScopedCssBaselineProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCScopedCssBaselineProps = Omit<
// MUIScopedCssBaselineProps,
// 'ref' | 'component'
// >;

export const BCMUIScopedCssBaseline = ({ ...rest }: MUIScopedCssBaselineProps) => (
  <MUIScopedCssBaseline {...rest} />
);
