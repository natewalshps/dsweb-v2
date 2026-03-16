import { describe, it, expect, vi } from "vitest";
import { act } from "react";
import { renderHook } from "vitest-browser-react";
import { useBCTableSelection } from "./useBCTableSelection";
import { useBCTableSort } from "./useBCTableSort";
import { useBCTableRows } from "./useBCTableRows";
import type { BCColumn, BCSection } from "../types/BCTable.types";

// ─── useBCTableSelection ────────────────────────────────────────────────────

describe("useBCTableSelection", () => {
  it("starts with empty internal selection", async () => {
    const { result } = await renderHook(() => useBCTableSelection({}));
    expect(result.current.selected).toEqual([]);
  });

  it("multiple mode: toggles an item on then off", async () => {
    const { result } = await renderHook(() => useBCTableSelection({ selectionMode: "multiple" }));
    await act(async () => {
      result.current.toggleOne(1);
    });
    expect(result.current.selected).toContain(1);
    await act(async () => {
      result.current.toggleOne(1);
    });
    expect(result.current.selected).not.toContain(1);
  });

  it("multiple mode: can select multiple items", async () => {
    const { result } = await renderHook(() => useBCTableSelection({ selectionMode: "multiple" }));
    await act(async () => {
      result.current.toggleOne(1);
    });
    await act(async () => {
      result.current.toggleOne(2);
    });
    expect(result.current.selected).toContain(1);
    expect(result.current.selected).toContain(2);
  });

  it("single mode: selecting a new item deselects the previous", async () => {
    const { result } = await renderHook(() => useBCTableSelection({ selectionMode: "single" }));
    await act(async () => {
      result.current.toggleOne(1);
    });
    await act(async () => {
      result.current.toggleOne(2);
    });
    expect(result.current.selected).toEqual([2]);
  });

  it("single mode: toggling the same item deselects it", async () => {
    const { result } = await renderHook(() => useBCTableSelection({ selectionMode: "single" }));
    await act(async () => {
      result.current.toggleOne(1);
    });
    await act(async () => {
      result.current.toggleOne(1);
    });
    expect(result.current.selected).toEqual([]);
  });

  it("calls onSelectedChange instead of setting internal state when provided", async () => {
    const onSelectedChange = vi.fn();
    const { result } = await renderHook(() =>
      useBCTableSelection({ onSelectedChange, selectionMode: "multiple" })
    );
    await act(async () => {
      result.current.toggleOne(1);
    });
    expect(onSelectedChange).toHaveBeenCalledWith([1]);
  });

  it("uses selectedProp when provided (controlled mode)", async () => {
    const { result } = await renderHook(() =>
      useBCTableSelection({ selectedProp: [42], selectionMode: "multiple" })
    );
    expect(result.current.selected).toEqual([42]);
  });
});

// ─── useBCTableSort ─────────────────────────────────────────────────────────

interface SortRow {
  id: number;
  name: string;
}

const sortCols: BCColumn<SortRow>[] = [
  { id: "id", header: "ID", field: "id", sortable: true },
  { id: "name", header: "Name", field: "name", sortable: true },
];

describe("useBCTableSort", () => {
  it("defaults to no orderBy and asc order", async () => {
    const { result } = await renderHook(() => useBCTableSort<SortRow>({ defaultOrder: "asc" }));
    expect(result.current.orderBy).toBeUndefined();
    expect(result.current.order).toBe("asc");
  });

  it("uses defaultOrderBy when provided", async () => {
    const { result } = await renderHook(() =>
      useBCTableSort<SortRow>({ defaultOrderBy: "name", defaultOrder: "asc" })
    );
    expect(result.current.orderBy).toBe("name");
  });

  it("handleRequestSort toggles asc→desc on same column", async () => {
    const { result } = await renderHook(() =>
      useBCTableSort<SortRow>({ defaultOrderBy: "id", defaultOrder: "asc" })
    );
    await act(async () => {
      result.current.handleRequestSort(sortCols[0]);
    });
    expect(result.current.order).toBe("desc");
  });

  it("handleRequestSort resets to asc when switching to a different column", async () => {
    const { result } = await renderHook(() =>
      useBCTableSort<SortRow>({ defaultOrderBy: "id", defaultOrder: "desc" })
    );
    await act(async () => {
      result.current.handleRequestSort(sortCols[1]);
    }); // switch to 'name'
    expect(result.current.orderBy).toBe("name");
    expect(result.current.order).toBe("asc");
  });

  it("handleRequestSort does nothing for non-sortable columns", async () => {
    const nonSortable: BCColumn<SortRow> = { id: "id", header: "ID", sortable: false };
    const { result } = await renderHook(() =>
      useBCTableSort<SortRow>({ defaultOrderBy: "name", defaultOrder: "asc" })
    );
    await act(async () => {
      result.current.handleRequestSort(nonSortable);
    });
    expect(result.current.orderBy).toBe("name"); // unchanged
  });

  it("calls onSortChange callback when provided", async () => {
    const onSortChange = vi.fn();
    const { result } = await renderHook(() =>
      useBCTableSort<SortRow>({ defaultOrder: "asc", onSortChange })
    );
    await act(async () => {
      result.current.handleRequestSort(sortCols[0]);
    });
    expect(onSortChange).toHaveBeenCalledWith("id", "asc");
  });

  it("uses orderByProp/orderProp when provided (controlled)", async () => {
    const { result } = await renderHook(() =>
      useBCTableSort<SortRow>({ orderByProp: "name", orderProp: "desc" })
    );
    expect(result.current.orderBy).toBe("name");
    expect(result.current.order).toBe("desc");
  });
});

