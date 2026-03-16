import type * as React from "react";

export type BCTableOrder = "asc" | "desc";

export type BCId = string | number;

export type BCColumn<T> = {
  /** Unique column id used for sorting and keys */
  id: string;
  /** Header text or node */
  header: React.ReactNode;
  /** Field to pick from row (if cell not provided) */
  field?: keyof T;
  /** Custom cell renderer */
  cell?: (row: T, col: BCColumn<T>, rowIndex: number) => React.ReactNode;
  /** Footer cell renderer (e.g., totals) */
  footer?: (rows: readonly T[]) => React.ReactNode;
  /** Align numeric/right content */
  align?: "left" | "center" | "right" | "justify" | "inherit";
  /** Is this column the row header? (accessibility) */
  isRowHeader?: boolean;
  /** Enable sorting on this column */
  sortable?: boolean;
  /** Sticky/pinned column (usually first) */
  sticky?: boolean;
  /** Optional width */
  width?: number | string;
  /**
   * Accessible name for the header cell.
   * Required when `header` is visually empty (e.g. an icon-only or blank label column)
   * so that the `<th>` element and any sort button have an accessible name.
   */
  headerAriaLabel?: string;
  /** Additional props for the header/cell if needed */
  headerProps?: Record<string, any>;
  cellProps?: Record<string, any>;
};

export type BCSection<T> = {
  id: string;
  title: React.ReactNode;
  /** Optional description read by screen readers */
  ariaDescription?: string;
  rows: readonly T[];
  /** Optional subtotal/footer row at the end of the section */
  footerLabel?: React.ReactNode;
  /** Renderers to compute per-column subtotal cells */
  subtotal?: (col: BCColumn<T>, rows: readonly T[]) => React.ReactNode;
};

export type BCPagination = {
  page: number;
  rowsPerPage: number;
  rowsPerPageOptions?: number[];
  onPageChange: (page: number) => void;
  onRowsPerPageChange?: (rows: number) => void;
};

/** Row-level visual variants */
export type BCTableRowVariant = "default" | "muted" | "emphasis" | "total" | "grandTotal";

export type BCTableProps<T> = {
  /** Table title used for a11y; when variant='card' and titlePlacement='inside', shown in card header */
  title?: React.ReactNode;
  /** Where to render the title */
  titlePlacement?: "inside" | "outside";
  /** Accessible label for the table (use this or caption) */
  ariaLabel?: string;
  /** Visible caption element inside the table (recommended) */
  caption?: React.ReactNode;

  columns: readonly BCColumn<T>[];

  /** Provide rows OR sections (mutually exclusive) */
  rows?: readonly T[];
  sections?: readonly BCSection<T>[];

  /** Row identity & labels */
  getRowId?: (row: T) => BCId;
  getRowLabel?: (row: T) => string;

  /** Variants & styling */
  variant?: "plain" | "outlined" | "striped" | "card";
  /** Style of section bodies (for screenshot-like "boxed" groups) */
  sectionStyle?: "plain" | "boxed";
  /** Make section headers sticky */
  stickySectionHeaders?: boolean;
  size?: "medium" | "small" | "dense";
  bordered?: boolean;
  stickyHeader?: boolean;
  stickyFirstCol?: boolean;
  hover?: boolean;

  /** Sorting (controlled/uncontrolled) */
  defaultOrderBy?: string;
  defaultOrder?: BCTableOrder;
  orderBy?: string;
  order?: BCTableOrder;
  onSortChange?: (orderBy: string, order: BCTableOrder) => void;

  /** Row selection (optional) */
  enableSelection?: boolean;
  selectionMode?: "single" | "multiple";
  selected?: readonly BCId[];
  onSelectedChange?: (ids: readonly BCId[]) => void;

  /** Pagination (optional, controlled) */
  pagination?: BCPagination;

  /** Empty / loading */
  loading?: boolean;
  emptyState?: React.ReactNode;

  /** Footer across entire table (e.g., grand totals) */
  showFooter?: boolean;

  /** Max height for sticky header scroll */
  maxBodyHeight?: number | string;

  /** Per-row variant (emphasis, total, …) */
  getRowVariant?: (row: T, rowIndex: number, section?: BCSection<T>) => BCTableRowVariant;
  /** Per-row extra sx override */
  getRowSx?: (row: T, rowIndex: number, section?: BCSection<T>) => any;

  /** Exact gap (px) between the column header and the first data row */
  headerBodyGap?: number;

  /** Custom sx overrides */
  sx?: any;
  /** For any special styling based on table type */
  tableType?: "default" | "accumulator";
};

// ---- Component prop types ----

export interface BCTableBodyRowsProps<T> {
  rows: readonly T[];
  columns: readonly BCColumn<T>[];
  loading: boolean;
  emptyState?: React.ReactNode;
  enableSelection: boolean;
  hover: boolean;
  selected: readonly BCId[];
  toggleOne: (id: BCId) => void;
  getRowId: (row: T) => BCId;
  getRowLabel?: (row: T) => string;
  getRowVariant?: (row: T, idx: number, section?: BCSection<T>) => BCTableRowVariant;
  getRowSx?: (row: T, idx: number, section?: BCSection<T>) => any;
  card: boolean;
  isAccumulator: boolean;
  section?: BCSection<T>;
  boxed?: boolean;
  isLastRowIndex?: (idx: number) => boolean;
  /** Base offset for zebra striping — keeps alternating stable across sorted sections */
  zebraIndexBase?: number;
}

export interface BCTableSectionProps<T> {
  section: BCSection<T>;
  secIndex: number;
  totalSections: number;
  columns: readonly BCColumn<T>[];
  enableSelection: boolean;
  sectionStyle: "plain" | "boxed";
  stickySectionHeaders: boolean;
  stickyFirstCol: boolean;
  stickyHeader: boolean;
  isAccumulator: boolean;
  // shared row props
  loading: boolean;
  emptyState?: React.ReactNode;
  hover: boolean;
  selected: readonly BCId[];
  toggleOne: (id: BCId) => void;
  getRowId: (row: T) => BCId;
  getRowLabel?: (row: T) => string;
  getRowVariant?: (row: T, idx: number, section?: BCSection<T>) => BCTableRowVariant;
  getRowSx?: (row: T, idx: number, section?: BCSection<T>) => any;
  card: boolean;
  zebraIndexBase?: number;
}

export interface BCTableHeadProps<T> {
  columns: readonly BCColumn<T>[];
  enableSelection: boolean;
  orderBy: string | undefined;
  order: BCTableOrder;
  onSortRequest: (col: BCColumn<T>) => void;
}

export interface BCTableGrandFooterProps<T> {
  columns: readonly BCColumn<T>[];
  rows: readonly T[];
  showFooter: boolean;
}

// ---- Hook option types ----

export interface UseBCTableRowsOpts<T> {
  rows: readonly T[];
  sections?: readonly BCSection<T>[];
  columns: readonly BCColumn<T>[];
  orderBy: string | undefined;
  order: BCTableOrder;
  pagination?: BCPagination;
  getRowVariant?: (row: T, idx: number, section?: BCSection<T>) => BCTableRowVariant;
}

export interface UseBCTableSelectionOpts {
  selectedProp?: readonly BCId[];
  onSelectedChange?: (ids: readonly BCId[]) => void;
  selectionMode?: "single" | "multiple";
}

export interface UseBCTableSortOpts {
  defaultOrderBy?: string;
  defaultOrder?: BCTableOrder;
  orderByProp?: string;
  orderProp?: BCTableOrder;
  onSortChange?: (orderBy: string, order: BCTableOrder) => void;
}
