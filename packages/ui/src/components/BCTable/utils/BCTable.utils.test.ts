import { describe, it, expect } from "vitest";
import { descendingComparator, getComparator, stableSort } from "./BCTable.utils";

interface Row {
  id: number;
  name: string;
  value: number | null;
}

const a: Row = { id: 1, name: "Apple", value: 10 };
const b: Row = { id: 2, name: "Banana", value: 5 };
const c: Row = { id: 3, name: "Cherry", value: null };

describe("descendingComparator", () => {
  it("returns -1 when b[key] < a[key]", () => {
    expect(descendingComparator(a, b, "value")).toBe(-1);
  });

  it("returns 1 when b[key] > a[key]", () => {
    expect(descendingComparator(b, a, "value")).toBe(1);
  });

  it("returns 0 when values are equal", () => {
    expect(descendingComparator(a, a, "value")).toBe(0);
  });

  it("treats null in b as greater (returns -1) when a has value", () => {
    expect(descendingComparator(a, c, "value")).toBe(-1);
  });

  it("treats null in a as lesser (returns 1) when b has value", () => {
    expect(descendingComparator(c, a, "value")).toBe(1);
  });

  it("returns 0 when both values are null", () => {
    const d: Row = { id: 4, name: "Date", value: null };
    expect(descendingComparator(c, d, "value")).toBe(0);
  });

  it("compares strings correctly", () => {
    // 'Cherry' > 'Apple' alphabetically → descending returns -1
    expect(descendingComparator(a, c, "name")).toBe(1);
    expect(descendingComparator(c, a, "name")).toBe(-1);
  });
});

describe("getComparator", () => {
  it("desc order: larger value comes first", () => {
    const cmp = getComparator<Row>("desc", "value");
    const sorted = [a, b].sort(cmp);
    expect(sorted[0]).toBe(a); // 10 first
  });

  it("asc order: smaller value comes first", () => {
    const cmp = getComparator<Row>("asc", "value");
    const sorted = [a, b].sort(cmp);
    expect(sorted[0]).toBe(b); // 5 first
  });
});

describe("stableSort", () => {
  it("sorts ascending by numeric field and preserves original order for equal values", () => {
    const r1: Row = { id: 1, name: "A", value: 1 };
    const r2: Row = { id: 2, name: "B", value: 1 };
    const r3: Row = { id: 3, name: "C", value: 2 };
    const result = stableSort([r3, r1, r2], getComparator("asc", "value"));
    expect(result[0]).toBe(r1);
    expect(result[1]).toBe(r2);
    expect(result[2]).toBe(r3);
  });

  it("sorts descending by numeric field", () => {
    const result = stableSort([b, a], getComparator("desc", "value"));
    expect(result[0]).toBe(a); // 10
    expect(result[1]).toBe(b); // 5
  });

  it("handles empty array", () => {
    expect(stableSort([], getComparator("asc", "value"))).toEqual([]);
  });

  it("handles single element", () => {
    expect(stableSort([a], getComparator("asc", "value"))).toEqual([a]);
  });
});
