# BCTable

A flexible, accessible data table component for displaying tabular data with rich layout and interaction support. Built on MUI `Table` primitives, it adds sorting, row selection, section grouping, pagination, row variants, and financial accumulator layouts — all with full WCAG 2.1 keyboard and screen-reader support.

---

## Table of Contents

- [Import](#import)
- [Quick Start](#quick-start)
- [Features](#features)
- [Props](#props)
  - [BCTableProps](#bctableprops)
  - [BCColumn](#bccolumn)
  - [BCSection](#bcsection)
  - [BCPagination](#bcpagination)
  - [BCTableRowVariant](#bctablerowvariant)
- [Architecture](#architecture)
  - [File Structure](#file-structure)
  - [Hooks](#hooks)
  - [Sub-components](#sub-components)
  - [Styles](#styles)
- [Usage Examples](#usage-examples)
  - [Basic Table](#basic-table)
  - [Card Variant with Row Variants](#card-variant-with-row-variants)
  - [Sortable Columns](#sortable-columns)
  - [Row Selection](#row-selection)
  - [Controlled Pagination](#controlled-pagination)
  - [Sections with Subtotals](#sections-with-subtotals)
  - [Accumulator Layout](#accumulator-layout)
  - [Grand Footer](#grand-footer)
- [Accessibility](#accessibility)
- [Theming & Tokens](#theming--tokens)

---

## Import

```tsx
import { BCTable, BCColumn, BCSection, BCPagination, BCTableRowVariant } from "@components/BCTable";
```

---

## Quick Start

```tsx
interface Person {
  name: string;
  email: string;
}

const columns: BCColumn<Person>[] = [
  { id: "name", header: "Name", field: "name", isRowHeader: true, sortable: true },
  { id: "email", header: "Email", field: "email" },
];

const rows: Person[] = [
  { name: "Alice Smith", email: "alice@example.com" },
  { name: "Bob Jones", email: "bob@example.com" },
];

<BCTable columns={columns} rows={rows} ariaLabel="Team members" variant="plain" hover />;
```

---

## Features

| Feature                | Description                                                                   |
| ---------------------- | ----------------------------------------------------------------------------- |
| **Variants**           | `plain`, `outlined`, `striped`, `card` visual styles                          |
| **Sorting**            | Column-level sort with accessible direction labels and dual-chevron icon      |
| **Row Selection**      | Checkbox multi-select or single-select with controlled/uncontrolled modes     |
| **Sections**           | Grouped rows with section headers, subtotal rows, boxed borders, and dividers |
| **Row Variants**       | Per-row semantic colours — `muted`, `emphasis`, `total`, `grandTotal`         |
| **Pinned Rows**        | `total` / `grandTotal` rows stay at the bottom after sorting                  |
| **Sticky Headers**     | Sticky column headers and/or sticky first column                              |
| **Pagination**         | Built-in pagination with configurable rows-per-page                           |
| **Loading State**      | Skeleton placeholders while data loads                                        |
| **Empty State**        | Configurable empty-state message or node                                      |
| **Grand Footer**       | Cross-table footer row for grand totals via column `footer` callbacks         |
| **Accumulator Layout** | Card mode with physical-position zebra striping for financial tables          |
| **Accessibility**      | ARIA labels, `aria-sort`, `aria-describedby`, `th scope` attributes           |

---

## Props

### BCTableProps

`BCTable<T>` is a generic component. All props below belong to `BCTableProps<T>`.

#### Data

| Prop          | Type                      | Default                     | Description                                                                                                                                                                            |
| ------------- | ------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `columns`     | `readonly BCColumn<T>[]`  | **required**                | Column definitions                                                                                                                                                                     |
| `rows`        | `readonly T[]`            | —                           | Flat row data. Mutually exclusive with `sections`.                                                                                                                                     |
| `sections`    | `readonly BCSection<T>[]` | —                           | Grouped row data. Mutually exclusive with `rows`.                                                                                                                                      |
| `getRowId`    | `(row: T) => BCId`        | `r.id ?? JSON.stringify(r)` | Callback returning a unique row identifier. Defaults to `r.id` when present, otherwise `JSON.stringify(r)`. Provide this prop whenever rows lack an `id` field to avoid unstable keys. |
| `getRowLabel` | `(row: T) => string`      | —                           | Accessible label for the row (used in selection)                                                                                                                                       |

#### Display

| Prop             | Type                                           | Default     | Description                                                                                    |
| ---------------- | ---------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------- |
| `variant`        | `"plain" \| "outlined" \| "striped" \| "card"` | `"card"`    | Visual style of the table                                                                      |
| `size`           | `"medium" \| "small" \| "dense"`               | `"medium"`  | Row density / cell padding                                                                     |
| `hover`          | `boolean`                                      | `false`     | Highlight rows on mouse hover                                                                  |
| `bordered`       | `boolean`                                      | `false`     | Bottom border on every cell                                                                    |
| `title`          | `React.ReactNode`                              | —           | Table title. When `variant="card"` and `titlePlacement="inside"`, displayed in the card header |
| `titlePlacement` | `"inside" \| "outside"`                        | `"inside"`  | Render title inside the card surface or above it                                               |
| `caption`        | `React.ReactNode`                              | —           | Visible `<caption>` element inside the table                                                   |
| `stickyHeader`   | `boolean`                                      | `false`     | Pin column header row to the top of the scroll container                                       |
| `stickyFirstCol` | `boolean`                                      | `false`     | Pin the first column to the left edge while scrolling horizontally                             |
| `maxBodyHeight`  | `number \| string`                             | —           | CSS value capping the scrollable body height (e.g. `"400px"`)                                  |
| `headerBodyGap`  | `number`                                       | —           | Extra gap in pixels between the column header and the first data row                           |
| `tableType`      | `"default" \| "accumulator"`                   | `"default"` | `"accumulator"` removes nth-of-type zebra striping for financial accumulator layouts           |
| `sx`             | `any`                                          | —           | MUI `sx` prop forwarded to the outer `Paper` container                                         |

#### Sections

| Prop                   | Type                 | Default   | Description                                                |
| ---------------------- | -------------------- | --------- | ---------------------------------------------------------- |
| `sectionStyle`         | `"plain" \| "boxed"` | `"plain"` | Boxed wraps each section body in a rounded border          |
| `stickySectionHeaders` | `boolean`            | `false`   | Pin section header rows to the top of the scroll container |

#### Sorting

| Prop             | Type                                             | Default | Description                                              |
| ---------------- | ------------------------------------------------ | ------- | -------------------------------------------------------- |
| `defaultOrderBy` | `string`                                         | —       | Initial sort column id (uncontrolled)                    |
| `defaultOrder`   | `BCTableOrder`                                   | `"asc"` | Initial sort direction (uncontrolled)                    |
| `orderBy`        | `string`                                         | —       | Controlled sort column id                                |
| `order`          | `BCTableOrder`                                   | —       | Controlled sort direction                                |
| `onSortChange`   | `(orderBy: string, order: BCTableOrder) => void` | —       | Fires when the user changes the sort column or direction |

#### Selection

| Prop               | Type                             | Default      | Description                            |
| ------------------ | -------------------------------- | ------------ | -------------------------------------- |
| `enableSelection`  | `boolean`                        | `false`      | Show checkbox column for row selection |
| `selectionMode`    | `"single" \| "multiple"`         | `"multiple"` | Single or multi-row selection          |
| `selected`         | `readonly BCId[]`                | —            | Controlled selected row ids            |
| `onSelectedChange` | `(ids: readonly BCId[]) => void` | —            | Fires when selection changes           |

#### Pagination

| Prop         | Type           | Default | Description                                          |
| ------------ | -------------- | ------- | ---------------------------------------------------- |
| `pagination` | `BCPagination` | —       | Pagination configuration. Omit to remove the footer. |

#### Loading & Empty State

| Prop         | Type              | Default                | Description                                           |
| ------------ | ----------------- | ---------------------- | ----------------------------------------------------- |
| `loading`    | `boolean`         | `false`                | Show skeleton placeholders instead of row data        |
| `emptyState` | `React.ReactNode` | `"No data to display"` | Content shown when rows is empty and loading is false |

#### Row Customisation

| Prop            | Type                                                                      | Default | Description                                          |
| --------------- | ------------------------------------------------------------------------- | ------- | ---------------------------------------------------- |
| `getRowVariant` | `(row: T, rowIndex: number, section?: BCSection<T>) => BCTableRowVariant` | —       | Assigns a visual variant to individual rows          |
| `getRowSx`      | `(row: T, rowIndex: number, section?: BCSection<T>) => any`               | —       | Applies custom MUI `sx` overrides to individual rows |

#### Grand Footer

| Prop         | Type      | Default | Description                                                                                |
| ------------ | --------- | ------- | ------------------------------------------------------------------------------------------ |
| `showFooter` | `boolean` | `false` | Render a `<tfoot>` grand-total row. Requires at least one column with a `footer` callback. |

#### Accessibility

| Prop        | Type     | Default | Description                                |
| ----------- | -------- | ------- | ------------------------------------------ |
| `ariaLabel` | `string` | —       | Accessible label for the `<table>` element |

---

### BCColumn

Defines a single table column.

```ts
type BCColumn<T> = {
  id: string; // Unique identifier
  header: React.ReactNode; // Header cell content
  headerAriaLabel?: string; // Accessible name when header is visually empty or icon-only
  field?: keyof T; // Field accessor (if no custom cell)
  cell?: (row: T, col: BCColumn<T>, rowIndex: number) => React.ReactNode; // Custom cell renderer
  footer?: (rows: readonly T[]) => React.ReactNode; // Grand footer cell renderer
  align?: "left" | "center" | "right" | "justify" | "inherit"; // Cell text alignment
  isRowHeader?: boolean; // Render as <th scope="row">
  sortable?: boolean; // Enable sort for this column
  sticky?: boolean; // Horizontally pinned column
  width?: number | string; // Fixed column width
  headerProps?: Record<string, any>; // Extra props on the <th>
  cellProps?: Record<string, any>; // Extra props on each <td>
};
```

**Notes:**

- Either `field` or `cell` should be supplied. If neither is provided, the cell renders empty.
- `isRowHeader` makes the first-column cell a `<th scope="row">` for screen readers. If no column explicitly sets `isRowHeader: true`, the first column is automatically treated as a row header.
- When `variant="card"`, all columns are sortable by default (even without `sortable: true`).

---

### BCSection

Defines a group of rows, used when `sections` prop is supplied instead of `rows`.

```ts
type BCSection<T> = {
  id: string; // Unique section identifier
  title: React.ReactNode; // Section header label
  ariaDescription?: string; // Visually hidden a11y description
  rows: readonly T[]; // Row data for this section
  footerLabel?: React.ReactNode; // Label in first cell of subtotal row (default: "Total")
  subtotal?: (col: BCColumn<T>, rows: readonly T[]) => React.ReactNode; // Per-column subtotal value
};
```

When `subtotal` is provided, a subtotal row is rendered at the bottom of the section, styled with the `"total"` row variant.

---

### BCPagination

Controls the pagination footer.

```ts
type BCPagination = {
  page: number; // Zero-based current page index
  rowsPerPage: number; // Number of rows per page
  rowsPerPageOptions?: number[]; // Options for rows-per-page selector (default: [5, 10, 25, 50])
  onPageChange: (page: number) => void; // Called when the user navigates pages
  onRowsPerPageChange?: (rows: number) => void; // Called when the user changes rows per page
};
```

---

### BCTableRowVariant

```ts
type BCTableRowVariant = "default" | "muted" | "emphasis" | "total" | "grandTotal";
```

| Variant        | Appearance                                                                                                 |
| -------------- | ---------------------------------------------------------------------------------------------------------- |
| `"default"`    | No special styling                                                                                         |
| `"muted"`      | Subtle `action.hover` background                                                                           |
| `"emphasis"`   | Warning-tinted background + `fontWeight: 600`                                                              |
| `"total"`      | Custom total background (token `table.row.total.background.color`, fallback `#FAF8F2`) + `fontWeight: 600` |
| `"grandTotal"` | Primary-tinted background + `fontWeight: 700`                                                              |

**Pinning:** Rows with variant `"total"` or `"grandTotal"` are moved to the bottom of their sort group when the table is sorted, preserving their semantic position.

---

## Architecture

### File Structure

```
BCTable/
├── BCTable.tsx                        # Main component — composes hooks & sub-components
├── index.ts                           # Public exports
├── README.md                          # This file
├── types/
│   └── BCTable.types.ts               # All TypeScript types and interfaces
├── styles/
│   └── BCTable.styles.ts              # sx style generator functions
├── hooks/
│   ├── useBCTableSort.ts              # Sort state management
│   ├── useBCTableSelection.ts         # Row selection state management
│   └── useBCTableRows.ts             # Row sorting, pinning, and pagination logic
├── components/
│   ├── BCTableHead.tsx                # Column header row with sort controls
│   ├── BCTableBodyRows.tsx            # Body rows (data, skeleton, empty state)
│   ├── BCTableSection.tsx             # Section rows with header and subtotal
│   ├── BCTableGrandFooter.tsx         # Grand footer tfoot row
│   └── SortDualChevron.tsx            # SVG dual-chevron sort indicator
└── BCTable.stories.tsx                # Storybook stories
```

---

### Hooks

#### `useBCTableSort`

Manages column sort state. Supports both controlled (via `orderByProp` / `orderProp`) and uncontrolled (via `defaultOrderBy` / `defaultOrder`) patterns.

```ts
const { orderBy, order, handleRequestSort } = useBCTableSort<T>({
  defaultOrderBy?: string,
  defaultOrder?: BCTableOrder,          // default "asc"
  orderByProp?: string,                 // controlled
  orderProp?: BCTableOrder,             // controlled
  onSortChange?: (orderBy, order) => void,
});
```

Clicking a sortable column toggles `"asc"` ↔ `"desc"`. Non-sortable columns are ignored.

---

#### `useBCTableSelection`

Manages selected row IDs. Supports controlled (via `selectedProp`) and uncontrolled patterns.

```ts
const { selected, toggleOne } = useBCTableSelection({
  selectedProp?: readonly BCId[],       // controlled
  onSelectedChange?: (ids) => void,
  selectionMode?: "single" | "multiple",
});
```

`toggleOne(id)` adds the id to the set (multiple mode) or sets it as the sole selected id (single mode). Clicking the same id again deselects it.

---

#### `useBCTableRows`

Handles all data transformation: sorting rows, pinning total/grandTotal rows, per-section independent sort, and pagination slicing.

```ts
const { visibleRows, pagedRows, hasSections, sortedSections } = useBCTableRows<T>({
  rows,
  sections,
  columns,
  orderBy,
  order,
  pagination,
  getRowVariant,
});
```

- `visibleRows` — all rows after sorting (full list, pre-pagination)
- `pagedRows` — current page slice of `visibleRows`
- `hasSections` — `true` when `sections` prop is in use
- `sortedSections` — sections array with each section's rows independently sorted

Sorting is stable — rows with equal values maintain their original relative order. Total/grandTotal rows are always moved to the bottom of their sort group.

---

### Sub-components

| Component            | Responsibility                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `BCTableHead`        | Renders `<thead>` with sort labels, dual-chevron icons, and accessible `aria-sort` attributes                                  |
| `BCTableBodyRows`    | Renders data rows, skeleton loading rows, and the empty-state row                                                              |
| `BCTableSection`     | Renders a section group: sticky header row, body rows via `BCTableBodyRows`, optional subtotal row, and inter-section dividers |
| `BCTableGrandFooter` | Renders `<tfoot>` grand-total row using `col.footer()` callbacks                                                               |
| `SortDualChevron`    | SVG icon showing up/down chevrons; active direction is highlighted in blue                                                     |

---

### Styles

Three exported functions in `BCTable.styles.ts` build all `sx` objects:

| Function                               | Purpose                                                                   |
| -------------------------------------- | ------------------------------------------------------------------------- |
| `rowVariantSx(variant)`                | Per-row variant styling (background colour, font weight)                  |
| `sectionBoxRowSx({ isFirst, isLast })` | Boxed section border — rounded corners on first and last rows             |
| `buildTableSx(opts)`                   | Master table-level sx combining card/striped/bordered/sticky/dense styles |

`buildTableSx` accepts:

```ts
interface BuildTableSxOpts {
  card: boolean;
  isAccumulator: boolean;
  hasRowSx: boolean;
  variant: string;
  bordered: boolean;
  stickyFirstCol: boolean;
  isDense: boolean;
}
```

---

## Usage Examples

### Basic Table

```tsx
<BCTable columns={columns} rows={rows} ariaLabel="Products" variant="outlined" hover bordered />
```

---

### Card Variant with Row Variants

```tsx
<BCTable
  columns={columns}
  rows={rows}
  ariaLabel="Patient pay details"
  variant="card"
  size="small"
  titlePlacement="outside"
  title="Patient pay details"
  headerBodyGap={13}
  getRowVariant={(row) => (row.name === "Patient pay" ? "total" : "default")}
  sx={{ overflow: "visible" }}
/>
```

---

### Sortable Columns

```tsx
// Mark individual columns as sortable:
const columns: BCColumn<Product>[] = [
  { id: "name", header: "Name", field: "name", sortable: true },
  { id: "price", header: "Price", field: "price", sortable: true, align: "right" },
];

// Uncontrolled (component manages state):
<BCTable columns={columns} rows={rows} defaultOrderBy="name" ariaLabel="Products" />

// Controlled:
<BCTable
  columns={columns}
  rows={rows}
  orderBy={orderBy}
  order={order}
  onSortChange={(col, dir) => { setOrderBy(col); setOrder(dir); }}
  ariaLabel="Products"
/>
```

---

### Row Selection

```tsx
const [selected, setSelected] = useState<BCId[]>([]);

<BCTable
  columns={columns}
  rows={rows}
  ariaLabel="Selectable table"
  enableSelection
  selectionMode="multiple"
  selected={selected}
  onSelectedChange={(ids) => setSelected([...ids])}
/>;
```

---

### Controlled Pagination

```tsx
const [page, setPage] = useState(0);
const [rowsPerPage, setRowsPerPage] = useState(10);

<BCTable
  columns={columns}
  rows={rows}
  ariaLabel="Paginated table"
  pagination={{
    page,
    rowsPerPage,
    rowsPerPageOptions: [5, 10, 25],
    onPageChange: setPage,
    onRowsPerPageChange: setRowsPerPage,
  }}
/>;
```

---

### Sections with Subtotals

```tsx
const sections: BCSection<CostRow>[] = [
  {
    id: "deductible",
    title: "Deductible",
    rows: deductibleRows,
    footerLabel: "Total",
    subtotal: (col, rows) => {
      if (col.id === "label") return null;
      return rows.reduce((sum, r) => sum + r[col.id as keyof CostRow], 0).toFixed(2);
    },
  },
  {
    id: "gap",
    title: "Coverage Gap",
    rows: gapRows,
    footerLabel: "Total",
    subtotal: (col, rows) => {
      if (col.id === "label") return null;
      return rows.reduce((sum, r) => sum + r[col.id as keyof CostRow], 0).toFixed(2);
    },
  },
];

<BCTable
  columns={columns}
  sections={sections}
  ariaLabel="Cost breakdown"
  variant="card"
  sectionStyle="boxed"
  size="small"
/>;
```

---

### Accumulator Layout

Use `tableType="accumulator"` when rendering financial accumulation tables to suppress nth-of-type zebra striping (which would be incorrect for a table where only physical row position matters, not logical row group):

```tsx
<BCTable
  columns={columns}
  sections={accSections}
  ariaLabel="Brand discount accumulation"
  variant="card"
  tableType="accumulator"
  sectionStyle="boxed"
  titlePlacement="outside"
  title="Brand discount TP/DS accumulation"
  headerBodyGap={13}
  getRowVariant={(row) => (row.label === "Prior balance" ? "muted" : "default")}
/>
```

---

### Grand Footer

Define a `footer` callback on columns that should appear in the `<tfoot>` row:

```tsx
const columns: BCColumn<SalesRow>[] = [
  { id: "name", header: "Product", field: "name" },
  {
    id: "revenue",
    header: "Revenue",
    field: "revenue",
    align: "right",
    footer: (rows) => `$${rows.reduce((s, r) => s + r.revenue, 0).toFixed(2)}`,
  },
];

<BCTable columns={columns} rows={rows} ariaLabel="Sales summary" showFooter />;
```

---

## Accessibility

BCTable is designed to meet WCAG 2.1 AA/AAA criteria:

| Concern              | Implementation                                                                                                                                                                                                                                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Table identification | `ariaLabel` → `aria-label` on `<table>`                                                                                                                                                                                                                                                                                  |
| Column headers       | `<th scope="col">` for all header cells                                                                                                                                                                                                                                                                                  |
| Row headers          | `<th scope="row">` for `isRowHeader` column (or first column if none specified)                                                                                                                                                                                                                                          |
| Sort state           | `aria-sort="ascending"` / `aria-sort="descending"` on sorted column header                                                                                                                                                                                                                                               |
| Sort direction label | Visually-hidden span inside sorted header: `"sorted ascending"` / `"sorted descending"`                                                                                                                                                                                                                                  |
| Section description  | `ariaDescription` on `BCSection` → visually-hidden `<span>` associated via `aria-describedby`                                                                                                                                                                                                                            |
| Section header rows  | Section titles are rendered as `<td>` (not `<th>`) to avoid the "header with no corresponding data cell" violation — a row containing only a full-spanning cell cannot use `<th scope="row">` since there are no sibling `<td>` cells. The inner `<Typography>` uses `role="heading" aria-level={3}` for screen readers. |
| Empty column headers | Use `headerAriaLabel` on `BCColumn` when `header` is visually empty (e.g. `header: ""`). The `<th>` gets `aria-label`, the sort button gets `aria-label`, and a visually-hidden span ensures AT reads the label.                                                                                                         |
| Keyboard navigation  | Sort headers are focusable and activatable via `Enter`/`Space`                                                                                                                                                                                                                                                           |
| Loading state        | Skeleton rows maintain table structure without exposing raw loading text                                                                                                                                                                                                                                                 |

### Handling visually empty column headers

When a column intentionally has no visible header text (e.g. a row-label column in a financial table), always supply `headerAriaLabel`:

```tsx
const columns: BCColumn<AccRow>[] = [
  {
    id: "label",
    header: "", // visually empty
    field: "label",
    isRowHeader: true,
    headerAriaLabel: "Category", // required for a11y
  },
  { id: "troop", header: "TrOOP", field: "troop", align: "right" },
];
```

Without `headerAriaLabel`:

- The `<th>` has no visible text → **"Make sure table header cells have visible text"** violation
- The sort button (card variant sorts all columns by default) has no accessible name → **"Every ARIA button needs a label"** violation

---

## Theming & Tokens

BCTable reads from the MUI theme and from the design token JSON (`optum-v2.json`).

### Token: `table.row.total.background.color`

The `"total"` row variant reads `theme.tokens?.table?.row?.total?.background?.color` with `#FAF8F2` as the fallback. This token is defined in:

```
packages/ui/src/themes/tokens/optum-v2.json
```

```json
{
  "table": {
    "row": {
      "total": {
        "background": {
          "color": "#FAF8F2"
        }
      }
    }
  }
}
```

To override for a custom theme, set `tokens.table.row.total.background.color` in your `ThemeOptions`.

### Theme-driven colours

All other variant colours (`muted`, `emphasis`, `grandTotal`) use MUI `theme.palette` values:

| Variant              | Colour source                                                       |
| -------------------- | ------------------------------------------------------------------- |
| `muted`              | `theme.palette.action.hover` (or `theme.vars.palette.action.hover`) |
| `emphasis`           | `alpha(theme.palette.warning.main, 0.08)`                           |
| `grandTotal`         | `alpha(theme.palette.primary.main, 0.08)`                           |
| Striped rows         | `theme.palette.action.hover`                                        |
| Sort icon (active)   | `#0C55B8`                                                           |
| Sort icon (inactive) | `#CBCCCD`                                                           |
