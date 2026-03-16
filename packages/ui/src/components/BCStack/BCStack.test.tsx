import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCStack } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import React from "react";

describe("BCStack", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render children correctly", async () => {
      const { getByText } = await renderWithTheme(
        <BCStack>
          <div>Child 1</div>
          <div>Child 2</div>
        </BCStack>
      );

      const child1 = getByText("Child 1");
      const child2 = getByText("Child 2");

      await expect.element(child1).toBeInTheDocument();
      await expect.element(child2).toBeInTheDocument();
    });

    it("should render with default vertical direction", async () => {
      const { container } = await renderWithTheme(
        <BCStack>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with custom testid", async () => {
      const { container } = await renderWithTheme(
        <BCStack data-testid="custom-stack">
          <div>Content</div>
        </BCStack>
      );

      const stack = container.querySelector('[data-testid="custom-stack"]');
      expect(stack).toBeTruthy();
    });
  });

  describe("Direction", () => {
    it("should render with row direction", async () => {
      const { container } = await renderWithTheme(
        <BCStack direction="row">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with column direction", async () => {
      const { container } = await renderWithTheme(
        <BCStack direction="column">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with row-reverse direction", async () => {
      const { container } = await renderWithTheme(
        <BCStack direction="row-reverse">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with column-reverse direction", async () => {
      const { container } = await renderWithTheme(
        <BCStack direction="column-reverse">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with responsive direction", async () => {
      const { container } = await renderWithTheme(
        <BCStack direction={{ xs: "column", md: "row" }}>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });
  });

  describe("Spacing", () => {
    it("should render with spacing", async () => {
      const { container } = await renderWithTheme(
        <BCStack spacing={2}>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with zero spacing", async () => {
      const { container } = await renderWithTheme(
        <BCStack spacing={0}>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with large spacing", async () => {
      const { container } = await renderWithTheme(
        <BCStack spacing={5}>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with responsive spacing", async () => {
      const { container } = await renderWithTheme(
        <BCStack spacing={{ xs: 1, sm: 2, md: 3 }}>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });
  });

  describe("Divider", () => {
    it("should render with divider", async () => {
      const { container } = await renderWithTheme(
        <BCStack divider={<hr />}>
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const divider = container.querySelector("hr");
      expect(divider).toBeTruthy();
    });

    it("should render correct number of dividers", async () => {
      const { container } = await renderWithTheme(
        <BCStack divider={<hr />}>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </BCStack>
      );

      const dividers = container.querySelectorAll("hr");
      // Should have 2 dividers for 3 items
      expect(dividers.length).toBe(2);
    });
  });

  describe("Alignment", () => {
    it("should render with alignItems center", async () => {
      const { container } = await renderWithTheme(
        <BCStack alignItems="center">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with alignItems flex-start", async () => {
      const { container } = await renderWithTheme(
        <BCStack alignItems="flex-start">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with justifyContent space-between", async () => {
      const { container } = await renderWithTheme(
        <BCStack justifyContent="space-between">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with both alignment and justify", async () => {
      const { container } = await renderWithTheme(
        <BCStack alignItems="center" justifyContent="center">
          <div>Item 1</div>
          <div>Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });
  });

  describe("Styling", () => {
    it("should apply custom sx styles", async () => {
      const { container } = await renderWithTheme(
        <BCStack sx={{ backgroundColor: "primary.main", padding: 2 }}>
          <div>Styled Content</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with custom className", async () => {
      const { container } = await renderWithTheme(
        <BCStack className="custom-stack-class">
          <div>Content</div>
        </BCStack>
      );

      const stack = container.querySelector(".custom-stack-class");
      expect(stack).toBeTruthy();
    });
  });

  describe("Component Prop", () => {
    it("should render as custom component", async () => {
      const { container } = await renderWithTheme(
        <BCStack component="section">
          <div>Content in section</div>
        </BCStack>
      );

      const section = container.querySelector("section");
      expect(section).toBeTruthy();
    });

    it("should render as nav element", async () => {
      const { container } = await renderWithTheme(
        <BCStack component="nav">
          <div>Navigation</div>
        </BCStack>
      );

      const nav = container.querySelector("nav");
      expect(nav).toBeTruthy();
    });
  });

  describe("Multiple Props", () => {
    it("should render with multiple props combined", async () => {
      const { getByText, container } = await renderWithTheme(
        <BCStack direction="row" spacing={3} alignItems="center" sx={{ padding: 2 }}>
          <div>Item 1</div>
          <div>Item 2</div>
          <div>Item 3</div>
        </BCStack>
      );

      const item1 = getByText("Item 1");
      const item2 = getByText("Item 2");
      const item3 = getByText("Item 3");

      await expect.element(item1).toBeInTheDocument();
      await expect.element(item2).toBeInTheDocument();
      await expect.element(item3).toBeInTheDocument();

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with responsive props", async () => {
      const { container } = await renderWithTheme(
        <BCStack
          direction={{ xs: "column", md: "row" }}
          spacing={{ xs: 1, sm: 2, md: 3 }}
          alignItems={{ xs: "flex-start", md: "center" }}
        >
          <div>Responsive Item 1</div>
          <div>Responsive Item 2</div>
        </BCStack>
      );

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });
  });

  describe("Empty State", () => {
    it("should render without children", async () => {
      const { container } = await renderWithTheme(<BCStack />);

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });

    it("should render with null children", async () => {
      const { container } = await renderWithTheme(<BCStack>{null}</BCStack>);

      const stack = container.querySelector(".MuiStack-root");
      expect(stack).toBeTruthy();
    });
  });

  describe("Accessibility", () => {
    it("should render with aria-label", async () => {
      const { container } = await renderWithTheme(
        <BCStack aria-label="Stack container">
          <div>Item 1</div>
        </BCStack>
      );

      const stack = container.querySelector('[aria-label="Stack container"]');
      expect(stack).toBeTruthy();
    });

    it("should render with role", async () => {
      const { container } = await renderWithTheme(
        <BCStack role="group">
          <div>Item 1</div>
        </BCStack>
      );

      const stack = container.querySelector('[role="group"]');
      expect(stack).toBeTruthy();
    });
  });
});
