import { TableHead as MUITableHead, TableHeadProps as MUITableHeadProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type TableHeadProps = Omit<
// MUITableHeadProps,
// 'ref' | 'component'
// >;

export const BCMUITableHead = ({ ...rest }: MUITableHeadProps) => <MUITableHead {...rest} />;
