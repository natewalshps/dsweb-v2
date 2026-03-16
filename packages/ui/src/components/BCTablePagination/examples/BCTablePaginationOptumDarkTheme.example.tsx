import { MouseEvent, useState } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import type { SelectChangeEvent } from "@mui/material";

// Dark theme colors
const colors = {
  primary: "#64B5F6",
  background: "#1E1E1E",
  surface: "#2D2D2D",
  text: "#FFFFFF",
  textSecondary: "#B0B0B0",
  disabled: "#666666",
  border: "#555",
  divider: "#444",
};

export default function BCTablePaginationOptumDarkThemeExample() {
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
      sx={{
        backgroundColor: colors.background,
        borderRadius: "12px",
        padding: "16px 24px",
        border: "1px solid #333",
      }}
    />
  );
}
