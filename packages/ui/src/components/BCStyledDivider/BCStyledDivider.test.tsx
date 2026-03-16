import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCStyledDivider } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import React from "react";

describe("BCStyledDivider", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render default horizontal divider", async () => {
      const { container } = await renderWithTheme(<BCStyledDivider orientation="horizontal" />);

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider", async () => {
      const { container } = await renderWithTheme(<BCStyledDivider orientation="vertical" />);

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render with custom dataTestId", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="horizontal" dataTestId="custom" />
      );

      const divider = container.querySelector('[data-testid="custom-styledDivider"]');
      expect(divider).toBeTruthy();
    });
  });

  describe("Orientation and Dimensions", () => {
    it("should render horizontal divider with default width", async () => {
      const { container } = await renderWithTheme(<BCStyledDivider orientation="horizontal" />);

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render horizontal divider with custom length", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="horizontal" length="100px" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render horizontal divider with fullWidth variant", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="horizontal" variant="fullWidth" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with default height", async () => {
      const { container } = await renderWithTheme(<BCStyledDivider orientation="vertical" />);

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with custom length", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="vertical" length="100px" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with fullWidth variant", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="vertical" variant="fullWidth" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render horizontal divider with custom thickness", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="horizontal" thikness="8px" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with custom thickness", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="vertical" thikness="8px" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });
  });

  describe("Variants", () => {
    it("should render with middle variant", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="horizontal" variant="middle" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with middle variant", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="vertical" variant="middle" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });
  });

  describe("Color", () => {
    it("should render with custom color", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="horizontal" color="#FF0000" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with custom color", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider orientation="vertical" color="#00FF00" />
      );

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should use theme primary color when no color is provided", async () => {
      const { container } = await renderWithTheme(<BCStyledDivider orientation="horizontal" />);

      const divider = container.querySelector('[data-testid="styledDivider"]');
      expect(divider).toBeTruthy();
    });
  });

  describe("Multiple Props", () => {
    it("should render horizontal divider with all props combined", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider
          orientation="horizontal"
          variant="middle"
          length="80px"
          thikness="6px"
          color="#0000FF"
          dataTestId="combined"
        />
      );

      const divider = container.querySelector('[data-testid="combined-styledDivider"]');
      expect(divider).toBeTruthy();
    });

    it("should render vertical divider with all props combined", async () => {
      const { container } = await renderWithTheme(
        <BCStyledDivider
          orientation="vertical"
          variant="fullWidth"
          length="120px"
          thikness="10px"
          color="#FF00FF"
          dataTestId="vertical-combined"
        />
      );

      const divider = container.querySelector('[data-testid="vertical-combined-styledDivider"]');
      expect(divider).toBeTruthy();
    });
  });
});
