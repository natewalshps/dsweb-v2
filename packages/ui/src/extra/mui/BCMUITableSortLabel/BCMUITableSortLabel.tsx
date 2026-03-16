import {
  TableSortLabel as MUITableSortLabel,
  TableSortLabelProps as MUITableSortLabelProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCTableSortLabelProps = Omit<
// MUITableSortLabelProps,
// 'ref' | 'component'
// >;

export const BCMUITableSortLabel = ({ ...rest }: MUITableSortLabelProps) => (
  <MUITableSortLabel {...rest} />
);
