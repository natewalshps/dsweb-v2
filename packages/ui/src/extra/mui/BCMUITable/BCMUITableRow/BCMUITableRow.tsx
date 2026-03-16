import { TableRow as MUITableRow, TableRowProps as MUITableRowProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type TableRowProps = Omit<
// MUITableRowProps,
// 'ref' | 'component'
// >;

export const BCMUITableRow = ({ ...rest }: MUITableRowProps) => <MUITableRow {...rest} />;
