import { useState, MouseEvent } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import { type SelectChangeEvent } from "@mui/material";

export default function BCTablePaginationCustomLabelExample() {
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
      labelRowsPerPage="Items per page:"
      labelDisplayedRows={({ from, to, count }) =>
        `${from}–${to} of ${count !== -1 ? count : `more than ${to}`} items`
      }
    />
  );
}
