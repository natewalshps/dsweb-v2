import { RadioGroup as MUIRadioGroup, RadioGroupProps as MUIRadioGroupProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCRadioGroupProps = Omit<
// MUIRadioGroupProps,
// 'ref' | 'component'
// >;

export const BCMUIRadioGroup = ({ ...rest }: MUIRadioGroupProps) => <MUIRadioGroup {...rest} />;
