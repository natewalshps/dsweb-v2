import * as React from "react";
import { Box, Divider, TableCell, TableRow, Typography } from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import type { BCTableSectionProps } from "../types/BCTable.types";
import { rowVariantSx, sectionBoxRowSx } from "../BCTable.styles";
import { BCTableBodyRows } from "./BCTableBodyRows";

export function BCTableSection<T>({
  section: sec,
  secIndex,
  totalSections,
  columns,
  enableSelection,
  sectionStyle,
  stickySectionHeaders,
  stickyFirstCol,
  stickyHeader,
  isAccumulator,
  loading,
  emptyState,
  hover,
  selected,
  toggleOne,
  getRowId,
  getRowLabel,
  getRowVariant,
  getRowSx,
  card,
  zebraIndexBase = 0,
}: BCTableSectionProps<T>) {
  const colSpan = columns.length + (enableSelection ? 1 : 0);
  const boxed = sectionStyle === "boxed";
  const willHaveSubtotalRow = !!sec.subtotal;
  const isLastRowIndex = (idx: number) =>
    willHaveSubtotalRow ? false : idx === sec.rows.length - 1;

  return (
    <React.Fragment>
      {/* Section group header
           Rendered as <td> (not <th>) to avoid the "header with no corresponding data cell"
           a11y violation — this row contains only the spanning cell, so a <th scope="row">
           would have no sibling <td> to be a header for. The Typography heading inside
           provides the visual and semantic heading level. */}
      <TableRow>
        <TableCell
          colSpan={colSpan}
          id={`bc-sec-${sec.id}`}
          aria-label={typeof sec.title === "string" ? `Section: ${sec.title}` : undefined}
          sx={(theme: any) => ({
            fontWeight: 600,
            bgcolor: "background.default",
            position: stickySectionHeaders || stickyFirstCol ? "sticky" : undefined,
            top: stickyHeader ? (theme.mixins?.toolbar?.minHeight ?? 0) : 0,
            left: stickyFirstCol ? 0 : undefined,
            zIndex: stickySectionHeaders || stickyFirstCol ? 1 : undefined,
          })}
        >
          <Box display="flex" alignItems="center" gap={1}>
            <Typography component="h3" variant="subtitle2" fontWeight={700}>
              {sec.title}
            </Typography>
            {sec.ariaDescription && (
              <Box component="span" sx={visuallyHidden}>
                {sec.ariaDescription}
              </Box>
            )}
          </Box>
        </TableCell>
      </TableRow>

      {/* Section data rows */}
      <BCTableBodyRows
        rows={sec.rows}
        columns={columns}
        loading={loading}
        emptyState={emptyState}
        enableSelection={enableSelection}
        hover={hover}
        selected={selected}
        toggleOne={toggleOne}
        getRowId={getRowId}
        getRowLabel={getRowLabel}
        getRowVariant={getRowVariant}
        getRowSx={getRowSx}
        card={card}
        isAccumulator={isAccumulator}
        section={sec}
        boxed={boxed}
        isLastRowIndex={isLastRowIndex}
        zebraIndexBase={zebraIndexBase}
      />

      {/* Subtotal row */}
      {sec.subtotal && (
        <TableRow
          sx={[
            rowVariantSx("total"),
            boxed ? sectionBoxRowSx({ isFirst: false, isLast: true }) : undefined,
            isAccumulator
              ? {
                  "& td:first-of-type, & th:first-of-type": {
                    borderTopLeftRadius: "12px",
                    borderBottomLeftRadius: "12px",
                  },
                  "& td:last-of-type, & th:last-of-type": {
                    borderTopRightRadius: "12px",
                    borderBottomRightRadius: "12px",
                  },
                }
              : undefined,
          ]}
        >
          {enableSelection && <TableCell />}
          {columns.map((col, i) => (
            <TableCell
              key={`secft-${secIndex}-${col.id}`}
              align={col.align}
              sx={{ fontWeight: i === 0 ? 600 : undefined }}
            >
              {i === 0 ? (sec.footerLabel ?? "Total") : sec.subtotal!(col, sec.rows)}
            </TableCell>
          ))}
        </TableRow>
      )}

      {/* Divider between sections */}
      {secIndex < totalSections - 1 && (
        <TableRow>
          <TableCell colSpan={colSpan} sx={{ py: 0 }}>
            <Divider
              sx={isAccumulator ? { borderColor: "grey.300", borderBottomWidth: "1px" } : undefined}
            />
          </TableCell>
        </TableRow>
      )}
    </React.Fragment>
  );
}
