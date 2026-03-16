import type { BCTableOrder as Order } from "../types/BCTable.types";

export function descendingComparator<T>(a: T, b: T, orderBy: keyof T): number {
  const va = (a as any)?.[orderBy];
  const vb = (b as any)?.[orderBy];
  if (vb == null && va != null) return -1;
  if (va == null && vb != null) return 1;
  if (vb != null && va != null && vb < va) return -1;
  if (vb != null && va != null && vb > va) return 1;
  return 0;
}

export function getComparator<T>(order: Order, orderBy: keyof T): (a: T, b: T) => number {
  return order === "desc"
    ? (a, b) => descendingComparator<T>(a, b, orderBy)
    : (a, b) => -descendingComparator<T>(a, b, orderBy);
}

export function stableSort<T>(array: readonly T[], comparator: (a: T, b: T) => number): T[] {
  const stabilized = array.map((el, index) => [el, index] as const);
  stabilized.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilized.map((el) => el[0]);
}
