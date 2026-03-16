import { TextField as MUITextField, TextFieldProps as MUITextFieldProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTextFieldProps = Omit<
// MUITextFieldProps,
// 'ref' | 'component'
// >;

export const BCMUITextField = ({ ...rest }: MUITextFieldProps) => <MUITextField {...rest} />;
