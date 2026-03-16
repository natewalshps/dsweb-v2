import {
  FormControl as MUIFormControl,
  FormControlProps as MUIFormControlProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFormControlProps = Omit<
// MUIFormControlProps,
// 'ref' | 'component'
// >;

export const BCMUIFormControl = ({ ...rest }: MUIFormControlProps) => <MUIFormControl {...rest} />;
