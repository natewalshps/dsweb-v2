import {
  GlobalStyles as MUIGlobalStyles,
  GlobalStylesProps as MUIGlobalStylesProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCGlobalStylesProps = Omit<
// MUIGlobalStylesProps,
// 'ref' | 'component'
// >;

export const BCMUIGlobalStyles = ({ ...rest }: MUIGlobalStylesProps) => (
  <MUIGlobalStyles {...rest} />
);
