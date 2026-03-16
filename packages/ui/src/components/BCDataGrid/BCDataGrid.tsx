import React from "react";
import { Search as SearchIcon } from "@mui/icons-material";
import { styled, Theme } from "@mui/material";
import clsx from "clsx";
import { BCBox } from "@components/BCBox";
import { BCTablePagination } from "@components/BCTablePagination";
import { BCTextInputField, BCTextInputFieldProps } from "@components/BCTextInputField";
import { BCDatePicker } from "@components/BCDatePicker";
import { BCInputLabel } from "@components/BCInputLabel";
import { BCMUIInputAdornment } from "@extra/mui/BCMUIInputAdornment/BCMUIInputAdornment";
import { BCMUIPaper } from "@extra/mui/BCMUIPaper/BCMUIPaper";
import { BCMUIDataGrid } from "@extra/mui/BCMUIDataGrid/BCMUIDataGrid";
import { BCDataGridProps } from "./types/BCDataGridProps";

const StyledPaper = styled(BCMUIPaper)(({ theme }: { theme: Theme }) => {
  return {
    display: "flex",
    padding: theme.spacing(4),
    borderWidth: 0.5,
    borderStyle: "solid",
    borderColor: theme?.palette?.grey?.[300] ?? "#E0E0E0",
    borderRadius: theme?.shape?.corner?.desktop?.large ?? 30,
    backgroundColor: theme.palette.common.white,
    alignSelf: "stretch",
    alignItems: "flex-start",
    flexDirection: "column",
    gap: theme.spacing(3),
    "& .BC-DataGrid-Heading": {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      width: "100%",
      "& .BC-DataGrid-left": {
        display: "flex",
        alignItems: "center",
        gap: 16,
        "& > .BC-DataGrid-searchField ": {
          ".MuiOutlinedInput-root": {
            borderRadius: 30,
          },
        },
      },
      "& > .BC-DataGrid-right": {
        display: "flex",
        gap: theme.spacing(3),
        alignItems: "center",
      },
    },
  };
});

export const BCDataGrid: React.FC<BCDataGridProps> = ({ ...props }) => {
  return (
    <StyledPaper elevation={0} sx={props?.rootSx}>
      <BCBox className="BC-DataGrid-Heading">
        <BCBox className="BC-DataGrid-left">
          <BCBox
            style={{ display: "flex", flexDirection: "column", gap: 2 }}
            className="BC-DataGrid-searchField-container"
          >
            <BCInputLabel shrink={false} className="BC-DataGrid-searchField-label">
              {props?.searchFieldProps?.label ?? "Search"}
            </BCInputLabel>
            <BCTextInputField
              slotProps={{
                input: {
                  disableUnderline: true,
                  style: {
                    borderRadius: 30,
                  },
                  startAdornment: (
                    <BCMUIInputAdornment position="start">
                      <SearchIcon />
                    </BCMUIInputAdornment>
                  ),
                },
                inputLabel: {
                  shrink: false,
                },
              }}
              {...(props?.searchFieldProps as BCTextInputFieldProps)}
              className={clsx(props?.searchFieldProps?.className, "BC-DataGrid-searchField")}
            />
          </BCBox>
          {props?.bcChips}
        </BCBox>
        <BCBox className="BC-DataGrid-right">
          {props.startDatePickerProps && (
            <>
              <BCDatePicker label="" disablePast={false} {...props.startDatePickerProps} />
            </>
          )}
          {props.endDatePickerProps && (
            <>
              <BCDatePicker label="" disablePast={false} {...props.endDatePickerProps} />
            </>
          )}
        </BCBox>
      </BCBox>
      <BCMUIDataGrid {...props} />
      <BCTablePagination
        count={props?.rows?.length ?? 0}
        rowsPerPageOptions={props?.rowsPerPageOptions ?? [5, 10, 25, 50, 100]}
        rowsPerPage={props?.paginationModel?.pageSize ?? 10}
        page={props?.paginationModel?.page ?? 0}
        onPageChange={(_event, newPage) => {
          props?.onPageChange?.(newPage);
        }}
        onRowsPerPageChange={(event) => {
          const newPageSize = event.target.value;
          props?.onPageSizeChange?.(newPageSize);
        }}
        {...props?.tablePaginationProps}
      />
    </StyledPaper>
  );
};
