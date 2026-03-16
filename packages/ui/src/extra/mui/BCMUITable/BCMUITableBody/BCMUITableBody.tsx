import { TableBody as MUITableBody, TableBodyProps as MUITableBodyProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type TableBodyProps = Omit<
// MUITableBodyProps,
// 'ref' | 'component'
// >;

export const BCMUITableBody = ({ ...rest }: MUITableBodyProps) => <MUITableBody {...rest} />;
