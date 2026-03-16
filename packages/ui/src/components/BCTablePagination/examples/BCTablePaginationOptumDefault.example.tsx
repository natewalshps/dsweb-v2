import React, { MouseEvent, useState } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import type { SelectChangeEvent, SvgIconProps } from "@mui/material";

const CustomDropdownIcon: React.FC<SvgIconProps> = ({ ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      d="M15.88 9.29055L12 13.1705L8.11998 9.29055C7.72998 8.90055 7.09998 8.90055 6.70998 9.29055C6.31998 9.68055 6.31998 10.3105 6.70998 10.7005L11.3 15.2905C11.69 15.6805 12.32 15.6805 12.71 15.2905L17.3 10.7005C17.69 10.3105 17.69 9.68055 17.3 9.29055C16.91 8.91055 16.27 8.90055 15.88 9.29055Z"
      fill="#0C55B8"
    />
  </svg>
);

export default function BCTablePaginationOptumDefaultExample() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (_event: MouseEvent<HTMLButtonElement> | null, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  return (
    <BCTablePagination
      count={100}
      rowsPerPageOptions={[
        {
          id: 1,
          value: 5,
          label: 5,
        },
        {
          id: 2,
          value: 10,
          label: 10,
        },
        {
          id: 3,
          value: 25,
          label: 25,
        },
        {
          id: 4,
          value: 50,
          label: 50,
        },
        {
          id: 5,
          value: 100,
          label: 100,
        },
      ]}
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
      sx={{
        width: "100%",
        "& .BS-TablePagination-totalLabel": {
          color: "#323334",
          fontWeight: 500,
          fontSize: 16,
          "& > span": {
            color: "#323334",
          },
        },
        "& .BS-TablePagination-divider": {
          borderColor: "#000",
        },
        "& .BS-TablePagination-rowsPerPageLabel": {
          "& > span": {
            fontWeight: 500,
            color: "#323334",
          },
          ".MuiSelect-icon": {
            top: 15,
          },
        },
        "& .BS-TablePagination-pageInfo": {
          color: "#323334",
          fontSize: 14,
        },
        "& .BS-TablePagination-pageButtons": {
          "& .MuiButtonBase-root": {
            textTransform: "none",
            fontWeight: 500,
            fontSize: 14,
          },
        },
      }}
      labelTotal={"Total "}
      labelRowsPerPage={"Rows per page"}
      customIcons={{
        dropdown: ({ ...props }) => <CustomDropdownIcon height={24} width={24} {...props} />,
      }}
    />
  );
}
