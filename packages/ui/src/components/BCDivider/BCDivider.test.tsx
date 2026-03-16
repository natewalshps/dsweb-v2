import { describe, it, expect } from "vitest";
import { render } from "vitest-browser-react";
import { BCDivider } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import React from "react";

describe("BCDivider", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render default divider", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
    });

    it("should render with custom testid", async () => {
      const { container } = await renderWithTheme(<BCDivider data-testid="custom-divider" />);

      const divider = container.querySelector('[data-testid="custom-divider"]');
      expect(divider).toBeTruthy();
    });

    it("should render as hr element by default", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const hr = container.querySelector("hr");
      expect(hr).toBeTruthy();
    });
  });

  describe("Orientation", () => {
    it("should render with horizontal orientation by default", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
      const verticalDivider = container.querySelector(".MuiDivider-vertical");
      expect(verticalDivider).toBeFalsy();
    });

    it("should render with vertical orientation", async () => {
      const { container } = await renderWithTheme(<BCDivider orientation="vertical" />);

      const divider = container.querySelector(".MuiDivider-vertical");
      expect(divider).toBeTruthy();
    });

    it("should render with horizontal orientation explicitly", async () => {
      const { container } = await renderWithTheme(<BCDivider orientation="horizontal" />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
      const verticalDivider = container.querySelector(".MuiDivider-vertical");
      expect(verticalDivider).toBeFalsy();
    });
  });

  describe("Variant", () => {
    it("should render with fullWidth variant by default", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
      const middleDivider = container.querySelector(".MuiDivider-middle");
      expect(middleDivider).toBeFalsy();
    });

    it("should render with middle variant", async () => {
      const { container } = await renderWithTheme(<BCDivider variant="middle" />);

      const divider = container.querySelector(".MuiDivider-middle");
      expect(divider).toBeTruthy();
    });

    it("should render with inset variant", async () => {
      const { container } = await renderWithTheme(<BCDivider variant="inset" />);

      const divider = container.querySelector(".MuiDivider-inset");
      expect(divider).toBeTruthy();
    });

    it("should render with fullWidth variant explicitly", async () => {
      const { container } = await renderWithTheme(<BCDivider variant="fullWidth" />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
    });
  });

  describe("Text Alignment", () => {
    it("should render with text centered", async () => {
      const { getByText, container } = await renderWithTheme(<BCDivider>Center Text</BCDivider>);

      const text = getByText("Center Text");
      await expect.element(text).toBeInTheDocument();

      const wrapper = container.querySelector(".MuiDivider-wrapper");
      expect(wrapper).toBeTruthy();
    });

    it("should render with text aligned left", async () => {
      const { getByText, container } = await renderWithTheme(
        <BCDivider textAlign="left">Left Text</BCDivider>
      );

      const text = getByText("Left Text");
      await expect.element(text).toBeInTheDocument();

      const divider = container.querySelector(".MuiDivider-textAlignLeft");
      expect(divider).toBeTruthy();
    });

    it("should render with text aligned right", async () => {
      const { getByText, container } = await renderWithTheme(
        <BCDivider textAlign="right">Right Text</BCDivider>
      );

      const text = getByText("Right Text");
      await expect.element(text).toBeInTheDocument();

      const divider = container.querySelector(".MuiDivider-textAlignRight");
      expect(divider).toBeTruthy();
    });
  });

  describe("With Children", () => {
    it("should render with text children", async () => {
      const { getByText } = await renderWithTheme(<BCDivider>Divider Text</BCDivider>);

      const text = getByText("Divider Text");
      await expect.element(text).toBeInTheDocument();
    });

    it("should render with JSX children", async () => {
      const { getByText } = await renderWithTheme(
        <BCDivider>
          <strong>Bold Text</strong>
        </BCDivider>
      );

      const boldText = getByText("Bold Text");
      await expect.element(boldText).toBeInTheDocument();
    });

    it("should render without children", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const wrapper = container.querySelector(".MuiDivider-wrapper");
      expect(wrapper).toBeFalsy();
    });
  });

  describe("FlexItem", () => {
    it("should render with flexItem prop", async () => {
      const { container } = await renderWithTheme(<BCDivider flexItem />);

      const divider = container.querySelector(".MuiDivider-flexItem");
      expect(divider).toBeTruthy();
    });

    it("should render without flexItem by default", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const divider = container.querySelector(".MuiDivider-flexItem");
      expect(divider).toBeFalsy();
    });

    it("should render vertical divider with flexItem", async () => {
      const { container } = await renderWithTheme(<BCDivider orientation="vertical" flexItem />);

      const divider = container.querySelector(".MuiDivider-flexItem");
      expect(divider).toBeTruthy();
      const verticalDivider = container.querySelector(".MuiDivider-vertical");
      expect(verticalDivider).toBeTruthy();
    });
  });

  describe("Light", () => {
    it("should render with light prop", async () => {
      const { container } = await renderWithTheme(<BCDivider light />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
    });

    it("should render without light by default", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
    });
  });

  describe("Styling", () => {
    it("should apply custom sx styles", async () => {
      const { container } = await renderWithTheme(
        <BCDivider sx={{ borderColor: "primary.main", borderWidth: 2 }} />
      );

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
    });

    it("should render with custom className", async () => {
      const { container } = await renderWithTheme(<BCDivider className="custom-divider-class" />);

      const divider = container.querySelector(".custom-divider-class");
      expect(divider).toBeTruthy();
    });

    it("should apply custom inline styles", async () => {
      const { container } = await renderWithTheme(
        <BCDivider style={{ marginTop: "20px", marginBottom: "20px" }} />
      );

      const divider = container.querySelector(".MuiDivider-root");
      expect(divider).toBeTruthy();
    });
  });

  describe("Component Prop", () => {
    it("should render as custom component", async () => {
      const { container } = await renderWithTheme(<BCDivider component="div" />);

      const div = container.querySelector("div.MuiDivider-root");
      expect(div).toBeTruthy();
    });

    it("should render as li element", async () => {
      const { container } = await renderWithTheme(<BCDivider component="li" />);

      const li = container.querySelector("li.MuiDivider-root");
      expect(li).toBeTruthy();
    });
  });

  describe("Multiple Props", () => {
    it("should render with multiple props combined", async () => {
      const { getByText, container } = await renderWithTheme(
        <BCDivider
          orientation="horizontal"
          variant="middle"
          textAlign="left"
          sx={{ my: 2 }}
          className="custom-class"
        >
          Combined Props
        </BCDivider>
      );

      const text = getByText("Combined Props");
      await expect.element(text).toBeInTheDocument();

      const divider = container.querySelector(".custom-class");
      expect(divider).toBeTruthy();

      const middleDivider = container.querySelector(".MuiDivider-middle");
      expect(middleDivider).toBeTruthy();

      const leftAlign = container.querySelector(".MuiDivider-textAlignLeft");
      expect(leftAlign).toBeTruthy();
    });

    it("should render vertical divider with multiple props", async () => {
      const { container } = await renderWithTheme(
        <BCDivider
          orientation="vertical"
          flexItem
          light
          sx={{ mx: 2 }}
          data-testid="vertical-divider"
        />
      );

      const divider = container.querySelector('[data-testid="vertical-divider"]');
      expect(divider).toBeTruthy();

      const verticalDivider = container.querySelector(".MuiDivider-vertical");
      expect(verticalDivider).toBeTruthy();

      const flexItem = container.querySelector(".MuiDivider-flexItem");
      expect(flexItem).toBeTruthy();
    });
  });

  describe("Accessibility", () => {
    it("should render as hr element with implicit separator role", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      // HR element has implicit separator role, no need for explicit role attribute
      const divider = container.querySelector("hr.MuiDivider-root");
      expect(divider).toBeTruthy();
    });

    it("should render with custom role", async () => {
      const { container } = await renderWithTheme(<BCDivider role="presentation" />);

      const divider = container.querySelector('[role="presentation"]');
      expect(divider).toBeTruthy();
    });

    it("should render with aria-label", async () => {
      const { container } = await renderWithTheme(<BCDivider aria-label="Section divider" />);

      const divider = container.querySelector('[aria-label="Section divider"]');
      expect(divider).toBeTruthy();
    });

    it("should render with aria-orientation for vertical divider", async () => {
      const { container } = await renderWithTheme(<BCDivider orientation="vertical" flexItem />);

      const divider = container.querySelector(".MuiDivider-vertical");
      expect(divider).toBeTruthy();
    });
  });

  describe("Absolute Positioning", () => {
    it("should render with absolute prop", async () => {
      const { container } = await renderWithTheme(<BCDivider absolute />);

      const divider = container.querySelector(".MuiDivider-absolute");
      expect(divider).toBeTruthy();
    });

    it("should render without absolute by default", async () => {
      const { container } = await renderWithTheme(<BCDivider />);

      const divider = container.querySelector(".MuiDivider-absolute");
      expect(divider).toBeFalsy();
    });
  });
});
