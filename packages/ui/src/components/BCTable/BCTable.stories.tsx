import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCTable, BCColumn, BCSection, BCTableRowVariant } from "./index";

interface SampleRow {
  name: string;
  email: string;
}

const sampleColumns: BCColumn<SampleRow>[] = [
  { id: "name", header: "Name", field: "name", isRowHeader: true },
  { id: "email", header: "Email", field: "email" },
];

const sampleRows: SampleRow[] = [
  { name: "Alice Smith", email: "alice@example.com" },
  { name: "Bob Jones", email: "bob@example.com" },
  { name: "Carol White", email: "carol@example.com" },
  { name: "David Brown", email: "david@example.com" },
  { name: "Eva Green", email: "eva@example.com" },
];

const meta = {
  title: "Components/BCTable",
  component: BCTable,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `

A flexible, accessible data table component for displaying tabular data with rich layout and interaction support.

## Features

- **Variants**: Plain, outlined, striped, and card (alternating-row) visual styles
- **Sorting**: Column-level sortable headers with accessible direction labels
- **Row Selection**: Checkbox-based multi-select with controlled/uncontrolled modes
- **Sections**: Grouped rows with optional boxed borders, section titles, subtotals, and footer labels
- **Row Variants**: Per-row visual states — \`muted\`, \`emphasis\`, \`total\`, \`grandTotal\`
- **Sticky Support**: Sticky column headers and sticky first column
- **Pagination**: Built-in pagination with configurable rows-per-page options
- **Loading State**: Skeleton placeholder while data loads
- **Empty State**: Configurable empty-state message or node
- **Accumulator Layout**: Card-style layout optimised for financial accumulation tables
- **Accessibility**: Full ARIA labels, \`aria-sort\`, \`aria-describedby\`, and keyboard navigation (WCAG 2.1)

## Use Cases

- Benefits summary and patient pay detail tables
- Financial accumulation / brand-discount breakdowns (boxed sections + subtotals)
- Plan comparison with sortable columns
- Administrative data grids with row selection and pagination
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    columns: {
      description:
        "Column definitions — each entry describes id, header label, field accessor, alignment, sort behaviour, and optional cell renderers",
      control: { type: "object" },
    },
    rows: {
      description: "Flat array of row data objects (mutually exclusive with `sections`)",
      control: { type: "object" },
    },
    sections: {
      description:
        "Grouped row data with optional section title, subtotal row, and footer label (mutually exclusive with `rows`)",
      control: { type: "object" },
    },
    loading: {
      description: "Show skeleton loading placeholders instead of row data",
      control: { type: "boolean" },
    },
    variant: {
      description: "Visual style of the table — `card` enables alternating-row highlighting",
      control: { type: "select" },
      options: ["plain", "outlined", "striped", "card"],
    },
    size: {
      description: "Row density — `dense` reduces cell padding further than `small`",
      control: { type: "select" },
      options: ["small", "medium", "dense"],
    },
    hover: {
      description: "Highlight rows on mouse hover",
      control: { type: "boolean" },
    },
    bordered: {
      description: "Draw a bottom border on every cell",
      control: { type: "boolean" },
    },
    sectionStyle: {
      description:
        "Visual treatment of section bodies — `boxed` wraps each section in a rounded border",
      control: { type: "select" },
      options: ["plain", "boxed"],
    },
    stickySectionHeaders: {
      description: "Pin section header rows to the top of the scroll container",
      control: { type: "boolean" },
    },
    stickyHeader: {
      description: "Pin column header row(s) to the top of the scroll container",
      control: { type: "boolean" },
    },
    stickyFirstCol: {
      description: "Pin the first column to the left edge while scrolling horizontally",
      control: { type: "boolean" },
    },
    titlePlacement: {
      description: "Render the table title inside the card surface or above it",
      control: { type: "inline-radio" },
      options: ["inside", "outside"],
    },
    headerBodyGap: {
      description: "Extra gap in pixels between the column header row and the first data row",
      control: { type: "number", min: 0, step: 1 },
    },
    tableType: {
      description:
        "Set to `accumulator` to apply accumulator-optimised card styles (removes nth-of-type zebra striping)",
      control: { type: "select" },
      options: ["default", "accumulator"],
    },
    maxBodyHeight: {
      description:
        "CSS value capping the scrollable body height (e.g. `400px`). When set, a vertical scrollbar appears.",
      control: { type: "text" },
    },
    emptyState: {
      description: "Content rendered when `rows` is empty and `loading` is false",
      control: { type: "text" },
    },
    ariaLabel: {
      description:
        "Accessible label for the `<table>` element (required for screen-reader identification)",
      control: { type: "text" },
    },
    getRowVariant: {
      description:
        "Callback `(row) => BCTableRowVariant` that assigns a visual variant to individual rows",
      control: false,
    },
    onSelectedChange: {
      description: "Callback fired with the array of selected row ids when selection changes",
      control: false,
    },
    pagination: {
      description: "Pagination configuration object. Omit to remove the pagination footer.",
      control: { type: "object" },
    },
    sx: {
      description: "MUI `sx` prop passed to the outer `Paper` container",
      control: { type: "object" },
    },
  },
} satisfies Meta<typeof BCTable>;
export default meta;

type Story = StoryObj<typeof meta>;

/**
 * Default table showing basic column/row rendering.
 * Use the Controls panel below to toggle variant, size, hover, bordered, and other props live.
 */
export const Default: Story = {
  args: {
    columns: sampleColumns as BCColumn<unknown>[],
    rows: sampleRows as unknown[],
    ariaLabel: "Employee table",
    variant: "plain",
    hover: true,
    size: "medium",
    bordered: false,
  },
  render: (args) => <BCTable {...args} />,
};

/**
 * Demonstrates the skeleton loading state shown while data is being fetched.
 * The `headerBodyGap` prop adds spacing between the header row and the loading placeholders.
 */
export const Loading: Story = {
  args: {
    columns: sampleColumns as BCColumn<unknown>[],
    rows: [],
    loading: true,
    ariaLabel: "Loading table",
    headerBodyGap: 13,
  },
  render: (args) => <BCTable {...args} />,
};

/**
 * Renders the configured empty-state message when `rows` is an empty array and `loading` is false.
 */
export const Empty: Story = {
  args: {
    columns: sampleColumns as BCColumn<unknown>[],
    rows: [],
    emptyState: "No records found",
    ariaLabel: "Empty table",
    title: "Empty state example",
    titlePlacement: "outside",
  },
  render: (args) => <BCTable {...args} />,
};

/**
 * Alternating row background via the `variant="striped"` prop.
 * Use the Controls panel to switch between plain, outlined, striped, and card variants.
 */
export const Striped: Story = {
  args: {
    columns: sampleColumns as BCColumn<unknown>[],
    rows: sampleRows as unknown[],
    ariaLabel: "Striped table",
    variant: "striped",
    hover: true,
    size: "medium",
  },
  render: (args) => <BCTable {...args} />,
};

/* ---------------- Screenshot-like variants ---------------- */

type PayRow = { name: string; calc: string | number; approved: string | number };

const payColumns: BCColumn<PayRow>[] = [
  { id: "name", header: "Name", field: "name", isRowHeader: true },
  { id: "calc", header: "Cal / Pre", field: "calc", align: "right" },
  { id: "approved", header: "Approved", field: "approved", align: "right" },
];

const payRows: PayRow[] = [
  { name: "Copay", calc: "100.00", approved: "15.00" },
  { name: "Flat copay", calc: "0.00", approved: "0.50" },
  { name: "% Copay", calc: "0.00", approved: "0.00" },
  { name: "Deductible", calc: "0.00", approved: "0.00" },
  { name: "Over cap", calc: "0.00", approved: "0.00" },
  { name: "Product select", calc: "0.00", approved: "0.00" },
  { name: "Processor fee", calc: "0.00", approved: "0.00" },
  { name: "Network select", calc: "0.00", approved: "0.00" },
  { name: "Coverage gap", calc: "1000.00", approved: "00.00" },
  { name: "Health plan", calc: "1000.00", approved: "00.00" },
  { name: "Tax", calc: "1000.00", approved: "00.00" },
  { name: "Adjustment", calc: "1000.00", approved: "00.00" },
  { name: "Patient pay", calc: "0.00", approved: "15.50" },
];

/**
 * Patient pay details breakdown with a `total` row variant and title placed outside the card.
 * The 13 px `headerBodyGap` matches the design-spec spacing between the column header and first data row.
 */
export const PatientPayDetails: Story = {
  args: {
    title: "Patient pay details",
    titlePlacement: "outside",
    headerBodyGap: 13,
    ariaLabel: "Patient pay details",
    columns: payColumns as BCColumn<unknown>[],
    rows: payRows as unknown[],
    variant: "card",
    size: "small",
    hover: false,

    // KEY: disable sticky, remove height clamp, show all rows
    stickyHeader: false,
    maxBodyHeight: undefined, // or just omit this prop
    pagination: undefined, // remove TablePagination

    getRowVariant: (row: any) =>
      row.name === "Patient pay" ? ("total" as BCTableRowVariant) : "default",

    sx: { overflow: "visible" },
  },
  render: (args) => <BCTable {...args} />,
};

/* ---- Brand discount accumulation (boxed sections + subtotal rows) ---- */

type AccRow = { label: string; troop: number; drug: number; other: number };

const accColumns: BCColumn<AccRow>[] = [
  { id: "label", header: "", field: "label", isRowHeader: true, headerAriaLabel: "Category" },
  { id: "troop", header: "TrOOP", field: "troop", align: "right" },
  { id: "drug", header: "Drug spend", field: "drug", align: "right" },
  { id: "other", header: "Other", field: "other", align: "right" },
];

const mkRows = (prior: [number, number, number], claim: [number, number, number]): AccRow[] => [
  { label: "Prior balance", troop: prior[0], drug: prior[1], other: prior[2] },
  { label: "Claim", troop: claim[0], drug: claim[1], other: claim[2] },
];
const sum = (rows: readonly AccRow[], key: keyof AccRow) =>
  rows.reduce((a, r) => a + (Number(r[key]) || 0), 0);

const accSections: BCSection<AccRow>[] = [
  {
    id: "deductible",
    title: "Deductible",
    rows: mkRows([1000, 25.0, 0], [0, 0, 0]),
    footerLabel: "Total",
    subtotal: (col, rows) => {
      if (col.id === "label") return null;
      const key = col.id as keyof AccRow;
      return sum(rows, key).toLocaleString(undefined, { minimumFractionDigits: 2 });
    },
  },
  {
    id: "initial",
    title: "Initial Coverage",
    rows: mkRows([0, 0.5, 0.5], [0, 0, 0]),
    footerLabel: "Total",
    subtotal: (col, rows) => {
      if (col.id === "label") return null;
      const key = col.id as keyof AccRow;
      return sum(rows, key).toLocaleString(undefined, { minimumFractionDigits: 2 });
    },
  },
  {
    id: "gap",
    title: "Coverage Gap",
    rows: mkRows([0, 0.0, 0.0], [0, 0, 0]),
    footerLabel: "Total",
    subtotal: (col, rows) => {
      if (col.id === "label") return null;
      const key = col.id as keyof AccRow;
      return sum(rows, key).toLocaleString(undefined, { minimumFractionDigits: 2 });
    },
  },
  {
    id: "catastrophic",
    title: "Catastrophic",
    rows: mkRows([0, 0.5, 0.5], [0, 0, 0]),
    footerLabel: "Grand total",
    subtotal: (col, rows) => {
      if (col.id === "label") return null;
      const key = col.id as keyof AccRow;
      return sum(rows, key).toLocaleString(undefined, { minimumFractionDigits: 2 });
    },
  },
];

/**
 * Financial accumulation table with boxed sections, per-section subtotal rows, and a grand total footer.
 * Uses `tableType="accumulator"` to suppress alternating zebra-stripe colouring inside card sections.
 * Each section computes its own subtotal via the `subtotal` callback on `BCSection`.
 */
export const BrandDiscountAccumulation: Story = {
  args: {
    title: "Brand discount TP/DS accumulation",
    titlePlacement: "outside",
    tableType: "accumulator",
    headerBodyGap: 13,
    ariaLabel: "Brand discount TP/DS accumulation",
    columns: accColumns as BCColumn<unknown>[],
    sections: accSections as unknown as BCSection<unknown>[],
    variant: "card",
    sectionStyle: "boxed",
    size: "small",
    hover: false,
    stickyFirstCol: false,
    getRowVariant: (row: any) =>
      row.label === "Prior balance" ? ("muted" as BCTableRowVariant) : "default",
  },
  render: (args) => <BCTable {...args} />,
};
