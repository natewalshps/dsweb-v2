import {
  PaginationItem as MUIPaginationItem,
  PaginationItemProps as MUIPaginationItemProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCPaginationItemProps = Omit<
// MUIPaginationItemProps,
// 'ref' | 'component'
// >;

export const BCMUIPaginationItem = ({ ...rest }: MUIPaginationItemProps) => (
  <MUIPaginationItem {...rest} />
);