// ─── useBCTableRows ──────────────────────────────────────────────────────────

interface TableRow {
  id: number;
  name: string;
  value: number;
}

const cols: BCColumn<TableRow>[] = [
  { id: "name", header: "Name", field: "name" },
  { id: "value", header: "Value", field: "value" },
];

const rows: TableRow[] = [
  { id: 1, name: "Banana", value: 2 },
  { id: 2, name: "Apple", value: 1 },
  { id: 3, name: "Cherry", value: 3 },
];

describe("useBCTableRows – flat rows", () => {
  it("returns all rows with no orderBy", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows, columns: cols, orderBy: undefined, order: "asc" })
    );
    expect(result.current.visibleRows).toHaveLength(3);
    expect(result.current.hasSections).toBe(false);
  });

  it("sorts ascending by field", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows, columns: cols, orderBy: "value", order: "asc" })
    );
    expect(result.current.visibleRows[0].value).toBe(1);
    expect(result.current.visibleRows[2].value).toBe(3);
  });

  it("sorts descending by field", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows, columns: cols, orderBy: "value", order: "desc" })
    );
    expect(result.current.visibleRows[0].value).toBe(3);
  });

  it("sorts rows when orderBy matches a column id with a field", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows, columns: cols, orderBy: "name", order: "asc" })
    );
    expect(result.current.visibleRows[0].name).toBe("Apple");
  });

  it("pins total/grandTotal rows to bottom when getRowVariant is provided", async () => {
    const rowsWithTotal: TableRow[] = [
      { id: 1, name: "B", value: 2 },
      { id: 2, name: "A", value: 1 },
      { id: 3, name: "Total", value: 99 },
    ];
    const getRowVariant = (r: TableRow) =>
      r.name === "Total" ? ("total" as const) : ("default" as const);
    const { result } = await renderHook(() =>
      useBCTableRows({
        rows: rowsWithTotal,
        columns: cols,
        orderBy: "value",
        order: "asc",
        getRowVariant,
      })
    );
    const visible = result.current.visibleRows;
    expect(visible[visible.length - 1].name).toBe("Total");
  });

  it("applies pagination: page 0", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({
        rows,
        columns: cols,
        orderBy: undefined,
        order: "asc",
        pagination: { page: 0, rowsPerPage: 2, onPageChange: vi.fn() },
      })
    );
    expect(result.current.pagedRows).toHaveLength(2);
  });

  it("applies pagination: page 1 returns remainder", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({
        rows,
        columns: cols,
        orderBy: undefined,
        order: "asc",
        pagination: { page: 1, rowsPerPage: 2, onPageChange: vi.fn() },
      })
    );
    expect(result.current.pagedRows).toHaveLength(1);
  });
});

describe("useBCTableRows – sections", () => {
  const sections: BCSection<TableRow>[] = [
    { id: "sec1", title: "Section 1", rows: [rows[0], rows[1]] },
    { id: "sec2", title: "Section 2", rows: [rows[2]] },
  ];

  it("detects hasSections=true", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows: [], sections, columns: cols, orderBy: undefined, order: "asc" })
    );
    expect(result.current.hasSections).toBe(true);
  });

  it("returns the original sections reference when no orderBy", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows: [], sections, columns: cols, orderBy: undefined, order: "asc" })
    );
    expect(result.current.sortedSections).toBe(sections);
  });

  it("sorts rows within each section independently", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows: [], sections, columns: cols, orderBy: "value", order: "asc" })
    );
    const sec1 = result.current.sortedSections![0];
    expect(sec1.rows[0].value).toBe(1);
    expect(sec1.rows[1].value).toBe(2);
  });

  it("pins total rows to bottom within each section", async () => {
    const sectionsWithTotal: BCSection<TableRow>[] = [
      {
        id: "sec1",
        title: "Section 1",
        rows: [
          { id: 1, name: "B", value: 2 },
          { id: 2, name: "Total", value: 99 },
          { id: 3, name: "A", value: 1 },
        ],
      },
    ];
    const getRowVariant = (r: TableRow) =>
      r.name === "Total" ? ("total" as const) : ("default" as const);
    const { result } = await renderHook(() =>
      useBCTableRows({
        rows: [],
        sections: sectionsWithTotal,
        columns: cols,
        orderBy: "value",
        order: "asc",
        getRowVariant,
      })
    );
    const sorted = result.current.sortedSections![0].rows;
    expect(sorted[sorted.length - 1].name).toBe("Total");
  });

  it("sortedSections is undefined when no sections prop", async () => {
    const { result } = await renderHook(() =>
      useBCTableRows({ rows, columns: cols, orderBy: "value", order: "asc" })
    );
    expect(result.current.sortedSections).toBeUndefined();
  });
});
