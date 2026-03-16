import {
  FormControlLabel as MUIFormControlLabel,
  FormControlLabelProps as MUIFormControlLabelProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFormControlLabelProps = Omit<
// MUIFormControlLabelProps,
// 'ref' | 'component'
// >;

export const BCMUIFormControlLabel = ({ ...rest }: MUIFormControlLabelProps) => (
  <MUIFormControlLabel {...rest} />
);
