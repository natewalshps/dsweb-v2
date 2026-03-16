import { ReactNode, ComponentProps } from "react";
import { SxProps, Theme, type TextFieldProps } from "@mui/material";
import { type DataGridProps } from "@mui/x-data-grid";
import { BCTablePaginationProps } from "@components/BCTablePagination";
import { BCTextInputFieldProps } from "@components/BCTextInputField";
import { BCDatePicker } from "../../BCDatePicker/BCDatePicker";

export type BCDataGridProps = DataGridProps & {
  rowsPerPageOptions?: number[];
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  tablePaginationProps?: Partial<BCTablePaginationProps>;
  searchFieldProps?: BCTextInputFieldProps & TextFieldProps;
  bcChips?: ReactNode;
  startDatePickerProps?: ComponentProps<typeof BCDatePicker>;
  endDatePickerProps?: ComponentProps<typeof BCDatePicker>;
  rootSx?: SxProps<Theme>;
  colVisibilityIconButtonProps?: SxProps<Theme>;
  listIconButtonStyle?: SxProps<Theme>;
};

export {
  type GridValidRowModel as BCGridValidRowModel,
  type GridColDef as BCGridColDef,
  type GridColumnHeaderParams as BCGridColumnHeaderParams,
  type GridSortModel as BCGridSortModel,
  type GridRenderCellParams as BCGridRenderCellParams,
} from "@mui/x-data-grid";
