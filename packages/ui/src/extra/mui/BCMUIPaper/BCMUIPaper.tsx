import { Paper as MUIPaper, PaperProps as MUIPaperProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCPaperProps = Omit<
// MUIPaperProps,
// 'ref' | 'component'
// >;

export const BCMUIPaper = ({ ...rest }: MUIPaperProps) => <MUIPaper {...rest} />;
