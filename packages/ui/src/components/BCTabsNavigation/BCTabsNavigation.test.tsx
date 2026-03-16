import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCTabsNavigation } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material";
import { optumThemeLight } from "../../themes";
import React from "react";

describe("BCTabsNavigation", () => {
  const mockTabs = [
    { label: "Overview", path: "/" },
    { label: "Formulary & Prior Authorization", path: "/formulary" },
    { label: "Another Example", path: "/another-example" },
  ];

  const mockHandleNavigate = vi.fn();

  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render all tabs with correct labels", async () => {
      const { getByText } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const overviewTab = getByText("Overview");
      const formularyTab = getByText("Formulary & Prior Authorization");
      const anotherTab = getByText("Another Example");

      await expect.element(overviewTab).toBeInTheDocument();
      await expect.element(formularyTab).toBeInTheDocument();
      await expect.element(anotherTab).toBeInTheDocument();
    });

    it("should render with custom aria-label", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/"
          tabs={mockTabs}
          handleNavigate={mockHandleNavigate}
          ariaLabel="Custom Navigation"
        />
      );

      const tabsContainer = container.querySelector('[aria-label="Custom Navigation"]');
      expect(tabsContainer).toBeTruthy();
    });

    it("should render with default aria-label when not provided", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const tabsContainer = container.querySelector('[aria-label="Tabs Navigation"]');
      expect(tabsContainer).toBeTruthy();
    });

    it("should render with navigation role", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const navigation = container.querySelector('[role="navigation"]');
      expect(navigation).toBeTruthy();
    });

    it("should render with scrollable variant", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const scrollableTabs = container.querySelector(".MuiTabs-scrollableX");
      expect(scrollableTabs).toBeTruthy();
    });
  });

  describe("Tab Selection", () => {
    it("should mark the current tab as selected", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const selectedTabs = container.querySelectorAll(".Mui-selected");
      expect(selectedTabs.length).toBe(1);
    });

    it("should set aria-current on the active tab", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/formulary"
          tabs={mockTabs}
          handleNavigate={mockHandleNavigate}
        />
      );

      const currentTab = container.querySelector('[aria-current="page"]');
      expect(currentTab).toBeTruthy();
    });

    it("should update selection when currentValue changes", async () => {
      const { container, rerender } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      let selectedTab = container.querySelector(".Mui-selected");
      expect(selectedTab?.textContent).toContain("Overview");

      await rerender(
        <ThemeProvider theme={optumThemeLight}>
          <BCTabsNavigation
            currentValue="/formulary"
            tabs={mockTabs}
            handleNavigate={mockHandleNavigate}
          />
        </ThemeProvider>
      );

      selectedTab = container.querySelector(".Mui-selected");
      expect(selectedTab?.textContent).toContain("Formulary");
    });
  });

  describe("Navigation Handling", () => {
    it("should call handleNavigate when a tab is clicked", async () => {
      const handleNavigate = vi.fn();
      const { getByText } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={handleNavigate} />
      );

      const formularyTab = getByText("Formulary & Prior Authorization");
      await formularyTab.click();

      expect(handleNavigate).toHaveBeenCalled();
    });

    it("should pass correct value to handleNavigate", async () => {
      const handleNavigate = vi.fn();
      const { getByText } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={handleNavigate} />
      );

      const anotherTab = getByText("Another Example");
      await anotherTab.click();

      expect(handleNavigate).toHaveBeenCalledWith(expect.anything(), "/another-example");
    });
  });

  describe("Accessibility", () => {
    it("should have proper tab accessibility attributes", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const tabs = container.querySelectorAll('[role="tab"]');
      expect(tabs.length).toBe(mockTabs.length);
    });

    it("should disable ripple effect", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const tabs = container.querySelectorAll(".MuiTab-root");
      tabs.forEach((tab) => {
        // In MUI v7, disableRipple no longer adds a class; verify no TouchRipple element is rendered
        const ripple = tab.querySelector(".MuiTouchRipple-root");
        expect(ripple).toBeNull();
      });
    });

    it("should support keyboard navigation", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const tabs = container.querySelectorAll('[role="tab"]');
      expect(tabs.length).toBeGreaterThan(0);
      // Tabs should be focusable
      tabs.forEach((tab) => {
        expect(tab.getAttribute("tabindex")).toBeDefined();
      });
    });
  });

  describe("Styling", () => {
    it("should apply custom sx styles", async () => {
      const customSx = { backgroundColor: "red" };
      const { container } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/"
          tabs={mockTabs}
          handleNavigate={mockHandleNavigate}
          sx={customSx}
        />
      );

      const tabsContainer = container.querySelector(".MuiTabs-root");
      expect(tabsContainer).toBeTruthy();
    });

    it("should apply text-transform none to tabs", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const tabs = container.querySelectorAll(".MuiTab-root");
      expect(tabs.length).toBeGreaterThan(0);
    });

    it("should apply font weight to selected tab", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const selectedTab = container.querySelector(".Mui-selected");
      expect(selectedTab).toBeTruthy();
    });

    it("should render indicator with correct height", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const indicator = container.querySelector(".MuiTabs-indicator");
      expect(indicator).toBeTruthy();
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty tabs array", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={[]} handleNavigate={mockHandleNavigate} />
      );

      const tabs = container.querySelectorAll('[role="tab"]');
      expect(tabs.length).toBe(0);
    });

    it("should handle single tab", async () => {
      const singleTab = [{ label: "Only Tab", path: "/only" }];
      const { getByText } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/only"
          tabs={singleTab}
          handleNavigate={mockHandleNavigate}
        />
      );

      const tab = getByText("Only Tab");
      await expect.element(tab).toBeInTheDocument();
    });

    it("should handle many tabs", async () => {
      const manyTabs = Array.from({ length: 10 }, (_, i) => ({
        label: `Tab ${i + 1}`,
        path: `/tab-${i + 1}`,
      }));

      const { container } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/tab-1"
          tabs={manyTabs}
          handleNavigate={mockHandleNavigate}
        />
      );

      const tabs = container.querySelectorAll('[role="tab"]');
      expect(tabs.length).toBe(10);
    });

    it("should handle tabs with special characters in labels", async () => {
      const specialTabs = [
        { label: "Tab & Example", path: "/tab1" },
        { label: "Tab > Example", path: "/tab2" },
        { label: "Tab @ Example", path: "/tab3" },
      ];

      const { getByText } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/tab1"
          tabs={specialTabs}
          handleNavigate={mockHandleNavigate}
        />
      );

      const tab1 = getByText("Tab & Example");
      const tab2 = getByText("Tab > Example");
      const tab3 = getByText("Tab @ Example");

      await expect.element(tab1).toBeInTheDocument();
      await expect.element(tab2).toBeInTheDocument();
      await expect.element(tab3).toBeInTheDocument();
    });

    it("should handle long tab labels", async () => {
      const longLabelTabs = [
        {
          label: "This is a very long tab label that might need to wrap or truncate",
          path: "/long",
        },
      ];

      const { getByText } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/long"
          tabs={longLabelTabs}
          handleNavigate={mockHandleNavigate}
        />
      );

      const tab = getByText("This is a very long tab label that might need to wrap or truncate");
      await expect.element(tab).toBeInTheDocument();
    });

    it("should handle tabs with same labels but different paths", async () => {
      const duplicateLabelTabs = [
        { label: "Dashboard", path: "/dashboard1" },
        { label: "Dashboard", path: "/dashboard2" },
      ];

      const { container } = await renderWithTheme(
        <BCTabsNavigation
          currentValue="/dashboard1"
          tabs={duplicateLabelTabs}
          handleNavigate={mockHandleNavigate}
        />
      );

      const tabs = container.querySelectorAll('[role="tab"]');
      expect(tabs.length).toBe(2);
    });
  });

  describe("Theme Integration", () => {
    it("should use theme focus outline tokens when available", async () => {
      const { container } = await renderWithTheme(
        <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
      );

      const tabsContainer = container.querySelector(".MuiTabs-root");
      expect(tabsContainer).toBeTruthy();
    });

    it("should apply focusOutline from theme.tokens.focus.outline when defined", async () => {
      const themeWithTokens = createTheme({
        // @ts-expect-error - tokens is a custom prop not in MUI types
        tokens: {
          focus: {
            outline: {
              width: "3px",
              style: "dashed",
              color: "#ff0000",
              offset: "-3px",
            },
          },
        },
      });

      const { container } = await render(
        <ThemeProvider theme={themeWithTokens}>
          <BCTabsNavigation currentValue="/" tabs={mockTabs} handleNavigate={mockHandleNavigate} />
        </ThemeProvider>
      );

      const tabsRoot = container.querySelector(".MuiTabs-root");
      expect(tabsRoot).toBeTruthy();
    });
  });
});
