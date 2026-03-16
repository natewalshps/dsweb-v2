import { Select as MUISelect, SelectProps as MUISelectProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCSelectProps = Omit<
// MUISelectProps,
// 'ref' | 'component'
// >;

export const BCMUISelect = ({ ...rest }: MUISelectProps) => <MUISelect {...rest} />;
