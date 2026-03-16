import {
  TablePagination as MUITablePagination,
  TablePaginationProps as MUITablePaginationProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTablePaginationProps = Omit<
// MUITablePaginationProps,
// 'ref' | 'component'
// >;

export const BCMUITablePagination = ({ ...rest }: MUITablePaginationProps) => (
  <MUITablePagination {...rest} />
);
