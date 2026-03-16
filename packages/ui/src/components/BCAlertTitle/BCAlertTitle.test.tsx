import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCAlertTitle } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import React from "react";

describe("BCAlertTitle", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render with text children", async () => {
      const { getByText } = await renderWithTheme(<BCAlertTitle>Alert Title</BCAlertTitle>);

      const title = getByText("Alert Title");
      await expect.element(title).toBeInTheDocument();
    });

    it("should render with default MuiAlertTitle class", async () => {
      const { container } = await renderWithTheme(<BCAlertTitle>Title</BCAlertTitle>);

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });

    it("should render with custom data-testid", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle data-testid="custom-alert-title">Title</BCAlertTitle>
      );

      const title = container.querySelector('[data-testid="custom-alert-title"]');
      expect(title).toBeTruthy();
    });

    it("should render as div element by default", async () => {
      const { container } = await renderWithTheme(<BCAlertTitle>Title</BCAlertTitle>);

      const title = container.querySelector("div.MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });
  });

  describe("Content", () => {
    it("should render with plain text", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlertTitle>This is a plain text title</BCAlertTitle>
      );

      const title = getByText("This is a plain text title");
      await expect.element(title).toBeInTheDocument();
    });

    it("should render with JSX children", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlertTitle>
          <strong>Bold Title</strong>
        </BCAlertTitle>
      );

      const boldText = getByText("Bold Title");
      await expect.element(boldText).toBeInTheDocument();
    });

    it("should render with multiple children", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlertTitle>
          <span>Part 1</span> and <span>Part 2</span>
        </BCAlertTitle>
      );

      const part1 = getByText("Part 1");
      const part2 = getByText("Part 2");
      await expect.element(part1).toBeInTheDocument();
      await expect.element(part2).toBeInTheDocument();
    });

    it("should render with long text", async () => {
      const longText = "This is a very long alert title that might span multiple lines";
      const { getByText } = await renderWithTheme(<BCAlertTitle>{longText}</BCAlertTitle>);

      const title = getByText(longText);
      await expect.element(title).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("should apply custom sx styles", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle sx={{ color: "primary.main", fontWeight: "bold" }}>Styled Title</BCAlertTitle>
      );

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });

    it("should render with custom className", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle className="custom-alert-title-class">Title</BCAlertTitle>
      );

      const title = container.querySelector(".custom-alert-title-class");
      expect(title).toBeTruthy();
    });

    it("should apply custom inline styles", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle style={{ fontSize: "18px", marginBottom: "8px" }}>Title</BCAlertTitle>
      );

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });
  });

  describe("Component Prop", () => {
    it("should render as custom component", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle component="h1">Heading Title</BCAlertTitle>
      );

      const h1 = container.querySelector("h1.MuiAlertTitle-root");
      expect(h1).toBeTruthy();
    });

    it("should render as h2 element", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle component="h2">H2 Title</BCAlertTitle>
      );

      const h2 = container.querySelector("h2.MuiAlertTitle-root");
      expect(h2).toBeTruthy();
    });

    it("should render as span element", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle component="span">Span Title</BCAlertTitle>
      );

      const span = container.querySelector("span.MuiAlertTitle-root");
      expect(span).toBeTruthy();
    });
  });

  describe("Multiple Props", () => {
    it("should render with multiple props combined", async () => {
      const { getByText, container } = await renderWithTheme(
        <BCAlertTitle
          component="h3"
          className="custom-class"
          sx={{ color: "error.main" }}
          data-testid="combined-title"
        >
          Combined Props Title
        </BCAlertTitle>
      );

      const title = getByText("Combined Props Title");
      await expect.element(title).toBeInTheDocument();

      const h3 = container.querySelector("h3.custom-class");
      expect(h3).toBeTruthy();

      const testId = container.querySelector('[data-testid="combined-title"]');
      expect(testId).toBeTruthy();
    });
  });

  describe("Accessibility", () => {
    it("should render with aria-label", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle aria-label="Important alert title">Title</BCAlertTitle>
      );

      const title = container.querySelector('[aria-label="Important alert title"]');
      expect(title).toBeTruthy();
    });

    it("should render with id attribute", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle id="alert-title-id">Title</BCAlertTitle>
      );

      const title = container.querySelector("#alert-title-id");
      expect(title).toBeTruthy();
    });

    it("should render with role", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle role="heading" aria-level={2}>
          Title
        </BCAlertTitle>
      );

      const title = container.querySelector('[role="heading"]');
      expect(title).toBeTruthy();
    });
  });

  describe("Empty State", () => {
    it("should render without children", async () => {
      const { container } = await renderWithTheme(<BCAlertTitle />);

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });

    it("should render with empty string", async () => {
      const { container } = await renderWithTheme(<BCAlertTitle>{""}</BCAlertTitle>);

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });
  });

  describe("Typography Variants", () => {
    it("should render with default typography styling", async () => {
      const { container } = await renderWithTheme(<BCAlertTitle>Default Typography</BCAlertTitle>);

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });

    it("should render with custom typography through sx", async () => {
      const { container } = await renderWithTheme(
        <BCAlertTitle sx={{ fontSize: "1.5rem", fontWeight: 600 }}>Custom Typography</BCAlertTitle>
      );

      const title = container.querySelector(".MuiAlertTitle-root");
      expect(title).toBeTruthy();
    });
  });
});
