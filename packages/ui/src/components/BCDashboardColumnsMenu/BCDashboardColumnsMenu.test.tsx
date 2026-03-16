import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCDashboardColumnsMenu } from "./index";
import { userEvent } from "vitest/browser";
import { BCColumnsProps } from "./types/BCDashboardColumnsMenuProps";

describe("BCDashboardColumnsMenu", () => {
  const mockColumns: BCColumnsProps[] = [
    { field: "name", columnName: "Name", checked: true },
    { field: "email", columnName: "Email", checked: true },
    { field: "status", columnName: "Status", checked: false },
    { field: "id", columnName: "ID", checked: true, disabled: true },
  ];

  const defaultProps = {
    dashboardColumns: mockColumns,
    onChange: vi.fn(),
    resetHandler: vi.fn(),
  };

  describe("Rendering and Popover", () => {
    it("should render button and open popover with all elements on click", async () => {
      const { getByRole, getByText, container } = await render(
        <BCDashboardColumnsMenu {...defaultProps} />
      );

      // Button renders with icon
      const button = getByRole("button", { name: /columns/i });
      await expect.element(button).toBeInTheDocument();
      expect(container.querySelector('[data-testid="ViewColumnOutlinedIcon"]')).toBeTruthy();

      // Popover not visible initially
      expect(container.querySelector(".MuiPopover-paper")).toBeNull();

      // Open popover
      await userEvent.click(button);

      // All columns displayed
      await expect.element(getByText("Name")).toBeInTheDocument();
      await expect.element(getByText("Email")).toBeInTheDocument();
      await expect.element(getByText("Status")).toBeInTheDocument();
      await expect.element(getByText("ID")).toBeInTheDocument();

      // Action buttons displayed
      await expect.element(getByText("Show all")).toBeInTheDocument();
      await expect.element(getByText("Reset to default")).toBeInTheDocument();

      // Popover structure elements
      expect(document.body.querySelector(".MuiPaper-root")).toBeTruthy();
      expect(document.body.querySelector(".MuiList-root")).toBeTruthy();
      expect(document.body.querySelectorAll(".MuiListItemButton-root").length).toBe(4);
      expect(document.body.querySelectorAll(".MuiListItemIcon-root").length).toBe(4);
      expect(document.body.querySelectorAll(".MuiListItemText-root").length).toBe(4);

      // Show all button has outlined variant
      expect(document.body.querySelector(".MuiButton-outlined")).toBeTruthy();
    });

    it("should close popover on Escape key", async () => {
      const { getByRole, getByText } = await render(<BCDashboardColumnsMenu {...defaultProps} />);

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      const nameColumn = getByText("Name");
      await expect.element(nameColumn).toBeInTheDocument();

      await userEvent.keyboard("{Escape}");
      await expect.element(nameColumn).not.toBeInTheDocument();
    });
  });

  describe("Checkbox Interactions", () => {
    it("should toggle column checked state via onChange", async () => {
      const onChange = vi.fn();
      const { getByRole, getByText } = await render(
        <BCDashboardColumnsMenu {...defaultProps} onChange={onChange} />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      // Click unchecked column -> should call with true
      await userEvent.click(getByText("Status"));
      expect(onChange).toHaveBeenCalledWith("status", true);

      // Click checked column -> should call with false
      await userEvent.click(getByText("Name"));
      expect(onChange).toHaveBeenCalledWith("name", false);
    });

    it("should handle disabled columns correctly", async () => {
      const onChange = vi.fn();
      const { getByRole } = await render(
        <BCDashboardColumnsMenu {...defaultProps} onChange={onChange} />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      // Disabled button exists with lock icon
      expect(document.body.querySelector(".MuiListItemButton-root.Mui-disabled")).toBeTruthy();
      expect(document.body.querySelector('[data-testid="LockOutlinedIcon"]')).toBeTruthy();

      // Verify checkbox states (3 checked, 1 unchecked)
      const checkboxes = document.body.querySelectorAll('input[type="checkbox"]');
      const checkedCount = Array.from(checkboxes).filter(
        (cb) => (cb as HTMLInputElement).checked
      ).length;
      expect(checkedCount).toBe(3);
      expect(checkboxes.length - checkedCount).toBe(1);
    });
  });

  describe("Show All and Reset", () => {
    it("should call onChange for all non-disabled columns and close popover", async () => {
      const onChange = vi.fn();
      const { getByRole, getByText } = await render(
        <BCDashboardColumnsMenu {...defaultProps} onChange={onChange} />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      const showAllButton = getByText("Show all");
      await userEvent.click(showAllButton);

      // Called for 3 non-disabled columns
      expect(onChange).toHaveBeenCalledTimes(3);
      expect(onChange).toHaveBeenCalledWith("name", true);
      expect(onChange).toHaveBeenCalledWith("email", true);
      expect(onChange).toHaveBeenCalledWith("status", true);
      expect(onChange).not.toHaveBeenCalledWith("id", true);

      // Popover closed
      await expect.element(showAllButton).not.toBeInTheDocument();
    });

    it("should call resetHandler when Reset to default is clicked", async () => {
      const resetHandler = vi.fn();
      const { getByRole, getByText } = await render(
        <BCDashboardColumnsMenu {...defaultProps} resetHandler={resetHandler} />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      await userEvent.click(getByText("Reset to default"));
      expect(resetHandler).toHaveBeenCalledTimes(1);
    });
  });

  describe("Column Variations", () => {
    it("should render empty columns array with action buttons", async () => {
      const { getByRole, getByText } = await render(
        <BCDashboardColumnsMenu dashboardColumns={[]} onChange={vi.fn()} resetHandler={vi.fn()} />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      await expect.element(getByText("Show all")).toBeInTheDocument();
      await expect.element(getByText("Reset to default")).toBeInTheDocument();
    });

    it("should handle all disabled columns", async () => {
      const disabledColumns: BCColumnsProps[] = [
        { field: "col1", columnName: "Column 1", checked: true, disabled: true },
        { field: "col2", columnName: "Column 2", checked: false, disabled: true },
      ];

      const onChange = vi.fn();
      const { getByRole, getByText } = await render(
        <BCDashboardColumnsMenu
          dashboardColumns={disabledColumns}
          onChange={onChange}
          resetHandler={vi.fn()}
        />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      // Lock icons for all
      expect(document.body.querySelectorAll('[data-testid="LockOutlinedIcon"]').length).toBe(2);

      // Show all should not call onChange for disabled columns
      await userEvent.click(getByText("Show all"));
      expect(onChange).not.toHaveBeenCalled();
    });

    it("should handle all enabled columns without lock icons", async () => {
      const enabledColumns: BCColumnsProps[] = [
        { field: "col1", columnName: "Column 1", checked: true },
        { field: "col2", columnName: "Column 2", checked: false },
      ];

      const onChange = vi.fn();
      const { getByRole, getByText } = await render(
        <BCDashboardColumnsMenu
          dashboardColumns={enabledColumns}
          onChange={onChange}
          resetHandler={vi.fn()}
        />
      );

      const button = getByRole("button", { name: /columns/i });
      await userEvent.click(button);

      // No lock icons
      expect(document.body.querySelectorAll('[data-testid="LockOutlinedIcon"]').length).toBe(0);

      // Show all should call onChange for all
      await userEvent.click(getByText("Show all"));
      expect(onChange).toHaveBeenCalledTimes(2);
    });
  });
});
