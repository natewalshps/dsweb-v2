import { Typography as MUITypography, TypographyProps as MUITypographyProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTypographyProps = Omit<
// MUITypographyProps,
// 'ref' | 'component'
// >;

export const BCMUITypography = ({ ...rest }: MUITypographyProps) => <MUITypography {...rest} />;
