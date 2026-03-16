import * as React from "react";
import { Checkbox, Skeleton, TableCell, TableRow } from "@mui/material";
import type { BCTableBodyRowsProps } from "../types/BCTable.types";
import { rowVariantSx, sectionBoxRowSx } from "../BCTable.styles";

// Stable keys for skeleton placeholder rows (max count is capped at 5)
const SKELETON_ROW_KEYS = ["sk-row-a", "sk-row-b", "sk-row-c", "sk-row-d", "sk-row-e"];

export function BCTableBodyRows<T>({
  rows,
  columns,
  loading,
  emptyState,
  enableSelection,
  hover,
  selected,
  toggleOne,
  getRowId,
  getRowLabel,
  getRowVariant,
  getRowSx,
  card,
  isAccumulator,
  section,
  boxed,
  isLastRowIndex,
  zebraIndexBase: _zebraIndexBase = 0,
}: BCTableBodyRowsProps<T>): React.ReactElement {
  if (loading) {
    const count = Math.min(5, Math.max(3, rows.length || 5));
    return (
      <>
        {SKELETON_ROW_KEYS.slice(0, count).map((skKey) => (
          <TableRow key={skKey} hover={hover}>
            {enableSelection && (
              <TableCell padding="checkbox">
                <Skeleton variant="rectangular" width={20} height={20} />
              </TableCell>
            )}
            {columns.map((col) => (
              <TableCell key={`${skKey}-${col.id}`} align={col.align}>
                <Skeleton />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </>
    );
  }

  if (!rows.length) {
    return (
      <TableRow>
        <TableCell
          colSpan={columns.length + (enableSelection ? 1 : 0)}
          sx={{ color: "text.secondary", textAlign: "center", py: 4 }}
        >
          {emptyState ?? "No data to display"}
        </TableCell>
      </TableRow>
    );
  }

  const lastIndex = rows.length - 1;
  // O(1) lookup instead of O(n) Array.includes per row
  const selectedSet = new Set(selected);
  // Computed once — avoids O(cols) scan inside the inner columns.map per row
  const hasNoExplicitRowHeader = columns.every((c) => !c.isRowHeader);
  return (
    <>
      {rows.map((row, idx) => {
        const rowId = getRowId(row);
        const labelId = `bc-row-label-${rowId}`;
        const isSelected = selectedSet.has(rowId);
        const isFirst = idx === 0;
        const isLast = isLastRowIndex ? isLastRowIndex(idx) : idx === lastIndex;
        const rowVariant = getRowVariant?.(row, idx, section) ?? "default";
        // total/grandTotal always keep their own colour; all other rows in an accumulator
        // use the physical idx to alternate — this stays correct after any sort order.
        const isPinnedVariant = rowVariant === "total" || rowVariant === "grandTotal";
        const rowSx = [
          card && isAccumulator && !isPinnedVariant
            ? {
                "& td, & th": {
                  backgroundColor: idx % 2 === 0 ? "background.secondary" : "background.paper",
                },
              }
            : undefined,
          // Apply variant styling only for pinned rows in accumulator (keeps total/grandTotal
          // colours); for non-accumulator tables apply for all variants as before.
          !isAccumulator || isPinnedVariant ? rowVariantSx(rowVariant) : undefined,
          boxed ? sectionBoxRowSx({ isFirst, isLast }) : undefined,
          getRowSx?.(row, idx, section),
        ];

        return (
          <TableRow
            key={String(rowId)}
            hover={hover}
            // aria-selected is set by MUI via the `selected` prop below — correct for rows.
            // aria-checked is NOT valid on role="row" so it is intentionally omitted.
            selected={enableSelection ? isSelected : undefined}
            tabIndex={-1}
            sx={rowSx}
          >
            {enableSelection && (
              <TableCell padding="checkbox">
                <Checkbox
                  color="primary"
                  checked={isSelected}
                  onChange={() => toggleOne(rowId)}
                  inputProps={
                    getRowLabel
                      ? { "aria-label": getRowLabel(row) }
                      : { "aria-labelledby": labelId }
                  }
                />
              </TableCell>
            )}
            {columns.map((col, cIndex) => {
              const content =
                col.cell?.(row, col, idx) ?? (col.field ? (row as any)[col.field] : undefined);
              const cellProps = {
                align: col.align,
                ...(col.cellProps ?? {}),
              };
              if (col.isRowHeader || (cIndex === 0 && hasNoExplicitRowHeader)) {
                return (
                  <TableCell
                    key={`${rowId}-${col.id}`}
                    {...cellProps}
                    component="th"
                    id={labelId}
                    scope="row"
                  >
                    {content}
                  </TableCell>
                );
              }
              return (
                <TableCell key={`${rowId}-${col.id}`} {...cellProps}>
                  {content}
                </TableCell>
              );
            })}
          </TableRow>
        );
      })}
    </>
  );
}
