import { Table as MUITable, TableProps as MUITableProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTableProps = Omit<
// MUITableProps,
// 'ref' | 'component'
// >;

export const BCMUITable = ({ ...rest }: MUITableProps) => <MUITable {...rest} />;
