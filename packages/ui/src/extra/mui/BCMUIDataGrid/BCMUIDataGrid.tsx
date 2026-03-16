import React from "react";
import { DataGrid as MUIDataGrid, DataGridProps as MUIDataGridProps } from "@mui/x-data-grid";

// Set this to hide arguments from controls in story.
// type BCDataGridProps = Omit<
// MUIDataGridProps,
// 'ref' | 'component'
// >;

export const BCMUIDataGrid = ({ ...rest }: MUIDataGridProps) => <MUIDataGrid {...rest} />;
