import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCA11yIconLink } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import React from "react";

describe("BCA11yIconLink", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  const TestIcon = () => <span data-testid="test-icon">→</span>;

  describe("Rendering", () => {
    it("should render a link with text and href", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink href="/about">Click me</BCA11yIconLink>
      );
      const link = getByRole("link", { name: /click me/i });
      await expect.element(link).toBeInTheDocument();
      await expect.element(link).toHaveAttribute("href", "/about");
    });

    it("should render with custom dataTestId", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCA11yIconLink href="/test" dataTestId="custom-link">
          Link
        </BCA11yIconLink>
      );
      const link = getByTestId("custom-link");
      await expect.element(link).toBeInTheDocument();
    });
  });

  describe("Icons", () => {
    it("should render with start icon", async () => {
      const { getByTestId } = await renderWithTheme(
        <BCA11yIconLink
          href="/test"
          startIcon={<TestIcon />}
          iconTitle="Arrow icon"
          dataTestId="icon-link"
        >
          Next
        </BCA11yIconLink>
      );
      const icon = getByTestId("test-icon");
      const hiddenTitle = getByTestId("icon-link-startIcon");

      await expect.element(icon).toBeInTheDocument();
      await expect.element(hiddenTitle).toBeInTheDocument();
      await expect.element(hiddenTitle).toHaveTextContent("Arrow icon");
    });

    it("should add has-icon-start class when startIcon is present", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink href="/test" startIcon={<TestIcon />} iconTitle="Arrow">
          Next
        </BCA11yIconLink>
      );
      const link = getByRole("link");
      await expect.element(link).toHaveClass("has-icon-start");
    });

    it("should render end icon with visually hidden title and CSS class", async () => {
      const { getByTestId, getByRole } = await renderWithTheme(
        <BCA11yIconLink
          href="/test"
          endIcon={<TestIcon />}
          iconTitle="External link"
          dataTestId="icon-link"
        >
          Visit
        </BCA11yIconLink>
      );
      const icon = getByTestId("test-icon");
      const hiddenTitle = getByTestId("icon-link-endIcon");
      const link = getByRole("link");

      await expect.element(icon).toBeInTheDocument();
      await expect.element(hiddenTitle).toBeInTheDocument();
      await expect.element(hiddenTitle).toHaveTextContent("External link");
      await expect.element(link).toHaveClass("has-icon-end");
    });
  });

  describe("Both Icons", () => {
    it("should render with both start and end icons", async () => {
      const StartIconComponent = () => <span data-testid="start-icon">←</span>;
      const EndIconComponent = () => <span data-testid="end-icon">→</span>;

      const { getByTestId, getByRole } = await renderWithTheme(
        <BCA11yIconLink
          href="/test"
          startIcon={<StartIconComponent />}
          endIcon={<EndIconComponent />}
          iconTitle="Navigation icons"
        >
          Between
        </BCA11yIconLink>
      );

      const startIcon = getByTestId("start-icon");
      const endIcon = getByTestId("end-icon");
      const link = getByRole("link");
      await expect.element(link).toHaveClass("has-icon-start");
      await expect.element(link).toHaveClass("has-icon-end");
      await expect.element(startIcon).toBeInTheDocument();
      await expect.element(endIcon).toBeInTheDocument();
    });
  });

  describe("CSS Classes", () => {
    it("should add is-bold class when isBold is true", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink href="/test" isBold>
          Bold Link
        </BCA11yIconLink>
      );
      const link = getByRole("link");
      await expect.element(link).toHaveClass("is-bold");
    });

    it("should add has-icon class when icon is present and displayIconInline is false", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink
          href="/test"
          startIcon={<TestIcon />}
          iconTitle="Icon"
          displayIconInline={false}
        >
          Link
        </BCA11yIconLink>
      );
      const link = getByRole("link");
      await expect.element(link).toHaveClass("has-icon");
    });
  });

  describe("Link Behavior", () => {
    it("should render as external link with target blank", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink href="https://example.com" target="_blank" rel="noopener noreferrer">
          External
        </BCA11yIconLink>
      );
      const link = getByRole("link");
      await expect.element(link).toHaveAttribute("target", "_blank");
      await expect.element(link).toHaveAttribute("rel", "noopener noreferrer");
    });
  });

  describe("Accessibility", () => {
    it("should support aria-label", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink href="/test" aria-label="Custom aria label">
          Link
        </BCA11yIconLink>
      );
      const link = getByRole("link", { name: "Custom aria label" });
      await expect.element(link).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should render without icons", async () => {
      const { getByRole } = await renderWithTheme(
        <BCA11yIconLink href="/test">Plain Link</BCA11yIconLink>
      );
      const link = getByRole("link");
      await expect.element(link).toBeInTheDocument();
      await expect.element(link).not.toHaveClass("has-icon");
    });
  });
});
