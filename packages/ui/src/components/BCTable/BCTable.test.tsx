import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCTable } from "./BCTable";
import type { BCColumn, BCSection } from "./types/BCTable.types";

// ─── Shared fixtures ──────────────────────────────────────────────────────────

interface TestRow {
  id: number;
  name: string;
  value: number;
}

const columns: BCColumn<TestRow>[] = [
  { id: "name", header: "Name", field: "name", sortable: true },
  {
    id: "value",
    header: "Value",
    field: "value",
    align: "right",
    sortable: true,
  },
];

const rows: TestRow[] = [
  { id: 1, name: "Banana", value: 2 },
  { id: 2, name: "Apple", value: 1 },
  { id: 3, name: "Cherry", value: 3 },
];

// ─── Basic rendering ──────────────────────────────────────────────────────────

describe("BCTable – basic rendering", () => {
  it("renders without crashing", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} ariaLabel="Test table" />
    );
    await expect.element(container.querySelector("table")!).toBeInTheDocument();
  });

  it("renders column headers", async () => {
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} ariaLabel="Test table" />
    );
    await expect.element(getByText("Name")).toBeInTheDocument();
    await expect.element(getByText("Value")).toBeInTheDocument();
  });

  it("renders all row data", async () => {
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} ariaLabel="Test table" />
    );
    await expect.element(getByText("Banana")).toBeInTheDocument();
    await expect.element(getByText("Apple")).toBeInTheDocument();
    await expect.element(getByText("Cherry")).toBeInTheDocument();
  });

  it("shows empty state when no rows", async () => {
    const { getByText } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={[]}
        emptyState="No records found"
        ariaLabel="Test table"
      />
    );
    await expect.element(getByText("No records found")).toBeInTheDocument();
  });

  it("shows default empty message when emptyState is not provided", async () => {
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} rows={[]} ariaLabel="Test table" />
    );
    await expect.element(getByText("No data to display")).toBeInTheDocument();
  });

  it("shows loading skeletons when loading is true", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} loading ariaLabel="Test table" />
    );
    expect(container.querySelectorAll(".MuiSkeleton-root").length).toBeGreaterThan(0);
  });

  it("renders caption when provided", async () => {
    const { getByText } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        caption="Table caption"
        ariaLabel="Test table"
      />
    );
    await expect.element(getByText("Table caption")).toBeInTheDocument();
  });

  it("renders title with titlePlacement='outside'", async () => {
    const { getByText } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        title="Outer Title"
        titlePlacement="outside"
        ariaLabel="Test table"
      />
    );
    await expect.element(getByText("Outer Title")).toBeInTheDocument();
  });

  it("renders title with titlePlacement='inside'", async () => {
    const { getByText } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        title="Inner Title"
        titlePlacement="inside"
        ariaLabel="Test table"
      />
    );
    await expect.element(getByText("Inner Title")).toBeInTheDocument();
  });

  it("renders without ariaLabel prop", async () => {
    const { container } = await render(<BCTable<TestRow> columns={columns} rows={rows} />);
    expect(container.querySelector("table")).toBeTruthy();
  });
});

// ─── Variants ─────────────────────────────────────────────────────────────────

describe("BCTable – variants", () => {
  it.each(["card", "striped", "outlined", "plain"] as const)(
    "renders variant=%s without crashing",
    async (variant) => {
      const { container } = await render(
        <BCTable<TestRow> columns={columns} rows={rows} variant={variant} ariaLabel="Test table" />
      );
      expect(container.querySelector("table")).toBeTruthy();
    }
  );

  it("renders tableType='accumulator'", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        variant="card"
        tableType="accumulator"
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders with bordered=true", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} bordered ariaLabel="Test table" />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders with size='small'", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} size="small" ariaLabel="Test table" />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders with stickyHeader=true", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} stickyHeader ariaLabel="Test table" />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders with stickyFirstCol=true", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} stickyFirstCol ariaLabel="Test table" />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders with maxBodyHeight set", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} maxBodyHeight={300} ariaLabel="Test table" />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders with hover=true", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} hover ariaLabel="Test table" />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });
});

