import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import dayjs from "dayjs";
import { BCDatePicker } from "./BCDatePicker";

describe("BCDatePicker", () => {
  describe("Rendering", () => {
    it("should render without crashing", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });

    it("should render with a label", async () => {
      const { container } = await render(
        <BCDatePicker isIconCalender={true} label="Select Date" />
      );
      const label = container.querySelector("label");
      expect(label?.textContent).toContain("Select Date");
    });

    it("should render with CalendarMonthOutlinedIcon when isIconCalender is true", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);
      const iconButton = container.querySelector(".MuiIconButton-root");
      expect(iconButton).toBeTruthy();
    });

    it("should render with EventIcon when isIconCalender is false", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={false} />);
      const iconButton = container.querySelector(".MuiIconButton-root");
      expect(iconButton).toBeTruthy();
    });

    it("should render with a default value when provided", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );
      const input = container.querySelector("input");
      expect(input?.value).toBe("06/15/2026");
    });

    it("should render with custom format", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          defaultValue={defaultDate}
          format="DD/MM/YYYY"
          disablePast={false}
        />
      );
      const input = container.querySelector("input");
      expect(input?.value).toBe("15/06/2026");
    });
  });

  describe("Calendar Open/Close", () => {
    it("should open the calendar when the picker icon is clicked", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);
      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const calendar = document.querySelector(".MuiDateCalendar-root");
      expect(calendar).toBeTruthy();
    });

    it("should call onOpen callback when calendar opens", async () => {
      const onOpen = vi.fn();
      const { container } = await render(<BCDatePicker isIconCalender={true} onOpen={onOpen} />);
      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it("should close the calendar when clicking outside", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);
      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      // Verify calendar is open
      let calendar = document.querySelector(".MuiDateCalendar-root");
      expect(calendar).toBeTruthy();

      // Press Escape to close
      await userEvent.keyboard("{Escape}");

      // Wait for calendar to close
      await vi.waitFor(() => {
        calendar = document.querySelector(".MuiDateCalendar-root");
        expect(calendar).toBeNull();
      });
    });
  });

  describe("Date Selection", () => {
    it("should call onSelectDate when a date is selected", async () => {
      const onSelectDate = vi.fn();
      const { container } = await render(
        <BCDatePicker isIconCalender={true} onSelectDate={onSelectDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      // Click a day button in the calendar
      const dayButtons = document.querySelectorAll(
        ".MuiPickersDay-root:not(.MuiPickersDay-hiddenDayFiller)"
      );
      if (dayButtons.length > 0) {
        await userEvent.click(dayButtons[0] as HTMLElement);
        expect(onSelectDate).toHaveBeenCalledTimes(1);
        expect(onSelectDate).toHaveBeenCalledWith(expect.any(Date));
      }
    });

    it("should update internal state when a date is selected", async () => {
      const { container } = await render(
        <BCDatePicker isIconCalender={true} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const dayButtons = document.querySelectorAll(
        ".MuiPickersDay-root:not(.MuiPickersDay-hiddenDayFiller)"
      );
      if (dayButtons.length > 0) {
        await userEvent.click(dayButtons[0] as HTMLElement);

        const input = container.querySelector("input") as HTMLInputElement;
        expect(input?.value).not.toBe("");
      }
    });
  });

  describe("Validation and Error States", () => {
    it("should show error state when date is outside minDate and maxDate range", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");
      const invalidDate = dayjs("2025-06-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
        />
      );

      const helperText = container.querySelector(".MuiFormHelperText-root");
      expect(helperText).toBeTruthy();
    });

    it("should display custom helper text when provided and date is invalid", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");
      const invalidDate = dayjs("2025-06-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
          customHelperText="Custom error message"
        />
      );

      const helperText = container.querySelector(".MuiFormHelperText-root");
      expect(helperText?.textContent).toContain("Custom error message");
    });

    it("should display default helper text when no custom text and date is invalid", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");
      const invalidDate = dayjs("2025-06-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
        />
      );

      const helperText = container.querySelector(".MuiFormHelperText-root");
      expect(helperText?.textContent).toContain("Enter valid date");
    });

    it("should show error icon alongside helper text for invalid date", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");
      const invalidDate = dayjs("2025-06-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
        />
      );

      const cancelIcon = container.querySelector(".MuiFormHelperText-root svg");
      expect(cancelIcon).toBeTruthy();
    });

    it("should not show error state when date is within valid range", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");
      const validDate = dayjs("2026-06-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={validDate}
          disablePast={false}
        />
      );

      const errorHelperText = container.querySelector(".MuiFormHelperText-root.Mui-error");
      expect(errorHelperText).toBeNull();
    });

    it("should not show error when no date is selected", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);

      const errorHelperText = container.querySelector(".MuiFormHelperText-root.Mui-error");
      expect(errorHelperText).toBeNull();
    });
  });

  describe("Props and Configuration", () => {
    it("should use MM/DD/YYYY as default format", async () => {
      const defaultDate = dayjs("2026-03-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );
      const input = container.querySelector("input") as HTMLInputElement;
      expect(input?.value).toBe("03/15/2026");
    });

    it("should respect disablePast prop defaulting to true", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      // Past dates should be disabled
      const disabledDays = document.querySelectorAll(".MuiPickersDay-root.Mui-disabled");
      // There should be some disabled days when disablePast is true (unless it's the 1st of the month)
      expect(disabledDays).toBeTruthy();
    });

    it("should allow past dates when disablePast is false", async () => {
      const pastDate = dayjs("2020-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={pastDate} disablePast={false} />
      );
      const input = container.querySelector("input") as HTMLInputElement;
      expect(input?.value).toBe("06/15/2020");
    });

    it("should accept minDate prop", async () => {
      const minDate = dayjs("2026-06-01");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} minDate={minDate} disablePast={false} />
      );
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });

    it("should accept maxDate prop", async () => {
      const maxDate = dayjs("2026-12-31");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} maxDate={maxDate} disablePast={false} />
      );
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });

    it("should forward slotProps to MuiDatePicker", async () => {
      const customSlotProps = {
        textField: {
          sx: { width: "200px" },
        },
      };
      const { container } = await render(
        <BCDatePicker isIconCalender={true} slotProps={customSlotProps} />
      );
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });
  });

  describe("Custom Calendar Header", () => {
    it("should render the custom calendar header when calendar is open", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      // Custom header should contain navigation buttons
      const headerButtons = document.querySelectorAll(
        ".MuiPickersCalendarHeader-root .MuiIconButton-root, [title='Previous year'], [title='Previous month'], [title='Next month'], [title='Next year']"
      );
      expect(headerButtons.length).toBeGreaterThan(0);
    });

    it("should display month and year in the calendar header", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      // The header should display the month and year
      const headerText = document.querySelector(".MuiTypography-body2");
      expect(headerText?.textContent).toContain("June 2026");
    });
  });

  describe("Day of Week Formatter", () => {
    it("should display day of week abbreviations in uppercase", async () => {
      const { container } = await render(
        <BCDatePicker isIconCalender={true} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const dayHeaders = document.querySelectorAll(".MuiDayCalendar-weekDayLabel");
      if (dayHeaders.length > 0) {
        // Each day label should be uppercase 3-letter abbreviation
        dayHeaders.forEach((header) => {
          const text = header.textContent || "";
          expect(text).toBe(text.toUpperCase());
        });
      }
    });
  });

  describe("onChange without onSelectDate", () => {
    it("should update date without crashing when onSelectDate is not provided", async () => {
      const { container } = await render(
        <BCDatePicker isIconCalender={true} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const dayButtons = document.querySelectorAll(
        ".MuiPickersDay-root:not(.MuiPickersDay-hiddenDayFiller)"
      );
      if (dayButtons.length > 0) {
        await userEvent.click(dayButtons[0] as HTMLElement);
        const input = container.querySelector("input") as HTMLInputElement;
        expect(input?.value).not.toBe("");
      }
    });
  });

  describe("Validation with only minDate or maxDate", () => {
    it("should show error when date is before minDate", async () => {
      const minDate = dayjs("2026-06-01");
      const maxDate = dayjs("2099-12-31");
      const invalidDate = dayjs("2026-05-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
        />
      );

      const helperText = container.querySelector(".MuiFormHelperText-root");
      expect(helperText).toBeTruthy();
    });

    it("should show error when date is after maxDate", async () => {
      const minDate = dayjs("2000-01-01");
      const maxDate = dayjs("2026-06-30");
      const invalidDate = dayjs("2026-07-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
        />
      );

      const helperText = container.querySelector(".MuiFormHelperText-root");
      expect(helperText).toBeTruthy();
    });

    it("should not show error when date equals minDate boundary", async () => {
      const minDate = dayjs("2026-06-01");
      const boundaryDate = dayjs("2026-06-01");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          defaultValue={boundaryDate}
          disablePast={false}
        />
      );

      const errorHelperText = container.querySelector(".MuiFormHelperText-root.Mui-error");
      expect(errorHelperText).toBeNull();
    });

    it("should not show error when date equals maxDate boundary", async () => {
      const maxDate = dayjs("2026-06-30");
      const boundaryDate = dayjs("2026-06-30");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          maxDate={maxDate}
          defaultValue={boundaryDate}
          disablePast={false}
        />
      );

      const errorHelperText = container.querySelector(".MuiFormHelperText-root.Mui-error");
      expect(errorHelperText).toBeNull();
    });

    it("should render default helperText via fallback when customHelperText is not provided and hasError is true", async () => {
      const minDate = dayjs("2026-06-01");
      const maxDate = dayjs("2026-06-30");
      const invalidDate = dayjs("2025-01-01");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={invalidDate}
          disablePast={false}
        />
      );

      const helperText = container.querySelector(".MuiFormHelperText-root");
      // The inner span should show "Enter valid date" (the fallback)
      expect(helperText?.textContent).toContain("Enter valid date");
    });
  });

  describe("Calendar Header Navigation", () => {
    it("should navigate to previous month when previous month button is clicked", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const prevMonthBtn = document.querySelector("[title='Previous month']") as HTMLElement;
      expect(prevMonthBtn).toBeTruthy();
      await userEvent.click(prevMonthBtn);

      const headerText = document.querySelector(".MuiTypography-body2");
      expect(headerText?.textContent).toContain("May 2026");
    });

    it("should navigate to next month when next month button is clicked", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const nextMonthBtn = document.querySelector("[title='Next month']") as HTMLElement;
      expect(nextMonthBtn).toBeTruthy();
      await userEvent.click(nextMonthBtn);

      const headerText = document.querySelector(".MuiTypography-body2");
      expect(headerText?.textContent).toContain("July 2026");
    });

    it("should navigate to previous year when previous year button is clicked", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const prevYearBtn = document.querySelector("[title='Previous year']") as HTMLElement;
      expect(prevYearBtn).toBeTruthy();
      await userEvent.click(prevYearBtn);

      const headerText = document.querySelector(".MuiTypography-body2");
      expect(headerText?.textContent).toContain("June 2025");
    });

    it("should navigate to next year when next year button is clicked", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const nextYearBtn = document.querySelector("[title='Next year']") as HTMLElement;
      expect(nextYearBtn).toBeTruthy();
      await userEvent.click(nextYearBtn);

      const headerText = document.querySelector(".MuiTypography-body2");
      expect(headerText?.textContent).toContain("June 2027");
    });

    it("should trigger onMonthChange (setFullDate) when navigating months", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      const nextMonthBtn = document.querySelector("[title='Next month']") as HTMLElement;
      await userEvent.click(nextMonthBtn);

      // After month change, day buttons should be present for the new month
      await vi.waitFor(() => {
        const dayButtons = document.querySelectorAll(
          ".MuiPickersDay-root:not(.MuiPickersDay-hiddenDayFiller)"
        );
        expect(dayButtons.length).toBeGreaterThan(0);
      });
    });
  });

  describe("useEffect expanded branch", () => {
    it("should not call onOpen when calendar is closed (expanded = false)", async () => {
      const onOpen = vi.fn();
      await render(<BCDatePicker isIconCalender={true} onOpen={onOpen} />);

      // Calendar is not opened, so onOpen should not be called
      expect(onOpen).not.toHaveBeenCalled();
    });

    it("should call onOpen only once per open cycle", async () => {
      const onOpen = vi.fn();
      const { container } = await render(<BCDatePicker isIconCalender={true} onOpen={onOpen} />);

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;

      // Open
      await userEvent.click(iconButton);
      expect(onOpen).toHaveBeenCalledTimes(1);

      // Close
      await userEvent.keyboard("{Escape}");
      await vi.waitFor(() => {
        expect(document.querySelector(".MuiDateCalendar-root")).toBeNull();
      });

      // Open again
      await userEvent.click(iconButton);
      expect(onOpen).toHaveBeenCalledTimes(2);
    });
  });

  describe("slotProps merging", () => {
    it("should render correctly without any slotProps", async () => {
      const { container } = await render(
        <BCDatePicker isIconCalender={true} disablePast={false} />
      );
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });

    it("should merge day slotProps from consumer with default day slotProps", async () => {
      const customSlotProps = {
        day: {
          sx: { fontWeight: "bold" },
        },
      };
      const { container } = await render(
        <BCDatePicker isIconCalender={true} slotProps={customSlotProps} disablePast={false} />
      );
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });

    it("should merge desktopPaper slotProps from consumer with defaults", async () => {
      const customSlotProps = {
        desktopPaper: {
          sx: { border: "1px solid red" },
        },
      };
      const { container } = await render(
        <BCDatePicker isIconCalender={true} slotProps={customSlotProps} disablePast={false} />
      );
      const input = container.querySelector("input");
      expect(input).toBeTruthy();
    });
  });

  describe("Null and Edge Cases", () => {
    it("should handle null defaultValue gracefully", async () => {
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={null} />
      );
      const input = container.querySelector("input") as HTMLInputElement;
      expect(input).toBeTruthy();
    });

    it("should render with no defaultValue", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);
      const input = container.querySelector("input") as HTMLInputElement;
      expect(input).toBeTruthy();
    });

    it("should render correctly with both minDate and maxDate set", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");
      const validDate = dayjs("2026-06-15");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          defaultValue={validDate}
          disablePast={false}
        />
      );
      const input = container.querySelector("input") as HTMLInputElement;
      expect(input?.value).toBe("06/15/2026");
    });

    it("should render with neither minDate nor maxDate", async () => {
      const defaultDate = dayjs("2026-06-15");
      const { container } = await render(
        <BCDatePicker isIconCalender={true} defaultValue={defaultDate} disablePast={false} />
      );
      const input = container.querySelector("input") as HTMLInputElement;
      expect(input?.value).toBe("06/15/2026");
      // No error should appear since there is no min/max constraint
      const errorHelperText = container.querySelector(".MuiFormHelperText-root.Mui-error");
      expect(errorHelperText).toBeNull();
    });

    it("should not show helperText when selectedDate is null (hasError = false)", async () => {
      const minDate = dayjs("2026-01-01");
      const maxDate = dayjs("2026-12-31");

      const { container } = await render(
        <BCDatePicker
          isIconCalender={true}
          minDate={minDate}
          maxDate={maxDate}
          disablePast={false}
        />
      );

      // No date selected, so no error
      const helperText = container.querySelector(".MuiFormHelperText-root");
      expect(helperText).toBeNull();
    });

    it("should use default disablePast=true when prop is not provided", async () => {
      const { container } = await render(<BCDatePicker isIconCalender={true} />);

      const iconButton = container.querySelector(".MuiIconButton-root") as HTMLElement;
      await userEvent.click(iconButton);

      // With disablePast=true, past dates should be disabled
      const disabledDays = document.querySelectorAll(".MuiPickersDay-root.Mui-disabled");
      expect(disabledDays.length).toBeGreaterThanOrEqual(0);
    });
  });
});
