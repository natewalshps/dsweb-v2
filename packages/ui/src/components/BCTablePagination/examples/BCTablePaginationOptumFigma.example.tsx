import { MouseEvent, useState } from "react";
import { BCTablePagination } from "@components/BCTablePagination";
import type { SelectChangeEvent } from "@mui/material";

/**
 * BCTablePagination with exact Figma specifications:
 *
 * Container:
 * - display: flex; align-items: center; gap: 16px; flex: 1 0 0;
 *
 * Typography:
 * - "Total", "Rows per page": color #323334, font-size 16px, font-weight 500, line-height 140%
 * - Count value: font-weight 400, font-size 16px
 * - "Page X of Y": font-size 14px, font-weight 400, line-height 140%
 * - "Previous", "Next": font-size 14px, font-weight 500, line-height 140%
 *
 * Dropdown:
 * - Text: color #4B4D4F, font-size 16px, font-weight 400
 * - Custom chevron icon with fill #0C55B8
 *
 * Navigation:
 * - Active icon color: #0C55B8
 * - Disabled icon color: #B1B2B4
 * - Gap: 16px between Previous/Next, 4px for first/last buttons
 */
export default function BCTablePaginationOptumFigmaExample() {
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
      // Use the custom dropdown icon
      // Main container styling
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        padding: "8px 0",
      }}
      // Left section: Total | Rows per page dropdown
    />
  );
}
