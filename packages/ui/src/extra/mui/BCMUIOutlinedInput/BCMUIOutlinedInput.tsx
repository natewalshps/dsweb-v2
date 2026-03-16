import {
  OutlinedInput as MUIOutlinedInput,
  OutlinedInputProps as MUIOutlinedInputProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCOutlinedInputProps = Omit<
// MUIOutlinedInputProps,
// 'ref' | 'component'
// >;

export const BCMUIOutlinedInput = ({ ...rest }: MUIOutlinedInputProps) => (
  <MUIOutlinedInput {...rest} />
);
