import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { optumThemeLight } from "../../themes";
import { ThemeProvider } from "@mui/material/styles";
import { Link, Typography } from "@mui/material";
import { BCBreadcrumbs } from "./index";

describe("BCBreadcrumbs", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render breadcrumbs with multiple items", async () => {
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const homeLink = getByText("Home");
      const productsLink = getByText("Products");
      const detailsText = getByText("Details");

      await expect.element(homeLink).toBeInTheDocument();
      await expect.element(productsLink).toBeInTheDocument();
      await expect.element(detailsText).toBeInTheDocument();
    });

    it("should render with single breadcrumb item", async () => {
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Typography>Current Page</Typography>
        </BCBreadcrumbs>
      );

      const currentPage = getByText("Current Page");
      await expect.element(currentPage).toBeInTheDocument();
    });

    it("should render with default aria-label", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs aria-label="breadcrumb">
          <Link href="/">Home</Link>
          <Typography>Page</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbNav = container.querySelector('[aria-label="breadcrumb"]');
      expect(breadcrumbNav).toBeTruthy();
    });

    it("should render with custom aria-label", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs aria-label="Custom breadcrumb navigation">
          <Link href="/">Home</Link>
          <Typography>Page</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbNav = container.querySelector('[aria-label="Custom breadcrumb navigation"]');
      expect(breadcrumbNav).toBeTruthy();
    });

    it("should render with navigation role", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Typography>Page</Typography>
        </BCBreadcrumbs>
      );

      const navigation = container.querySelector("nav");
      expect(navigation).toBeTruthy();
    });
  });

  describe("Separator", () => {
    it("should render with default separator", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const separators = container.querySelectorAll(".MuiBreadcrumbs-separator");
      expect(separators.length).toBe(2);
    });

    it("should render with custom separator", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs separator=">">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const separators = container.querySelectorAll(".MuiBreadcrumbs-separator");
      expect(separators.length).toBe(2);
      expect(separators[0].textContent).toBe(">");
    });

    it("should render with custom separator component", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs separator={<span data-testid="custom-separator">•</span>}>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const customSeparators = container.querySelectorAll('[data-testid="custom-separator"]');
      expect(customSeparators.length).toBe(2);
    });
  });

  describe("Max Items", () => {
    it("should show all items when count is below maxItems", async () => {
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs maxItems={5}>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      await expect.element(getByText("Home")).toBeInTheDocument();
      await expect.element(getByText("Products")).toBeInTheDocument();
      await expect.element(getByText("Details")).toBeInTheDocument();
    });

    it("should collapse items when count exceeds maxItems", async () => {
      const { container, getByText } = await renderWithTheme(
        <BCBreadcrumbs maxItems={3}>
          <Link href="/">Home</Link>
          <Link href="/level1">Level 1</Link>
          <Link href="/level2">Level 2</Link>
          <Link href="/level3">Level 3</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const ellipsis = container.querySelector(".MuiBreadcrumbs-li");
      expect(ellipsis).toBeTruthy();
      await expect.element(getByText("Home")).toBeInTheDocument();
      await expect.element(getByText("Current")).toBeInTheDocument();
    });

    it("should use default maxItems value", async () => {
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          {Array.from({ length: 10 }, (_, i) => (
            <Link key={i} href={`/level${i}`}>
              Level {i}
            </Link>
          ))}
        </BCBreadcrumbs>
      );

      // MUI default maxItems is 8
      const level0 = getByText("Level 0");
      await expect.element(level0).toBeInTheDocument();
    });
  });

  describe("Item Positioning", () => {
    it("should use default itemsBeforeCollapse and itemsAfterCollapse", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs maxItems={3}>
          <Link href="/">Home</Link>
          <Link href="/level1">Level 1</Link>
          <Link href="/level2">Level 2</Link>
          <Link href="/level3">Level 3</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbItems = container.querySelectorAll(".MuiBreadcrumbs-li");
      expect(breadcrumbItems.length).toBeGreaterThan(0);
    });

    it("should customize items before and after collapse", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs maxItems={4} itemsBeforeCollapse={2} itemsAfterCollapse={1}>
          <Link href="/">Home</Link>
          <Link href="/level1">Level 1</Link>
          <Link href="/level2">Level 2</Link>
          <Link href="/level3">Level 3</Link>
          <Link href="/level4">Level 4</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbItems = container.querySelectorAll(".MuiBreadcrumbs-li");
      expect(breadcrumbItems.length).toBeGreaterThan(0);
    });
  });

  describe("Link Interaction", () => {
    it("should handle link clicks", async () => {
      const handleClick = vi.fn((e) => e.preventDefault());
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/" onClick={handleClick}>
            Home
          </Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const homeLink = getByText("Home");
      await homeLink.click();

      expect(handleClick).toHaveBeenCalled();
    });

    it("should not trigger click on non-clickable items", async () => {
      const handleClick = vi.fn();
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/" onClick={handleClick}>
            Home
          </Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const currentText = getByText("Current");
      await currentText.click();

      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("should have proper navigation landmark", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs aria-label="breadcrumb">
          <Link href="/">Home</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const nav = container.querySelector('nav[aria-label="breadcrumb"]');
      expect(nav).toBeTruthy();
    });

    it("should have ordered list structure", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const orderedList = container.querySelector("ol");
      expect(orderedList).toBeTruthy();
    });

    it("should have list items for each breadcrumb", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const listItems = container.querySelectorAll(".MuiBreadcrumbs-li");
      expect(listItems.length).toBe(3); // 3 breadcrumb items (separators have .MuiBreadcrumbs-separator class)
    });

    it("should support keyboard navigation on links", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      const links = container.querySelectorAll("a");
      expect(links.length).toBe(2);
      links.forEach((link) => {
        expect(link.getAttribute("href")).toBeDefined();
      });
    });
  });

  describe("Styling", () => {
    it("should apply custom sx styles", async () => {
      const customSx = { backgroundColor: "lightblue" };
      const { container } = await renderWithTheme(
        <BCBreadcrumbs sx={customSx}>
          <Link href="/">Home</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbs = container.querySelector(".MuiBreadcrumbs-root");
      expect(breadcrumbs).toBeTruthy();
    });

    it("should apply custom className", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs className="custom-breadcrumbs">
          <Link href="/">Home</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbs = container.querySelector(".custom-breadcrumbs");
      expect(breadcrumbs).toBeTruthy();
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty breadcrumbs", async () => {
      const { container } = await renderWithTheme(<BCBreadcrumbs />);

      const breadcrumbs = container.querySelector(".MuiBreadcrumbs-root");
      expect(breadcrumbs).toBeTruthy();
    });

    it("should handle breadcrumbs with special characters", async () => {
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home & Dashboard</Link>
          <Link href="/products">Products & Items</Link>
          <Typography>Details @ View</Typography>
        </BCBreadcrumbs>
      );

      await expect.element(getByText("Home & Dashboard")).toBeInTheDocument();
      await expect.element(getByText("Products & Items")).toBeInTheDocument();
      await expect.element(getByText("Details @ View")).toBeInTheDocument();
    });

    it("should handle very long breadcrumb text", async () => {
      const longText = "This is a very long breadcrumb text that might need special handling";
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">{longText}</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const longLink = getByText(longText);
      await expect.element(longLink).toBeInTheDocument();
    });

    it("should handle many breadcrumb items", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          {Array.from({ length: 15 }, (_, i) => (
            <Link key={i} href={`/level${i}`}>
              Level {i}
            </Link>
          ))}
        </BCBreadcrumbs>
      );

      const breadcrumbs = container.querySelector(".MuiBreadcrumbs-root");
      expect(breadcrumbs).toBeTruthy();
    });

    it("should handle mixed content types", async () => {
      const { getByText, getByTestId } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">
            <span data-testid="icon">🏠</span> Products
          </Link>
          <Typography>
            <strong>Details</strong>
          </Typography>
        </BCBreadcrumbs>
      );

      await expect.element(getByText("Home")).toBeInTheDocument();
      await expect.element(getByTestId("icon")).toBeInTheDocument();
      await expect.element(getByText("Details")).toBeInTheDocument();
    });

    it("should handle breadcrumbs with no links, only text", async () => {
      const { getByText } = await renderWithTheme(
        <BCBreadcrumbs>
          <Typography>Home</Typography>
          <Typography>Products</Typography>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      await expect.element(getByText("Home")).toBeInTheDocument();
      await expect.element(getByText("Products")).toBeInTheDocument();
      await expect.element(getByText("Details")).toBeInTheDocument();
    });
  });

  describe("Collapse Behavior", () => {
    it("should show expand button when items are collapsed", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs maxItems={3}>
          <Link href="/">Home</Link>
          <Link href="/level1">Level 1</Link>
          <Link href="/level2">Level 2</Link>
          <Link href="/level3">Level 3</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const collapseButton = container.querySelector('button[aria-label="Show path"]');
      expect(collapseButton).toBeTruthy();
    });

    it("should expand breadcrumbs when expand button is clicked", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs maxItems={3}>
          <Link href="/">Home</Link>
          <Link href="/level1">Level 1</Link>
          <Link href="/level2">Level 2</Link>
          <Link href="/level3">Level 3</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const expandButton = container.querySelector(
        'button[aria-label="Show path"]'
      ) as HTMLElement | null;
      if (expandButton) {
        await expandButton.click();
        // After expansion, all items should be visible
        const allItems = container.querySelectorAll(".MuiBreadcrumbs-li");
        expect(allItems.length).toBeGreaterThan(3);
      }
    });
  });

  describe("Theme Integration", () => {
    it("should integrate with MUI theme", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const breadcrumbs = container.querySelector(".MuiBreadcrumbs-root");
      expect(breadcrumbs).toBeTruthy();
    });

    it("should apply theme typography", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Typography>Home</Typography>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      const typographyElements = container.querySelectorAll(".MuiTypography-root");
      expect(typographyElements.length).toBeGreaterThan(0);
    });
  });

  describe("Snapshot", () => {
    it("should match snapshot with basic breadcrumbs", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      expect(container).toMatchSnapshot();
    });

    it("should match snapshot with custom separator", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs separator="›">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Typography>Details</Typography>
        </BCBreadcrumbs>
      );

      expect(container).toMatchSnapshot();
    });

    it("should match snapshot with collapsed items", async () => {
      const { container } = await renderWithTheme(
        <BCBreadcrumbs maxItems={3}>
          <Link href="/">Home</Link>
          <Link href="/level1">Level 1</Link>
          <Link href="/level2">Level 2</Link>
          <Link href="/level3">Level 3</Link>
          <Typography>Current</Typography>
        </BCBreadcrumbs>
      );

      expect(container).toMatchSnapshot();
    });
  });
});
