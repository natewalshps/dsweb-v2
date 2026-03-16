import { MouseEvent, useState } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import type { SelectChangeEvent } from "@mui/material";

export default function BCTablePaginationOptumCustomLabelsExample() {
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
      count={250}
      page={page}
      onPageChange={handleChangePage}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
      labelTotal="Records"
      labelRowsPerPage="Items per page"
      labelDisplayedRows={({ from, to, count }) => `Showing ${from}-${to} of ${count}`}
      sx={{
        padding: "8px 0",
      }}
    />
  );
}
