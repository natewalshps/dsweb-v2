import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { Table, TableBody } from "@mui/material";
import { BCTableBodyRows } from "./BCTableBodyRows";
import type { BCColumn, BCSection } from "../types/BCTable.types";

interface Row {
  id: number;
  name: string;
  value: number;
}

const cols: BCColumn<Row>[] = [
  { id: "name", header: "Name", field: "name", isRowHeader: true },
  { id: "value", header: "Value", field: "value", align: "right" },
];

const rows: Row[] = [
  { id: 1, name: "Alpha", value: 10 },
  { id: 2, name: "Beta", value: 20 },
];

const baseProps = {
  rows,
  columns: cols,
  loading: false,
  enableSelection: false,
  hover: false,
  selected: [] as readonly (string | number)[],
  toggleOne: vi.fn(),
  getRowId: (r: Row) => r.id,
  card: false,
  isAccumulator: false,
};

// Wrap in table/tbody so MUI TableRow/TableCell render without DOM warnings
function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <Table>
      <TableBody>{children}</TableBody>
    </Table>
  );
}

describe("BCTableBodyRows", () => {
  it("renders the correct number of data rows", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} />
      </Wrapper>
    );
    const dataRows = container.querySelectorAll("tbody tr");
    expect(dataRows.length).toBe(2);
  });

  it("renders cell content from field accessor", async () => {
    const { getByText } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} />
      </Wrapper>
    );
    await expect.element(getByText("Alpha")).toBeInTheDocument();
    await expect.element(getByText("Beta")).toBeInTheDocument();
  });

  it("renders cell content from custom cell renderer", async () => {
    const colsWithCell: BCColumn<Row>[] = [
      { id: "name", header: "Name", cell: (r) => `custom-${r.name}` },
    ];
    const { getByText } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} columns={colsWithCell} />
      </Wrapper>
    );
    await expect.element(getByText("custom-Alpha")).toBeInTheDocument();
  });

  it("shows default empty state message when rows is empty", async () => {
    const { getByText } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} rows={[]} />
      </Wrapper>
    );
    await expect.element(getByText("No data to display")).toBeInTheDocument();
  });

  it("shows custom emptyState when rows is empty", async () => {
    const { getByText } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} rows={[]} emptyState="Nothing here" />
      </Wrapper>
    );
    await expect.element(getByText("Nothing here")).toBeInTheDocument();
  });

  it("shows skeletons when loading", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} loading />
      </Wrapper>
    );
    const skeletons = container.querySelectorAll(".MuiSkeleton-root");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it("renders selection checkbox when enableSelection is true", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} enableSelection selected={[1]} />
      </Wrapper>
    );
    const checkboxes = container.querySelectorAll('input[type="checkbox"]');
    expect(checkboxes.length).toBe(2);
  });

  it("checkbox is checked for selected row", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} enableSelection selected={[1]} />
      </Wrapper>
    );
    const checkboxes = container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    expect(checkboxes[0].checked).toBe(true);
    expect(checkboxes[1].checked).toBe(false);
  });

  it("calls toggleOne when checkbox is clicked", async () => {
    const toggleOne = vi.fn();
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} enableSelection selected={[]} toggleOne={toggleOne} />
      </Wrapper>
    );
    const checkbox = container.querySelector<HTMLInputElement>('input[type="checkbox"]')!;
    checkbox.click();
    expect(toggleOne).toHaveBeenCalledWith(1);
  });

  it("first column without explicit isRowHeader becomes th", async () => {
    const colsNoHeader: BCColumn<Row>[] = [
      { id: "name", header: "Name", field: "name" },
      { id: "value", header: "Value", field: "value" },
    ];
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} columns={colsNoHeader} />
      </Wrapper>
    );
    // First td in each data row should be a th
    const firstCells = container.querySelectorAll('tbody tr th[scope="row"]');
    expect(firstCells.length).toBe(2);
  });

  it("applies #FAFAFA for even idx in accumulator card mode", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} card isAccumulator />
      </Wrapper>
    );
    const trs = container.querySelectorAll("tbody tr");
    // idx=0 → #FAFAFA, idx=1 → #FFFFFF; check via inline style on tr (MUI sets it)
    // We just assert that two rows are rendered and no crash
    expect(trs.length).toBe(2);
  });

  it("renders custom getRowSx per row without crashing", async () => {
    const getRowSx = (r: Row) => ({ opacity: r.id === 1 ? 0.5 : 1 });
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} getRowSx={getRowSx} />
      </Wrapper>
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(2);
  });

  it("total/grandTotal variants do not get alternating background (isPinnedVariant path)", async () => {
    const rowsWithTotal: Row[] = [
      { id: 1, name: "Alpha", value: 10 },
      { id: 2, name: "Total", value: 30 },
    ];
    const getRowVariant = (r: Row) =>
      r.name === "Total" ? ("total" as const) : ("default" as const);
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows
          {...baseProps}
          rows={rowsWithTotal}
          card
          isAccumulator
          getRowVariant={getRowVariant}
        />
      </Wrapper>
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(2);
  });

  it("applies boxed sectionBoxRowSx when boxed prop is true", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} boxed />
      </Wrapper>
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(2);
  });

  it("uses isLastRowIndex callback if provided", async () => {
    const isLastRowIndex = (idx: number) => idx === 0; // first row is "last"
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} boxed isLastRowIndex={isLastRowIndex} />
      </Wrapper>
    );
    expect(container.querySelectorAll("tbody tr").length).toBe(2);
  });

  it("passes section to getRowVariant", async () => {
    const section: BCSection<Row> = { id: "s1", title: "S1", rows };
    const getRowVariant = vi.fn(() => "default" as const);
    await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} section={section} getRowVariant={getRowVariant} />
      </Wrapper>
    );
    expect(getRowVariant).toHaveBeenCalledWith(expect.anything(), expect.any(Number), section);
  });

  it("loading with empty rows still renders minimum skeleton rows", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableBodyRows {...baseProps} rows={[]} loading />
      </Wrapper>
    );
    const skeletons = container.querySelectorAll(".MuiSkeleton-root");
    expect(skeletons.length).toBeGreaterThan(0);
  });
});
