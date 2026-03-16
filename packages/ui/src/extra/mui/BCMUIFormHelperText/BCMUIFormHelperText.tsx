import {
  FormHelperText as MUIFormHelperText,
  FormHelperTextProps as MUIFormHelperTextProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFormHelperTextProps = Omit<
// MUIFormHelperTextProps,
// 'ref' | 'component'
// >;

export const BCMUIFormHelperText = ({ ...rest }: MUIFormHelperTextProps) => (
  <MUIFormHelperText {...rest} />
);
