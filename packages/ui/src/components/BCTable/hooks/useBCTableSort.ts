import * as React from "react";
import type { BCTableOrder as Order, BCColumn, UseBCTableSortOpts } from "../types/BCTable.types";

export function useBCTableSort<T>({
  defaultOrderBy,
  defaultOrder = "asc",
  orderByProp,
  orderProp,
  onSortChange,
}: UseBCTableSortOpts) {
  const [internalOrderBy, setInternalOrderBy] = React.useState<string | undefined>(defaultOrderBy);
  const [internalOrder, setInternalOrder] = React.useState<Order>(defaultOrder);

  const orderBy = orderByProp ?? internalOrderBy;
  const order = orderProp ?? internalOrder;

  const handleRequestSort = (col: BCColumn<T>) => {
    if (!col.sortable || !col.id) return;
    const nextOrder: Order = orderBy === col.id && order === "asc" ? "desc" : "asc";
    if (onSortChange) {
      onSortChange(col.id, nextOrder);
    } else {
      setInternalOrderBy(col.id);
      setInternalOrder(nextOrder);
    }
  };

  return { orderBy, order, handleRequestSort };
}
