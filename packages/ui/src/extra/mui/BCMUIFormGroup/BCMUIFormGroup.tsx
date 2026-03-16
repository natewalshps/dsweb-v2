import { FormGroup as MUIFormGroup, FormGroupProps as MUIFormGroupProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFormGroupProps = Omit<
// MUIFormGroupProps,
// 'ref' | 'component'
// >;

export const BCMUIFormGroup = ({ ...rest }: MUIFormGroupProps) => <MUIFormGroup {...rest} />;
