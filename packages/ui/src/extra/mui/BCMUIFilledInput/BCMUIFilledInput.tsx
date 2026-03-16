import {
  FilledInput as MUIFilledInput,
  FilledInputProps as MUIFilledInputProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFilledInputProps = Omit<
// MUIFilledInputProps,
// 'ref' | 'component'
// >;

export const BCMUIFilledInput = ({ ...rest }: MUIFilledInputProps) => <MUIFilledInput {...rest} />;
