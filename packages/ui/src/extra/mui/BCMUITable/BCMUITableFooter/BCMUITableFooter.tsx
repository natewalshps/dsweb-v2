import {
  TableFooter as MUITableFooter,
  TableFooterProps as MUITableFooterProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type TableFooterProps = Omit<
// MUITableFooterProps,
// 'ref' | 'component'
// >;

export const BCMUITableFooter = ({ ...rest }: MUITableFooterProps) => <MUITableFooter {...rest} />;
