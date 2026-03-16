import { Link as MUILink, LinkProps as MUILinkProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCLinkProps = Omit<
// MUILinkProps,
// 'ref' | 'component'
// >;

export const BCMUILink = ({ ...rest }: MUILinkProps) => <MUILink {...rest} />;
