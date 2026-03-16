import { describe, it, expect, vi } from "vitest";
import { truncateText, toTitleCase, formatDate, debounce } from "./helpers";

describe("truncateText", () => {
  it("returns the original string when shorter than maxLength", () => {
    expect(truncateText("hello", 10)).toBe("hello");
  });

  it("returns the original string when equal to maxLength", () => {
    expect(truncateText("hello", 5)).toBe("hello");
  });

  it("truncates and appends ellipsis when longer than maxLength", () => {
    expect(truncateText("hello world", 5)).toBe("hello…");
  });

  it("uses default maxLength of 100", () => {
    const short = "a".repeat(100);
    expect(truncateText(short)).toBe(short);

    const long = "a".repeat(101);
    expect(truncateText(long)).toBe("a".repeat(100) + "…");
  });

  it("handles empty string", () => {
    expect(truncateText("", 5)).toBe("");
  });

  it("throws for negative maxLength", () => {
    expect(() => truncateText("hello", -1)).toThrow("maxLength must be non-negative");
  });

  it("handles maxLength of 0", () => {
    expect(truncateText("hello", 0)).toBe("…");
    expect(truncateText("", 0)).toBe("");
  });
});

describe("toTitleCase", () => {
  it("capitalizes the first letter of each word", () => {
    expect(toTitleCase("hello world")).toBe("Hello World");
  });

  it("handles single word", () => {
    expect(toTitleCase("hello")).toBe("Hello");
  });

  it("handles already title-cased text", () => {
    expect(toTitleCase("Hello World")).toBe("Hello World");
  });

  it("returns empty string for empty input", () => {
    expect(toTitleCase("")).toBe("");
  });

  it("handles mixed case input", () => {
    expect(toTitleCase("hELLO wORLD")).toBe("HELLO WORLD");
  });
});

describe("formatDate", () => {
  it("formats a date to a localized string", () => {
    const date = new Date(2025, 0, 15); // Jan 15, 2025
    const result = formatDate(date);
    expect(result).toBeTruthy();
    expect(typeof result).toBe("string");
  });
});

describe("debounce", () => {
  it("delays function execution until after wait time", async () => {
    const mockFn = vi.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    expect(mockFn).not.toHaveBeenCalled();

    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it("cancels previous timeout when called multiple times", async () => {
    const mockFn = vi.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn();
    debouncedFn();
    debouncedFn();

    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(mockFn).toHaveBeenCalledTimes(1);
  });

  it("passes arguments correctly", async () => {
    const mockFn = vi.fn();
    const debouncedFn = debounce(mockFn, 100);

    debouncedFn("arg1", 123);

    await new Promise((resolve) => setTimeout(resolve, 150));
    expect(mockFn).toHaveBeenCalledWith("arg1", 123);
  });
});
