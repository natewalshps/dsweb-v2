import { FormLabel as MUIFormLabel, FormLabelProps as MUIFormLabelProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCFormLabelProps = Omit<
// MUIFormLabelProps,
// 'ref' | 'component'
// >;

export const BCMUIFormLabel = ({ ...rest }: MUIFormLabelProps) => <MUIFormLabel {...rest} />;