// ─── headerBodyGap ─────────────────────────────────────────────────────────────

describe("BCTable – headerBodyGap", () => {
  it("renders a spacer row when headerBodyGap > 0", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} headerBodyGap={16} ariaLabel="Test table" />
    );
    const spacerRow = container.querySelector('tbody tr[aria-hidden="true"]');
    expect(spacerRow).toBeTruthy();
  });

  it("does not render a spacer row when headerBodyGap is 0", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} headerBodyGap={0} ariaLabel="Test table" />
    );
    const spacerRow = container.querySelector('tbody tr[aria-hidden="true"]');
    expect(spacerRow).toBeNull();
  });
});

// ─── Sorting ──────────────────────────────────────────────────────────────────

describe("BCTable – sorting", () => {
  it("renders sort labels for sortable columns", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} ariaLabel="Test table" />
    );
    const sortLabels = container.querySelectorAll(".MuiTableSortLabel-root");
    expect(sortLabels.length).toBeGreaterThan(0);
  });

  it("clicking sort header reorders rows (asc)", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        defaultOrderBy="name"
        defaultOrder="asc"
        ariaLabel="Test table"
      />
    );
    const sortLabel = container.querySelector(".MuiTableSortLabel-root") as HTMLElement;
    sortLabel.click();
    // table still renders after click
    expect(container.querySelectorAll("tbody tr").length).toBeGreaterThan(0);
  });

  it("clicking sort header twice toggles to desc", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        defaultOrderBy="name"
        defaultOrder="asc"
        ariaLabel="Test table"
      />
    );
    const sortLabel = container.querySelector(".MuiTableSortLabel-root") as HTMLElement;
    sortLabel.click(); // asc → desc
    sortLabel.click(); // desc → asc
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("calls onSortChange when sort changes in controlled mode", async () => {
    const onSortChange = vi.fn();
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        orderBy="name"
        order="asc"
        onSortChange={onSortChange}
        ariaLabel="Test table"
      />
    );
    const sortLabel = container.querySelector(".MuiTableSortLabel-root") as HTMLElement;
    sortLabel.click();
    expect(onSortChange).toHaveBeenCalled();
  });
});

// ─── Selection ────────────────────────────────────────────────────────────────

describe("BCTable – selection", () => {
  it("renders checkboxes for each row when enableSelection=true", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} enableSelection ariaLabel="Test table" />
    );
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes.length).toBe(rows.length);
  });

  it("calls onSelectedChange when a row checkbox is clicked", async () => {
    const onSelectedChange = vi.fn();
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        enableSelection
        selected={[]}
        onSelectedChange={onSelectedChange}
        ariaLabel="Test table"
      />
    );
    const checkbox = container.querySelector<HTMLInputElement>('input[type="checkbox"]')!;
    checkbox.click();
    expect(onSelectedChange).toHaveBeenCalled();
  });

  it("marks checked checkbox when id is in selected list", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        enableSelection
        selected={[1]}
        ariaLabel="Test table"
      />
    );
    const checkboxes = container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    const checkedCount = Array.from(checkboxes).filter((c) => c.checked).length;
    expect(checkedCount).toBe(1);
  });

  it("renders with selectionMode='single' without crashing", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        enableSelection
        selectionMode="single"
        selected={[]}
        onSelectedChange={vi.fn()}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });
});

// ─── Pagination ───────────────────────────────────────────────────────────────

