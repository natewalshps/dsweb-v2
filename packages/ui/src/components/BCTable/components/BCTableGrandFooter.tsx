import { TableCell, TableFooter, TableRow } from "@mui/material";
import type { BCTableGrandFooterProps } from "../types/BCTable.types";
import { rowVariantSx } from "../BCTable.styles";

export function BCTableGrandFooter<T>({ columns, rows, showFooter }: BCTableGrandFooterProps<T>) {
  if (!showFooter || !columns.some((c) => c.footer)) return null;
  return (
    <TableFooter>
      <TableRow sx={rowVariantSx("grandTotal")}>
        {columns.map((col) => (
          <TableCell key={`ft-${col.id}`} align={col.align}>
            {col.footer?.(rows) ?? null}
          </TableCell>
        ))}
      </TableRow>
    </TableFooter>
  );
}
