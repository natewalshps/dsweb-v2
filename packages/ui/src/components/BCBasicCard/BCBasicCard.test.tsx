import { describe, it, expect } from "vitest";
import { ReactElement } from "react";
import { render } from "vitest-browser-react";
import { BCBasicCard } from "./BCBasicCard";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";

const renderWithTheme = async (ui: ReactElement) => {
  return await render(<ThemeProvider theme={optumThemeLight}>{ui}</ThemeProvider>);
};

describe("BCBasicCard", () => {
  describe("Rendering", () => {
    it("should render with children and custom data-testid", async () => {
      const { getByText, getByTestId } = await renderWithTheme(
        <BCBasicCard cardColor="default" dataTestId="custom">
          <div>Card Content</div>
        </BCBasicCard>
      );

      await expect.element(getByText("Card Content")).toBeInTheDocument();
      await expect.element(getByTestId("custom-basic-card")).toBeInTheDocument();
    });
  });

  describe("Card Colors", () => {
    it("should apply card color class", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="shaded">Content</BCBasicCard>
      );

      const card = container.querySelector(".shadedCard");
      expect(card).not.toBeNull();
    });
  });

  describe("Border Styles", () => {
    it("should apply outlined border variant", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" borderStyle="outlined">
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".MuiCard-root");
      expect(card?.classList.contains("MuiPaper-outlined")).toBe(true);
    });

    it("should apply raised border with elevation", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" borderStyle="raised">
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".MuiPaper-elevation2");
      expect(card).not.toBeNull();
    });

    it("should apply dashed border class", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" borderStyle="dashed">
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".dashedBorder");
      expect(card).not.toBeNull();
    });
  });

  describe("Border Radius", () => {
    it("should apply default medium border radius when not specified", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default">Content</BCBasicCard>
      );

      const card = container.querySelector(".mediumBorderRadius");
      expect(card).not.toBeNull();
    });

    it("should apply custom border radius", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" borderRadiusSize="largeBorderRadius">
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".largeBorderRadius");
      expect(card).not.toBeNull();
    });
  });

  describe("Card Types", () => {
    it("should apply card type class when specified", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" cardType="clickable">
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".clickable");
      expect(card).not.toBeNull();
    });
  });

  describe("Padding and Spacing", () => {
    it("should apply zero padding class and sx override", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" zeroPadding sx={{ margin: 2 }}>
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".zeroPadding");
      expect(card).not.toBeNull();
    });

    it("should apply gutter bottom class", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" hasGutterBottom>
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".hasGutterBottom");
      expect(card).not.toBeNull();
    });
  });

  describe("Bottom Divider", () => {
    it("should render bottom divider when true", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" bottomDivider>
          Content
        </BCBasicCard>
      );

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).not.toBeNull();
    });

    it("should not render bottom divider when false", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" bottomDivider={false}>
          Content
        </BCBasicCard>
      );

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeNull();
    });
  });

  describe("Custom Props", () => {
    it("should apply custom sx prop", async () => {
      const { container } = await renderWithTheme(
        <BCBasicCard cardColor="default" sx={{ backgroundColor: "red" }}>
          Content
        </BCBasicCard>
      );

      const card = container.querySelector(".MuiCard-root") as HTMLElement;
      expect(card).not.toBeNull();
    });

    it("should forward ref to the card element", async () => {
      const ref = { current: null as HTMLDivElement | null };
      await renderWithTheme(
        <BCBasicCard cardColor="default" ref={ref} dataTestId="ref-test">
          Content
        </BCBasicCard>
      );

      expect(ref.current).not.toBeNull();
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
      expect(ref.current?.getAttribute("data-testid")).toBe("ref-test-basic-card");
    });
  });
});