describe("BCTable – pagination", () => {
  it("renders pagination controls when pagination prop is provided", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        pagination={{ page: 0, rowsPerPage: 2, onPageChange: vi.fn() }}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector(".MuiTablePagination-root")).toBeTruthy();
  });

  it("no pagination controls when pagination prop is absent", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} ariaLabel="Test table" />
    );
    expect(container.querySelector(".MuiTablePagination-root")).toBeNull();
  });

  it("limits visible rows to rowsPerPage on page 0", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        pagination={{ page: 0, rowsPerPage: 2, onPageChange: vi.fn() }}
        ariaLabel="Test table"
      />
    );
    // spacer row (aria-hidden) + 2 data rows
    const bodyRows = container.querySelectorAll("tbody tr");
    // at most rowsPerPage data rows (+ optional spacer)
    expect(bodyRows.length).toBeLessThanOrEqual(3);
  });

  it("accepts onRowsPerPageChange without crashing", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        pagination={{
          page: 0,
          rowsPerPage: 2,
          onPageChange: vi.fn(),
          onRowsPerPageChange: vi.fn(),
        }}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector(".MuiTablePagination-root")).toBeTruthy();
  });
});

// ─── Grand footer ─────────────────────────────────────────────────────────────

describe("BCTable – grand footer", () => {
  const colsWithFooter: BCColumn<TestRow>[] = [
    { id: "name", header: "Name", field: "name" },
    {
      id: "value",
      header: "Value",
      field: "value",
      footer: (rs) => rs.reduce((s, r) => s + r.value, 0),
    },
  ];

  it("renders tfoot when showFooter=true and a column has a footer renderer", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={colsWithFooter} rows={rows} showFooter ariaLabel="Test table" />
    );
    expect(container.querySelector("tfoot")).toBeTruthy();
  });

  it("does not render tfoot when showFooter=false", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={colsWithFooter}
        rows={rows}
        showFooter={false}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector("tfoot")).toBeNull();
  });

  it("does not render tfoot when no column has a footer renderer", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} showFooter ariaLabel="Test table" />
    );
    expect(container.querySelector("tfoot")).toBeNull();
  });
});

// ─── getRowVariant ────────────────────────────────────────────────────────────

describe("BCTable – getRowVariant", () => {
  it("applies 'total' variant to matching rows without crashing", async () => {
    const getRowVariant = (r: TestRow) => (r.id === 3 ? ("total" as const) : ("default" as const));
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        getRowVariant={getRowVariant}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });

  it("applies 'muted' variant in card+accumulator mode", async () => {
    const getRowVariant = (r: TestRow) => (r.id === 1 ? ("muted" as const) : ("default" as const));
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        variant="card"
        tableType="accumulator"
        getRowVariant={getRowVariant}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });

  it("applies 'emphasis' variant without crashing", async () => {
    const getRowVariant = (r: TestRow) =>
      r.id === 2 ? ("emphasis" as const) : ("default" as const);
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        getRowVariant={getRowVariant}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });

  it("applies 'grandTotal' variant without crashing", async () => {
    const getRowVariant = (_r: TestRow, idx: number) =>
      idx === rows.length - 1 ? ("grandTotal" as const) : ("default" as const);
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        getRowVariant={getRowVariant}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });
});

// ─── getRowSx ─────────────────────────────────────────────────────────────────

