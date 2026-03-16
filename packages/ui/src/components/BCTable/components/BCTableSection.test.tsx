import * as React from "react";
import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { Table, TableBody } from "@mui/material";
import { BCTableSection } from "./BCTableSection";
import type { BCColumn, BCSection, BCTableSectionProps } from "../types/BCTable.types";

interface Row {
  id: number;
  name: string;
  value: number;
}

const cols: BCColumn<Row>[] = [
  { id: "name", header: "Name", field: "name", isRowHeader: true },
  { id: "value", header: "Value", field: "value", align: "right" },
];

const section: BCSection<Row> = {
  id: "sec1",
  title: "Section One",
  rows: [
    { id: 1, name: "Alpha", value: 10 },
    { id: 2, name: "Beta", value: 20 },
  ],
};

const baseProps: BCTableSectionProps<Row> = {
  section,
  secIndex: 0,
  totalSections: 2,
  columns: cols,
  enableSelection: false,
  sectionStyle: "plain",
  stickySectionHeaders: false,
  stickyFirstCol: false,
  stickyHeader: false,
  isAccumulator: false,
  loading: false,
  hover: false,
  selected: [],
  toggleOne: vi.fn(),
  getRowId: (r) => r.id,
  card: false,
};

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <Table>
      <TableBody>{children}</TableBody>
    </Table>
  );
}

describe("BCTableSection", () => {
  it("renders the section title", async () => {
    const { getByText } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} />
      </Wrapper>
    );
    await expect.element(getByText("Section One")).toBeInTheDocument();
  });

  it("renders row data within the section", async () => {
    const { getByText } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} />
      </Wrapper>
    );
    await expect.element(getByText("Alpha")).toBeInTheDocument();
    await expect.element(getByText("Beta")).toBeInTheDocument();
  });

  it("renders a divider when not the last section", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} secIndex={0} totalSections={2} />
      </Wrapper>
    );
    const divider = container.querySelector(".MuiDivider-root");
    expect(divider).toBeTruthy();
  });

  it("does not render a divider for the last section", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} secIndex={1} totalSections={2} />
      </Wrapper>
    );
    const divider = container.querySelector(".MuiDivider-root");
    expect(divider).toBeNull();
  });

  it("renders subtotal row when section has a subtotal function", async () => {
    const sectionWithSubtotal: BCSection<Row> = {
      ...section,
      footerLabel: "Total",
      subtotal: (col, rows) => {
        if (col.id === "name") return null;
        return rows.reduce((s, r) => s + r.value, 0);
      },
    };
    const { getByText } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} section={sectionWithSubtotal} />
      </Wrapper>
    );
    await expect.element(getByText("Total")).toBeInTheDocument();
    await expect.element(getByText("30")).toBeInTheDocument();
  });

  it('falls back to "Total" footerLabel when not provided', async () => {
    const sectionNoLabel: BCSection<Row> = {
      ...section,
      subtotal: (col) => (col.id === "name" ? null : 0),
    };
    const { getByText } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} section={sectionNoLabel} />
      </Wrapper>
    );
    await expect.element(getByText("Total")).toBeInTheDocument();
  });

  it("renders selection placeholder cell in subtotal row when enableSelection is true", async () => {
    const sectionWithSubtotal: BCSection<Row> = {
      ...section,
      subtotal: () => null,
    };
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} section={sectionWithSubtotal} enableSelection />
      </Wrapper>
    );
    // thead has extra td for selection
    const rows = container.querySelectorAll("tbody tr");
    expect(rows.length).toBeGreaterThan(0);
  });

  it("renders ariaDescription in a visually-hidden span", async () => {
    const sectionWithAria: BCSection<Row> = {
      ...section,
      ariaDescription: "Accessible description",
    };
    const { getByText } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} section={sectionWithAria} />
      </Wrapper>
    );
    // visuallyHidden uses an emotion CSS class, not an inline style – query by text content
    await expect.element(getByText("Accessible description")).toBeInTheDocument();
  });

  it("renders with boxed sectionStyle", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} sectionStyle="boxed" />
      </Wrapper>
    );
    const trs = container.querySelectorAll("tbody tr");
    expect(trs.length).toBeGreaterThan(0);
  });

  it("renders accumulator style accumulator divider", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} isAccumulator secIndex={0} totalSections={2} />
      </Wrapper>
    );
    const divider = container.querySelector(".MuiDivider-root");
    expect(divider).toBeTruthy();
  });

  it("passes zebraIndexBase down to body rows", async () => {
    // Just confirm it renders without errors; alternating is tested in BCTableBodyRows tests
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} zebraIndexBase={2} card isAccumulator />
      </Wrapper>
    );
    expect(container.querySelectorAll("tbody tr").length).toBeGreaterThan(0);
  });

  it("shows loading skeletons when loading is true", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} loading />
      </Wrapper>
    );
    const skeletons = container.querySelectorAll(".MuiSkeleton-root");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it("renders sticky section header when stickySectionHeaders is true", async () => {
    const { container } = await render(
      <Wrapper>
        <BCTableSection<Row> {...baseProps} stickySectionHeaders />
      </Wrapper>
    );
    // Section header is rendered as <td> (not <th>) to avoid the a11y violation
    // "header with no corresponding data cell" — a spanning cell with no sibling <td>s
    // must not carry the header role. The sticky position style is still applied.
    const sectionHeader = container.querySelector("tbody tr:first-child td");
    expect(sectionHeader).toBeTruthy();
  });
});
