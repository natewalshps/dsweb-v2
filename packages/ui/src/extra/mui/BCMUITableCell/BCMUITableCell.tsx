import { TableCell as MUITableCell, TableCellProps as MUITableCellProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTableCellProps = Omit<
// MUITableCellProps,
// 'ref' | 'component'
// >;

export const BCMUITableCell = ({ ...rest }: MUITableCellProps) => <MUITableCell {...rest} />;
