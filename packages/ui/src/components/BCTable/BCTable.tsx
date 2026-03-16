// BCTable.tsx — organism: composes hooks + molecules into the full table
import * as React from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";

import type { BCTableProps } from "./types/BCTable.types";
import { buildTableSx } from "./BCTable.styles";
import { useBCTableSort } from "./hooks/useBCTableSort";
import { useBCTableSelection } from "./hooks/useBCTableSelection";
import { useBCTableRows } from "./hooks/useBCTableRows";
import { BCTableHead } from "./components/BCTableHead";
import { BCTableBodyRows } from "./components/BCTableBodyRows";
import { BCTableSection } from "./components/BCTableSection";
import { BCTableGrandFooter } from "./components/BCTableGrandFooter";

export function BCTable<T>(props: BCTableProps<T>) {
  const {
    title,
    titlePlacement = "inside",
    ariaLabel,
    caption,
    columns,
    rows = [],
    sections,
    getRowId = (r: any) => (r?.id != null ? r.id : JSON.stringify(r)),
    getRowLabel,
    variant = "card",
    sectionStyle = "plain",
    stickySectionHeaders = false,
    size = "medium",
    bordered = false,
    stickyHeader = false,
    stickyFirstCol = false,
    hover = false,
    defaultOrderBy,
    defaultOrder = "asc",
    orderBy: orderByProp,
    order: orderProp,
    onSortChange,
    enableSelection = false,
    selectionMode = "multiple",
    selected: selectedProp,
    onSelectedChange,
    pagination,
    loading = false,
    emptyState,
    showFooter = false,
    maxBodyHeight,
    getRowVariant,
    getRowSx,
    headerBodyGap = 0,
    sx,
  } = props;

  const isDense = size === "dense" || size === "small";
  const card = variant === "card";
  const outlined = variant === "outlined";
  const isAccumulator = props.tableType === "accumulator";

  const { orderBy, order, handleRequestSort } = useBCTableSort<T>({
    defaultOrderBy,
    defaultOrder,
    orderByProp,
    orderProp,
    onSortChange,
  });
  const { selected, toggleOne } = useBCTableSelection({
    selectedProp,
    onSelectedChange,
    selectionMode,
  });
  const { visibleRows, pagedRows, hasSections, sortedSections } = useBCTableRows<T>({
    rows,
    sections,
    columns,
    orderBy,
    order,
    pagination,
    getRowVariant,
  });

  const tableId = React.useId();
  const titleId = React.useId();
  const container = maxBodyHeight != null ? { sx: { maxHeight: maxBodyHeight } } : undefined;
  const tableSx = buildTableSx({
    card,
    isAccumulator,
    hasRowSx: !!getRowSx,
    variant: variant ?? "card",
    bordered,
    stickyFirstCol,
    isDense,
  });

  // For card variant, make every column sortable by default unless explicitly disabled
  const effectiveColumns = React.useMemo(
    () =>
      card
        ? columns.map((col) => (col.sortable === false ? col : { ...col, sortable: true }))
        : columns,
    [card, columns]
  );

  const sharedRowProps = {
    columns: effectiveColumns,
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
  };

  const paperAriaLabel =
    card && title && titlePlacement === "outside" && typeof title === "string" ? title : undefined;

  return (
    <React.Fragment>
      {title && titlePlacement === "outside" && (
        <Typography id={titleId} variant="subtitle1" sx={{ mb: "13px" }}>
          {title}
        </Typography>
      )}
      <Paper
        component={card ? "section" : "div"}
        variant={card || outlined ? "outlined" : "elevation"}
        sx={{ borderRadius: 2, ...(card ? { p: 2 } : {}), ...sx }}
        aria-labelledby={card && title && titlePlacement === "inside" ? titleId : undefined}
        aria-label={paperAriaLabel}
      >
        {title && titlePlacement === "inside" && (
          <Typography
            id={titleId}
            variant="subtitle1"
            sx={{ px: card ? 0 : 2, pt: card ? 0 : 2, pb: 1 }}
          >
            {title}
          </Typography>
        )}
        <TableContainer {...container} component={Box}>
          <Table
            aria-label={ariaLabel}
            size={isDense ? "small" : "medium"}
            stickyHeader={stickyHeader}
            sx={tableSx}
            id={tableId}
          >
            {caption ? <caption style={{ textAlign: "left" }}>{caption}</caption> : null}
            <BCTableHead
              columns={effectiveColumns}
              enableSelection={enableSelection}
              orderBy={orderBy}
              order={order}
              onSortRequest={handleRequestSort}
            />
            <TableBody>
              {headerBodyGap > 0 && (
                <TableRow aria-hidden="true">
                  <TableCell
                    colSpan={effectiveColumns.length + (enableSelection ? 1 : 0)}
                    sx={{ p: 0, height: headerBodyGap, borderBottom: "none" }}
                  />
                </TableRow>
              )}
              {hasSections ? (
                (sortedSections ?? sections!).map((sec, i) => (
                  <BCTableSection
                    key={sec.id}
                    section={sec}
                    secIndex={i}
                    totalSections={(sortedSections ?? sections!).length}
                    sectionStyle={sectionStyle}
                    stickySectionHeaders={stickySectionHeaders}
                    stickyFirstCol={stickyFirstCol}
                    stickyHeader={stickyHeader}
                    {...sharedRowProps}
                  />
                ))
              ) : (
                <BCTableBodyRows rows={pagedRows} {...sharedRowProps} />
              )}
            </TableBody>
            {!hasSections && (
              <BCTableGrandFooter
                columns={effectiveColumns}
                rows={pagination ? pagedRows : visibleRows}
                showFooter={showFooter}
              />
            )}
          </Table>
        </TableContainer>
        {pagination && !hasSections && (
          <TablePagination
            component="div"
            count={visibleRows.length}
            page={pagination.page}
            onPageChange={(_e, p) => pagination.onPageChange(p)}
            rowsPerPage={pagination.rowsPerPage}
            onRowsPerPageChange={(e) =>
              pagination.onRowsPerPageChange?.(parseInt(e.target.value, 10))
            }
            rowsPerPageOptions={pagination.rowsPerPageOptions ?? [5, 10, 25, 50]}
          />
        )}
      </Paper>
    </React.Fragment>
  );
}
