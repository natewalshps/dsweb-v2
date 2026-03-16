import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import dayjs from "dayjs";
import { CustomCalendarHeader } from "./CalenderHeader";

// Helper to build the minimal props required by PickersCalendarHeaderProps
function createHeaderProps(overrides = {}) {
  const currentMonth = dayjs("2026-06-15");
  return {
    currentMonth,
    onMonthChange: vi.fn(),
    reduceAnimations: false,
    timezone: "default" as const,
    views: ["year" as const, "month" as const, "day" as const],
    view: "day" as const,
    minDate: dayjs("2020-01-01"),
    maxDate: dayjs("2030-12-31"),
    ...overrides,
  };
}

describe("CustomCalendarHeader", () => {
  describe("Rendering", () => {
    it("should render without crashing", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      expect(container).toBeTruthy();
    });

    it("should display the current month and year", async () => {
      const props = createHeaderProps({ currentMonth: dayjs("2026-06-15") });
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const typography = container.querySelector(".MuiTypography-body2");
      expect(typography?.textContent).toBe("June 2026");
    });

    it("should display a different month and year when currentMonth changes", async () => {
      const props = createHeaderProps({ currentMonth: dayjs("2025-01-10") });
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const typography = container.querySelector(".MuiTypography-body2");
      expect(typography?.textContent).toBe("January 2025");
    });

    it("should render four navigation buttons", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const buttons = container.querySelectorAll(".MuiIconButton-root");
      expect(buttons.length).toBe(4);
    });

    it("should render Previous year button with correct title", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const btn = container.querySelector("[title='Previous year']");
      expect(btn).toBeTruthy();
    });

    it("should render Previous month button with correct title", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const btn = container.querySelector("[title='Previous month']");
      expect(btn).toBeTruthy();
    });

    it("should render Next month button with correct title", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const btn = container.querySelector("[title='Next month']");
      expect(btn).toBeTruthy();
    });

    it("should render Next year button with correct title", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const btn = container.querySelector("[title='Next year']");
      expect(btn).toBeTruthy();
    });

    it("should render navigation icons (ChevronLeft, ChevronRight, FirstPage, LastPage)", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const svgIcons = container.querySelectorAll(".MuiSvgIcon-root");
      expect(svgIcons.length).toBe(4);
    });
  });

  describe("Previous Month Navigation", () => {
    it("should call onMonthChange with previous month when Previous month is clicked", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-06-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const btn = container.querySelector("[title='Previous month']") as HTMLElement;
      await userEvent.click(btn);

      expect(onMonthChange).toHaveBeenCalledTimes(1);
      const calledWith = onMonthChange.mock.calls[0][0];
      expect(calledWith.month()).toBe(4); // May = 4 (0-indexed)
      expect(calledWith.year()).toBe(2026);
    });

    it("should wrap to December of previous year when navigating back from January", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-01-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const btn = container.querySelector("[title='Previous month']") as HTMLElement;
      await userEvent.click(btn);

      const calledWith = onMonthChange.mock.calls[0][0];
      expect(calledWith.month()).toBe(11); // December
      expect(calledWith.year()).toBe(2025);
    });
  });

  describe("Next Month Navigation", () => {
    it("should call onMonthChange with next month when Next month is clicked", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-06-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const btn = container.querySelector("[title='Next month']") as HTMLElement;
      await userEvent.click(btn);

      expect(onMonthChange).toHaveBeenCalledTimes(1);
      const calledWith = onMonthChange.mock.calls[0][0];
      expect(calledWith.month()).toBe(6); // July = 6 (0-indexed)
      expect(calledWith.year()).toBe(2026);
    });

    it("should wrap to January of next year when navigating forward from December", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-12-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const btn = container.querySelector("[title='Next month']") as HTMLElement;
      await userEvent.click(btn);

      const calledWith = onMonthChange.mock.calls[0][0];
      expect(calledWith.month()).toBe(0); // January
      expect(calledWith.year()).toBe(2027);
    });
  });

  describe("Previous Year Navigation", () => {
    it("should call onMonthChange with previous year when Previous year is clicked", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-06-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const btn = container.querySelector("[title='Previous year']") as HTMLElement;
      await userEvent.click(btn);

      expect(onMonthChange).toHaveBeenCalledTimes(1);
      const calledWith = onMonthChange.mock.calls[0][0];
      expect(calledWith.month()).toBe(5); // Same month (June)
      expect(calledWith.year()).toBe(2025);
    });
  });

  describe("Next Year Navigation", () => {
    it("should call onMonthChange with next year when Next year is clicked", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-06-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const btn = container.querySelector("[title='Next year']") as HTMLElement;
      await userEvent.click(btn);

      expect(onMonthChange).toHaveBeenCalledTimes(1);
      const calledWith = onMonthChange.mock.calls[0][0];
      expect(calledWith.month()).toBe(5); // Same month (June)
      expect(calledWith.year()).toBe(2027);
    });
  });

  describe("Multiple sequential navigations", () => {
    it("should call onMonthChange for each navigation click in sequence", async () => {
      const onMonthChange = vi.fn();
      const currentMonth = dayjs("2026-06-15");
      const props = createHeaderProps({ currentMonth, onMonthChange });
      const { container } = await render(<CustomCalendarHeader {...props} />);

      const prevMonth = container.querySelector("[title='Previous month']") as HTMLElement;
      const nextMonth = container.querySelector("[title='Next month']") as HTMLElement;
      const prevYear = container.querySelector("[title='Previous year']") as HTMLElement;
      const nextYear = container.querySelector("[title='Next year']") as HTMLElement;

      await userEvent.click(prevMonth);
      await userEvent.click(nextMonth);
      await userEvent.click(prevYear);
      await userEvent.click(nextYear);

      expect(onMonthChange).toHaveBeenCalledTimes(4);
    });
  });

  describe("Layout and structure", () => {
    it("should render two BCStack groups for left and right navigation", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const stacks = container.querySelectorAll(".MuiStack-root");
      expect(stacks.length).toBe(2);
    });

    it("should place Previous year and Previous month in the left group", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const stacks = container.querySelectorAll(".MuiStack-root");
      const leftStack = stacks[0];
      expect(leftStack?.querySelector("[title='Previous year']")).toBeTruthy();
      expect(leftStack?.querySelector("[title='Previous month']")).toBeTruthy();
    });

    it("should place Next month and Next year in the right group", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const stacks = container.querySelectorAll(".MuiStack-root");
      const rightStack = stacks[1];
      expect(rightStack?.querySelector("[title='Next month']")).toBeTruthy();
      expect(rightStack?.querySelector("[title='Next year']")).toBeTruthy();
    });

    it("should render the month label between the two navigation groups", async () => {
      const props = createHeaderProps();
      const { container } = await render(<CustomCalendarHeader {...props} />);
      const root = container.firstElementChild;
      const children = root?.children;
      // Structure: [left stack] [typography] [right stack]
      expect(children?.length).toBe(3);
      expect(children?.[1]?.classList.contains("MuiTypography-body2")).toBe(true);
    });
  });
});
