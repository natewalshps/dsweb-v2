import React from "react";
import { Pagination as MUIPagination, PaginationProps as MUIPaginationProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCPaginationProps = Omit<
// MUIPaginationProps,
// 'ref' | 'component'
// >;

export const BCMUIPagination = ({ ...rest }: MUIPaginationProps) => <MUIPagination {...rest} />;
