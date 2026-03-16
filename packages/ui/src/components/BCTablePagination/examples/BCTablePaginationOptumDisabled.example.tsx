import { MouseEvent, useState } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import type { SelectChangeEvent } from "@mui/material";

export default function BCTablePaginationOptumDisabledExample() {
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
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
      disabled
      sx={{
        padding: "8px 0",
        opacity: 0.6,
      }}
    />
  );
}
