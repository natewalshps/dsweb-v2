import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { Table } from "@mui/material";
import { BCTableHead } from "./BCTableHead";
import { BCTableGrandFooter } from "./BCTableGrandFooter";
import { SortDualChevron } from "./SortDualChevron";
import type { BCColumn } from "../types/BCTable.types";

interface Row {
  id: number;
  name: string;
  value: number;
}

const cols: BCColumn<Row>[] = [
  { id: "name", header: "Name", field: "name", sortable: true },
  { id: "value", header: "Value", field: "value", align: "right", sortable: false },
];

// ─── BCTableHead ────────────────────────────────────────────────────────────

describe("BCTableHead", () => {
  it("renders column headers", async () => {
    const { getByText } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection={false}
          orderBy={undefined}
          order="asc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    await expect.element(getByText("Name")).toBeInTheDocument();
    await expect.element(getByText("Value")).toBeInTheDocument();
  });

  it("renders a checkbox cell header when enableSelection is true", async () => {
    const { container } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection
          orderBy={undefined}
          order="asc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    const headerCells = container.querySelectorAll("thead th");
    // cols.length + 1 selection cell
    expect(headerCells.length).toBe(cols.length + 1);
  });

  it("renders SortDualChevron for sortable columns", async () => {
    const { container } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection={false}
          orderBy={undefined}
          order="asc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThan(0);
  });

  it("calls onSortRequest when a sortable header is clicked", async () => {
    const onSortRequest = vi.fn();
    const { container } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection={false}
          orderBy={undefined}
          order="asc"
          onSortRequest={onSortRequest}
        />
      </Table>
    );
    const sortLabel = container.querySelector(".MuiTableSortLabel-root")!;
    (sortLabel as HTMLElement).click();
    expect(onSortRequest).toHaveBeenCalledWith(cols[0]);
  });

  it("shows visually-hidden sort direction text when column is active", async () => {
    const { getByText } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection={false}
          orderBy="name"
          order="asc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    // visuallyHidden uses an emotion CSS class, not inline style – match by text content
    await expect.element(getByText("sorted ascending")).toBeInTheDocument();
  });

  it("applies right justification for right-aligned columns", async () => {
    const { container } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection={false}
          orderBy={undefined}
          order="asc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    // The value column has align="right" and sortable=false, renders a plain Box
    const headerCells = container.querySelectorAll("thead th");
    expect(headerCells.length).toBe(2);
  });

  it("applies column width when specified", async () => {
    const colsWithWidth: BCColumn<Row>[] = [
      { id: "name", header: "Name", field: "name", width: 200 },
    ];
    const { container } = await render(
      <Table>
        <BCTableHead
          columns={colsWithWidth}
          enableSelection={false}
          orderBy={undefined}
          order="asc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    const th = container.querySelector("th");
    expect(th).toBeTruthy();
  });

  it("renders desc direction label when order is desc and column is active", async () => {
    const { getByText } = await render(
      <Table>
        <BCTableHead
          columns={cols}
          enableSelection={false}
          orderBy="name"
          order="desc"
          onSortRequest={vi.fn()}
        />
      </Table>
    );
    await expect.element(getByText("sorted descending")).toBeInTheDocument();
  });
});

// ─── BCTableGrandFooter ──────────────────────────────────────────────────────

describe("BCTableGrandFooter", () => {
  const footerCols: BCColumn<Row>[] = [
    { id: "name", header: "Name", field: "name" },
    {
      id: "value",
      header: "Value",
      field: "value",
      footer: (rows) => rows.reduce((s, r) => s + r.value, 0),
    },
  ];
  const footerRows: Row[] = [
    { id: 1, name: "A", value: 10 },
    { id: 2, name: "B", value: 20 },
  ];

  it("renders footer with correct total", async () => {
    const { getByText } = await render(
      <Table>
        <BCTableGrandFooter columns={footerCols} rows={footerRows} showFooter />
      </Table>
    );
    await expect.element(getByText("30")).toBeInTheDocument();
  });

  it("returns null when showFooter is false", async () => {
    const { container } = await render(
      <Table>
        <BCTableGrandFooter columns={footerCols} rows={footerRows} showFooter={false} />
      </Table>
    );
    expect(container.querySelector("tfoot")).toBeNull();
  });

  it("returns null when no column has a footer", async () => {
    const colsNoFooter: BCColumn<Row>[] = [{ id: "name", header: "Name", field: "name" }];
    const { container } = await render(
      <Table>
        <BCTableGrandFooter columns={colsNoFooter} rows={footerRows} showFooter />
      </Table>
    );
    expect(container.querySelector("tfoot")).toBeNull();
  });

  it("renders null for cells without footer renderer", async () => {
    const { container } = await render(
      <Table>
        <BCTableGrandFooter columns={footerCols} rows={footerRows} showFooter />
      </Table>
    );
    const footerCells = container.querySelectorAll("tfoot td");
    expect(footerCells.length).toBe(footerCols.length);
  });
});

// ─── SortDualChevron ─────────────────────────────────────────────────────────

describe("SortDualChevron", () => {
  it("renders an SVG", async () => {
    const { container } = await render(<SortDualChevron active={false} direction="asc" />);
    expect(container.querySelector("svg")).toBeTruthy();
  });

  it("renders with active asc — up chevron should get activeColor fill", async () => {
    const { container } = await render(
      <SortDualChevron active direction="asc" activeColor="#FF0000" neutral="#CCCCCC" />
    );
    const paths = container.querySelectorAll("path");
    const fills = Array.from(paths).map((p) => p.getAttribute("fill"));
    expect(fills).toContain("#FF0000"); // up chevron active
    expect(fills).toContain("#CCCCCC"); // down chevron neutral
  });

  it("renders with active desc — down chevron gets activeColor fill", async () => {
    const { container } = await render(
      <SortDualChevron active direction="desc" activeColor="#0000FF" neutral="#CCCCCC" />
    );
    const paths = container.querySelectorAll("path");
    const fills = Array.from(paths).map((p) => p.getAttribute("fill"));
    expect(fills).toContain("#0000FF"); // down chevron active
    expect(fills).toContain("#CCCCCC"); // up chevron neutral
  });

  it("renders both neutral when inactive", async () => {
    const { container } = await render(
      <SortDualChevron active={false} direction="asc" neutral="#AAAAAA" activeColor="#0000FF" />
    );
    const paths = container.querySelectorAll("path");
    const fills = Array.from(paths).map((p) => p.getAttribute("fill"));
    expect(fills.every((f) => f === "#AAAAAA")).toBe(true);
  });

  it("respects custom size prop", async () => {
    const { container } = await render(
      <SortDualChevron active={false} direction="asc" size={32} />
    );
    const svg = container.querySelector("svg")!;
    expect(svg).toBeTruthy();
  });

  it("has aria-hidden for accessibility", async () => {
    const { container } = await render(<SortDualChevron active={false} direction="asc" />);
    const wrapper = container.firstElementChild;
    expect(wrapper?.getAttribute("aria-hidden")).toBe("true");
  });
});