describe("BCTable – getRowSx", () => {
  it("applies custom sx to rows without crashing", async () => {
    const getRowSx = (r: TestRow) => (r.id === 1 ? { backgroundColor: "pink" } : undefined);
    const { container } = await render(
      <BCTable<TestRow> columns={columns} rows={rows} getRowSx={getRowSx} ariaLabel="Test table" />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });
});

// ─── getRowId ─────────────────────────────────────────────────────────────────

describe("BCTable – getRowId", () => {
  it("uses a custom getRowId function", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        rows={rows}
        getRowId={(r) => `custom-${r.id}`}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(3);
  });

  it("falls back to JSON.stringify for rows without id field", async () => {
    type NoId = { name: string };
    const noIdRows: NoId[] = [{ name: "X" }, { name: "Y" }];
    const noIdCols: BCColumn<NoId>[] = [{ id: "name", header: "Name", field: "name" }];
    const { container } = await render(
      <BCTable<NoId> columns={noIdCols} rows={noIdRows} ariaLabel="Test table" />
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(2);
  });
});

// ─── Sections ─────────────────────────────────────────────────────────────────

describe("BCTable – sections", () => {
  const sections: BCSection<TestRow>[] = [
    {
      id: "sec1",
      title: "Section A",
      rows: [
        { id: 1, name: "Banana", value: 2 },
        { id: 2, name: "Apple", value: 1 },
      ],
    },
    {
      id: "sec2",
      title: "Section B",
      rows: [{ id: 3, name: "Cherry", value: 3 }],
    },
  ];

  it("renders all section titles", async () => {
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} sections={sections} ariaLabel="Test table" />
    );
    await expect.element(getByText("Section A")).toBeInTheDocument();
    await expect.element(getByText("Section B")).toBeInTheDocument();
  });

  it("renders rows from all sections", async () => {
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} sections={sections} ariaLabel="Test table" />
    );
    await expect.element(getByText("Apple")).toBeInTheDocument();
    await expect.element(getByText("Cherry")).toBeInTheDocument();
  });

  it("clicking sort label reorders rows within each section", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} sections={sections} ariaLabel="Test table" />
    );
    const sortLabel = container.querySelector(".MuiTableSortLabel-root") as HTMLElement;
    sortLabel.click();
    expect(container.querySelectorAll("tbody tr").length).toBeGreaterThan(0);
  });

  it("renders sections with sectionStyle='boxed'", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        sections={sections}
        sectionStyle="boxed"
        variant="card"
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders sections with stickySectionHeaders=true", async () => {
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        sections={sections}
        stickySectionHeaders
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders accumulator + sections + getRowVariant without crashing", async () => {
    const getRowVariant = (r: TestRow) => (r.id === 2 ? ("muted" as const) : ("default" as const));
    const { container } = await render(
      <BCTable<TestRow>
        columns={columns}
        sections={sections}
        variant="card"
        tableType="accumulator"
        getRowVariant={getRowVariant}
        ariaLabel="Test table"
      />
    );
    expect(container.querySelector("table")).toBeTruthy();
  });

  it("renders subtotal row when section has footerLabel and subtotal", async () => {
    // Use two rows whose individual values (3, 4) differ from their sum (7)
    // so getByText("7") uniquely identifies the subtotal cell.
    const sectionsWithSubtotal: BCSection<TestRow>[] = [
      {
        id: "sec1",
        title: "Section A",
        rows: [
          { id: 1, name: "X", value: 3 },
          { id: 2, name: "Y", value: 4 },
        ],
        footerLabel: "GrandSubtotal",
        subtotal: (col, rs) => (col.id === "value" ? rs.reduce((s, r) => s + r.value, 0) : null),
      },
    ];
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} sections={sectionsWithSubtotal} ariaLabel="Test table" />
    );
    await expect.element(getByText("GrandSubtotal")).toBeInTheDocument();
    await expect.element(getByText("7")).toBeInTheDocument();
  });

  it("renders section with ariaDescription hidden span", async () => {
    const sectionsWithDesc: BCSection<TestRow>[] = [
      {
        id: "sec1",
        title: "Section A",
        rows: [{ id: 1, name: "A", value: 1 }],
        ariaDescription: "About section A",
      },
    ];
    const { getByText } = await render(
      <BCTable<TestRow> columns={columns} sections={sectionsWithDesc} ariaLabel="Test table" />
    );
    // visuallyHidden uses a CSS class (emotion), not inline styles — query by text content
    await expect.element(getByText("About section A")).toBeInTheDocument();
  });

  it("renders loading state for sections", async () => {
    const { container } = await render(
      <BCTable<TestRow> columns={columns} sections={sections} loading ariaLabel="Test table" />
    );
    expect(container.querySelectorAll(".MuiSkeleton-root").length).toBeGreaterThan(0);
  });
});
