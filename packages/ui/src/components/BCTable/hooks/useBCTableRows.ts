import * as React from "react";
import type { BCTableRowVariant, UseBCTableRowsOpts } from "../types/BCTable.types";
import { getComparator, stableSort } from "../utils/BCTable.utils";

const PINNED_VARIANTS: BCTableRowVariant[] = ["total", "grandTotal"];

export function useBCTableRows<T>({
  rows,
  sections,
  columns,
  orderBy,
  order,
  pagination,
  getRowVariant,
}: UseBCTableRowsOpts<T>) {
  const allRows: readonly T[] = React.useMemo(
    () => (sections ? sections.flatMap((s) => s.rows) : rows),
    [rows, sections]
  );

  // Build a map from row → its containing section so flat-row pinning can pass section context.
  const rowSectionMap = React.useMemo(() => {
    if (!sections || !getRowVariant) return undefined;
    const map = new Map<T, (typeof sections)[number]>();
    for (const sec of sections) {
      for (const row of sec.rows) map.set(row, sec);
    }
    return map;
  }, [sections, getRowVariant]);

  const visibleRows = React.useMemo(() => {
    if (!orderBy) return allRows;
    const col = columns.find((c) => c.id === orderBy);
    const key = (col?.field as keyof T) ?? (orderBy as keyof T);
    const sorted = stableSort(allRows, getComparator(order, key));
    if (!getRowVariant) return sorted;
    const body = sorted.filter(
      (r, i) => !PINNED_VARIANTS.includes(getRowVariant(r, i, rowSectionMap?.get(r)))
    );
    const pinned = sorted.filter((r, i) =>
      PINNED_VARIANTS.includes(getRowVariant(r, i, rowSectionMap?.get(r)))
    );
    return [...body, ...pinned];
  }, [allRows, columns, order, orderBy, getRowVariant, rowSectionMap]);

  // Per-section sorting: each section sorted independently, total/grandTotal pinned at bottom
  const sortedSections = React.useMemo(() => {
    if (!sections) return undefined;
    if (!orderBy) return sections;
    const col = columns.find((c) => c.id === orderBy);
    const key = (col?.field as keyof T) ?? (orderBy as keyof T);
    const comparator = getComparator(order, key);
    return sections.map((sec) => {
      const sorted = stableSort(sec.rows, comparator);
      if (!getRowVariant) return { ...sec, rows: sorted };
      const body = sorted.filter((r, i) => !PINNED_VARIANTS.includes(getRowVariant(r, i, sec)));
      const pinned = sorted.filter((r, i) => PINNED_VARIANTS.includes(getRowVariant(r, i, sec)));
      return { ...sec, rows: [...body, ...pinned] };
    });
  }, [sections, columns, order, orderBy, getRowVariant]);

  const pagedRows = React.useMemo(() => {
    if (!pagination) return visibleRows;
    const { page, rowsPerPage } = pagination;
    return visibleRows.slice(page * rowsPerPage, (page + 1) * rowsPerPage);
  }, [visibleRows, pagination]);

  const hasSections = !!sections && sections.length > 0;

  return { visibleRows, pagedRows, hasSections, sortedSections };
}
