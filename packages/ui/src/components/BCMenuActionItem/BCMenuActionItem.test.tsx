import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCMenuActionItem } from "./index";
import { Home, Settings, Delete } from "@mui/icons-material";

describe("BCMenuActionItem", () => {
  const mockItems = [
    { label: "Home", icon: <Home />, onClick: vi.fn() },
    { label: "Settings", icon: <Settings />, onClick: vi.fn() },
    { label: "Delete", icon: <Delete />, onClick: vi.fn(), disabled: true },
  ];

  const defaultProps = {
    items: mockItems,
    width: 200,
    backgroundColor: "#ffffff",
    hoverColor: "#f5f5f5",
    subHeading: "Actions",
    dividerColor: "#e0e0e0",
    dividerThickness: "1px",
  };

  describe("Rendering", () => {
    it("should render all menu items", async () => {
      const { getByText } = await render(<BCMenuActionItem {...defaultProps} />);

      await expect.element(getByText("Home")).toBeInTheDocument();
      await expect.element(getByText("Settings")).toBeInTheDocument();
      await expect.element(getByText("Delete")).toBeInTheDocument();
    });

    it("should render the subheading when provided", async () => {
      const { getByText } = await render(<BCMenuActionItem {...defaultProps} />);

      await expect.element(getByText("Actions")).toBeInTheDocument();
    });

    it("should not render subheading when empty string", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} subHeading="" />);

      const subheading = container.querySelector(".MuiTypography-subtitle1");
      expect(subheading).toBeNull();
    });

    it("should render icons when provided", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} />);

      const icons = container.querySelectorAll(".MuiListItemIcon-root");
      expect(icons.length).toBe(3);
    });

    it("should not render icons when items have no icon", async () => {
      const itemsWithoutIcons = [
        { label: "Item 1", onClick: vi.fn() },
        { label: "Item 2", onClick: vi.fn() },
      ];

      const { container, getByText } = await render(
        <BCMenuActionItem {...defaultProps} items={itemsWithoutIcons} />
      );

      await expect.element(getByText("Item 1")).toBeInTheDocument();
      await expect.element(getByText("Item 2")).toBeInTheDocument();
      expect(container.querySelectorAll(".MuiListItemIcon-root").length).toBe(0);
    });

    it("should render with empty items array", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} items={[]} />);

      expect(container.querySelector(".MuiPaper-root")).not.toBeNull();
      expect(container.querySelectorAll(".MuiMenuItem-root").length).toBe(0);
    });

    it("should apply custom color to menu items and icons", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} color="#123456" />);

      const firstMenuItem = container.querySelector('[role="menuitem"]') as HTMLElement | null;
      const firstIcon = container.querySelector(".MuiListItemIcon-root") as HTMLElement | null;

      expect(firstMenuItem).not.toBeNull();
      expect(firstIcon).not.toBeNull();

      if (!firstMenuItem || !firstIcon) {
        throw new Error("Expected menu item and icon to be rendered");
      }

      expect(window.getComputedStyle(firstMenuItem).color).toBe("rgb(18, 52, 86)");
      expect(window.getComputedStyle(firstIcon).color).toBe("rgb(18, 52, 86)");
    });
  });

  describe("Interactions", () => {
    it("should call onClick when a menu item is clicked", async () => {
      const mockOnClick = vi.fn();
      const items = [{ label: "Click Me", onClick: mockOnClick }];

      const { getByText } = await render(<BCMenuActionItem {...defaultProps} items={items} />);

      await getByText("Click Me").click();
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it("should not call onClick on a disabled item", async () => {
      const mockOnClick = vi.fn();
      const items = [{ label: "Disabled", onClick: mockOnClick, disabled: true }];

      const { getByText, container } = await render(
        <BCMenuActionItem {...defaultProps} items={items} />
      );

      // Verify the item is rendered as disabled (aria-disabled attribute)
      const menuItem = container.querySelector(".Mui-disabled");
      expect(menuItem).not.toBeNull();

      // Use { force: true } to bypass Playwright's actionability checks.
      // MUI disabled MenuItems have pointer-events: none, which causes
      // the parent Paper to intercept pointer events, making Playwright's
      // default click() wait indefinitely for the element to be actionable.
      await getByText("Disabled").click({ force: true });
      expect(mockOnClick).not.toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("should render all items with menuitem role", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} />);

      const menuItems = container.querySelectorAll('[role="menuitem"]');
      expect(menuItems.length).toBe(3);
    });

    it("should mark disabled items with aria-disabled", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} />);

      const disabledItems = container.querySelectorAll(".Mui-disabled");
      expect(disabledItems.length).toBe(1);
    });
  });

  describe("Snapshot", () => {
    it("should match snapshot with subheading", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} />);
      expect(container).toMatchSnapshot();
    });

    it("should match snapshot without subheading", async () => {
      const { container } = await render(<BCMenuActionItem {...defaultProps} subHeading="" />);
      expect(container).toMatchSnapshot();
    });
  });
});
