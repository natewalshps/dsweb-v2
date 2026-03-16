import { Box as MUIBox, BoxProps as MUIBoxProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCBoxProps = Omit<
// MUIBoxProps,
// 'ref' | 'component'
// >;

export const BCMUIBox = ({ ...rest }: MUIBoxProps) => <MUIBox {...rest} />;
