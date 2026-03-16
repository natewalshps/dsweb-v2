import { Radio as MUIRadio, RadioProps as MUIRadioProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCRadioProps = Omit<
// MUIRadioProps,
// 'ref' | 'component'
// >;

export const BCMUIRadio = ({ ...rest }: MUIRadioProps) => <MUIRadio {...rest} />;
