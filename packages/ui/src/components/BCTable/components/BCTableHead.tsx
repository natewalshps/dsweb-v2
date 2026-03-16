import { Box, TableCell, TableHead, TableRow, TableSortLabel } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import type { BCTableHeadProps } from "../types/BCTable.types";
import { SortDualChevron } from "./SortDualChevron";

export function BCTableHead<T>({
  columns,
  enableSelection,
  orderBy,
  order,
  onSortRequest,
}: BCTableHeadProps<T>) {
  return (
    <TableHead>
      <TableRow>
        {enableSelection && <TableCell padding="checkbox" />}
        {columns.map((col) => {
          const active = orderBy === col.id;
          // When header is visually empty but an accessible label is supplied, keep visible text hidden
          const hasVisibleHeader = col.header !== "" && col.header != null;

          // Map column align to flex justify value
          const alignJustifyMap: Record<string, string> = {
            right: "flex-end",
            center: "center",
          };
          const justify = alignJustifyMap[col.align ?? ""] ?? "flex-start";

          // Sort direction for both TableSortLabel and SortDualChevron
          const sortDirection = (active ? order : "asc") as "asc" | "desc";

          // Extracted from inline ternaries to avoid nested ternary Sonar violations
          const hiddenAriaLabel = col.headerAriaLabel ? (
            <Box component="span" sx={visuallyHidden}>
              {col.headerAriaLabel}
            </Box>
          ) : null;

          const sortableLabelContent = hasVisibleHeader ? (
            <Box component="span">{col.header}</Box>
          ) : (
            hiddenAriaLabel
          );

          const nonSortableContent = hasVisibleHeader ? col.header : hiddenAriaLabel;

          return (
            <TableCell
              key={col.id}
              sortDirection={active ? order : false}
              component="th"
              scope="col"
              sx={{
                ...(col.width ? { width: col.width } : {}),
                fontWeight: 600,
                p: 0, // zero out cell padding; we'll control inner padding consistently
              }}
              {...(!hasVisibleHeader && col.headerAriaLabel
                ? { "aria-label": col.headerAriaLabel }
                : {})}
              {...col.headerProps}
            >
              {col.sortable ? (
                // Alignment container: controls left/center/right alignment consistently
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: justify,
                    width: "90%",
                    px: 2,
                    py: 1.25,
                  }}
                >
                  <TableSortLabel
                    active={active}
                    direction={sortDirection}
                    onClick={() => onSortRequest(col)}
                    hideSortIcon
                    {...(!hasVisibleHeader && col.headerAriaLabel
                      ? { "aria-label": col.headerAriaLabel }
                      : {})}
                    sx={{
                      // Inline row: text and our chevron sit next to each other with a fixed gap
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75, // << standard gap between text and icon (theme spacing units)
                      // keep label color steady (avoid default primary on active/hover)
                      "&:hover": { color: "inherit" },
                      "&.Mui-active": { color: "inherit" },
                      // remove default icon (we render our own)
                      "& .MuiTableSortLabel-icon": { display: "none" },
                      // prevent wrapping shifts
                      whiteSpace: "nowrap",
                    }}
                  >
                    {sortableLabelContent}

                    <SortDualChevron
                      active={active}
                      direction={sortDirection}
                      size={16} // a bit tighter than 18 to match small headers
                      gap={6} // internal spacing inside your component if used
                      neutral="#CBCCCD"
                      activeColor="#0C55B8"
                    />

                    {active && (
                      <Box component="span" sx={visuallyHidden}>
                        {order === "desc" ? "sorted descending" : "sorted ascending"}
                      </Box>
                    )}
                  </TableSortLabel>
                </Box>
              ) : (
                // Non-sortable header: same paddings and alignment for visual consistency
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: justify,
                    width: "100%",
                    px: 2,
                    py: 1.25,
                    whiteSpace: "nowrap",
                  }}
                >
                  {nonSortableContent}
                </Box>
              )}
            </TableCell>
          );
        })}
      </TableRow>
    </TableHead>
  );
}
