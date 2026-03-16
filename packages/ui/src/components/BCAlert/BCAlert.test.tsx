import { describe, it, expect, vi } from "vitest";
import { render } from "vitest-browser-react";
import { BCAlert } from "./index";
import { ThemeProvider } from "@mui/material/styles";
import { optumThemeLight } from "../../themes";
import React from "react";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

describe("BCAlert", () => {
  const renderWithTheme = (component: React.ReactElement) => {
    return render(<ThemeProvider theme={optumThemeLight}>{component}</ThemeProvider>);
  };

  describe("Rendering", () => {
    it("should render with children text", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlert severity="success">This is a success alert</BCAlert>
      );

      const alertText = getByText("This is a success alert");
      await expect.element(alertText).toBeInTheDocument();
    });

    it("should render with default success severity", async () => {
      const { container } = await renderWithTheme(<BCAlert>Default alert</BCAlert>);

      const alert = container.querySelector(".MuiAlert-root");
      expect(alert).toBeTruthy();
    });

    it("should render with custom data-testid", async () => {
      const { container } = await renderWithTheme(
        <BCAlert data-testid="custom-alert">Alert content</BCAlert>
      );

      const alert = container.querySelector('[data-testid="custom-alert"]');
      expect(alert).toBeTruthy();
    });
  });

  describe("Severity", () => {
    it("should render with success severity", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="success">Success alert</BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-standardSuccess");
      expect(alert).toBeTruthy();
    });

    it("should render with error severity", async () => {
      const { container } = await renderWithTheme(<BCAlert severity="error">Error alert</BCAlert>);

      const alert = container.querySelector(".MuiAlert-standardError");
      expect(alert).toBeTruthy();
    });

    it("should render with warning severity", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="warning">Warning alert</BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-standardWarning");
      expect(alert).toBeTruthy();
    });

    it("should render with info severity", async () => {
      const { container } = await renderWithTheme(<BCAlert severity="info">Info alert</BCAlert>);

      const alert = container.querySelector(".MuiAlert-standardInfo");
      expect(alert).toBeTruthy();
    });
  });

  describe("Variants", () => {
    it("should render with standard variant", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="info" variant="standard">
          Standard alert
        </BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-standard");
      expect(alert).toBeTruthy();
    });

    it("should render with filled variant", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="info" variant="filled">
          Filled alert
        </BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-filled");
      expect(alert).toBeTruthy();
    });

    it("should render with outlined variant", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="info" variant="outlined">
          Outlined alert
        </BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-outlined");
      expect(alert).toBeTruthy();
    });
  });

  describe("Close Button", () => {
    it("should render close button when onClose is provided", async () => {
      const handleClose = vi.fn();
      const { container } = await renderWithTheme(
        <BCAlert onClose={handleClose}>Alert with close</BCAlert>
      );

      const closeButton = container.querySelector(".MuiAlert-action button");
      expect(closeButton).toBeTruthy();
    });

    it("should call onClose when close button is clicked", async () => {
      const handleClose = vi.fn();
      const { container } = await renderWithTheme(
        <BCAlert onClose={handleClose}>Alert with close</BCAlert>
      );

      const closeButton = container.querySelector(".MuiAlert-action button");
      expect(closeButton).toBeTruthy();

      if (closeButton) {
        closeButton.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        expect(handleClose).toHaveBeenCalledTimes(1);
      }
    });

    it("should not render close button when onClose is not provided", async () => {
      const { container } = await renderWithTheme(<BCAlert>Alert without close</BCAlert>);

      const closeButton = container.querySelector(".MuiAlert-action button");
      expect(closeButton).toBeFalsy();
    });
  });

  describe("Icon", () => {
    it("should render with default icon for success", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="success">Success with icon</BCAlert>
      );

      const icon = container.querySelector(".MuiAlert-icon");
      expect(icon).toBeTruthy();
    });

    it("should render with custom icon", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="success" icon={<CheckCircleOutlineIcon data-testid="custom-icon" />}>
          Custom icon alert
        </BCAlert>
      );

      const customIcon = container.querySelector('[data-testid="custom-icon"]');
      expect(customIcon).toBeTruthy();
    });

    it("should render without icon when icon is false", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="success" icon={false}>
          Alert without icon
        </BCAlert>
      );

      const icon = container.querySelector(".MuiAlert-icon");
      expect(icon).toBeFalsy();
    });
  });

  describe("Color", () => {
    it("should render with custom color", async () => {
      const { container } = await renderWithTheme(
        <BCAlert severity="info" color="error">
          Custom color alert
        </BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-root");
      expect(alert).toBeTruthy();
    });
  });

  describe("Styling", () => {
    it("should apply custom sx styles", async () => {
      const { container } = await renderWithTheme(
        <BCAlert sx={{ marginTop: 2, padding: 3 }}>Styled alert</BCAlert>
      );

      const alert = container.querySelector(".MuiAlert-root");
      expect(alert).toBeTruthy();
    });

    it("should render with custom className", async () => {
      const { container } = await renderWithTheme(
        <BCAlert className="custom-alert-class">Custom class alert</BCAlert>
      );

      const alert = container.querySelector(".custom-alert-class");
      expect(alert).toBeTruthy();
    });
  });

  describe("Action", () => {
    it("should render with custom action", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlert action={<button>Undo</button>}>Alert with action</BCAlert>
      );

      const actionButton = getByText("Undo");
      await expect.element(actionButton).toBeInTheDocument();
    });

    it("should render custom action instead of close button", async () => {
      const handleClose = vi.fn();
      const { getByText, container } = await renderWithTheme(
        <BCAlert action={<button>Undo</button>} onClose={handleClose}>
          Alert with action and onClose
        </BCAlert>
      );

      const actionButton = getByText("Undo");
      await expect.element(actionButton).toBeInTheDocument();

      // When action prop is provided, it replaces the default close button
      const closeButton = container.querySelector("button[aria-label='Close']");
      expect(closeButton).toBeFalsy();
    });
  });

  describe("Content", () => {
    it("should render with plain text content", async () => {
      const { getByText } = await renderWithTheme(<BCAlert>Plain text content</BCAlert>);

      const content = getByText("Plain text content");
      await expect.element(content).toBeInTheDocument();
    });

    it("should render with JSX content", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlert>
          <strong>Bold text</strong> and normal text
        </BCAlert>
      );

      const boldText = getByText("Bold text");
      await expect.element(boldText).toBeInTheDocument();
    });

    it("should render with multi-line content", async () => {
      const { getByText } = await renderWithTheme(
        <BCAlert>
          This is a longer message that spans multiple lines to test how the alert component handles
          longer content with proper wrapping and spacing.
        </BCAlert>
      );

      const content = getByText(/This is a longer message/);
      await expect.element(content).toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("should render with role alert", async () => {
      const { container } = await renderWithTheme(<BCAlert>Accessible alert</BCAlert>);

      const alert = container.querySelector('[role="alert"]');
      expect(alert).toBeTruthy();
    });

    it("should have proper aria-label for close button", async () => {
      const handleClose = vi.fn();
      const { container } = await renderWithTheme(
        <BCAlert onClose={handleClose} closeText="Dismiss alert">
          Alert with aria-label
        </BCAlert>
      );

      const closeButton = container.querySelector('[aria-label="Dismiss alert"]');
      expect(closeButton).toBeTruthy();
    });

    it("should use default close text when not provided", async () => {
      const handleClose = vi.fn();
      const { container } = await renderWithTheme(
        <BCAlert onClose={handleClose}>Alert with default close text</BCAlert>
      );

      const closeButton = container.querySelector('[aria-label="Close"]');
      expect(closeButton).toBeTruthy();
    });
  });

  describe("Icon Mapping", () => {
    it("should render with custom iconMapping", async () => {
      const customIconMapping = {
        success: <CheckCircleOutlineIcon data-testid="mapped-icon" />,
      };

      const { container } = await renderWithTheme(
        <BCAlert severity="success" iconMapping={customIconMapping}>
          Custom mapped icon
        </BCAlert>
      );

      const mappedIcon = container.querySelector('[data-testid="mapped-icon"]');
      expect(mappedIcon).toBeTruthy();
    });
  });

  describe("Multiple Props", () => {
    it("should render with multiple combined props", async () => {
      const handleClose = vi.fn();
      const { getByText, container } = await renderWithTheme(
        <BCAlert
          severity="warning"
          variant="outlined"
          onClose={handleClose}
          sx={{ marginTop: 2 }}
          className="multi-prop-alert"
        >
          Alert with multiple props
        </BCAlert>
      );

      const content = getByText("Alert with multiple props");
      await expect.element(content).toBeInTheDocument();

      const alert = container.querySelector(".multi-prop-alert");
      expect(alert).toBeTruthy();

      const outlined = container.querySelector(".MuiAlert-outlined");
      expect(outlined).toBeTruthy();
    });
  });

  describe("Empty State", () => {
    it("should render without children", async () => {
      const { container } = await renderWithTheme(<BCAlert />);

      const alert = container.querySelector(".MuiAlert-root");
      expect(alert).toBeTruthy();
    });
  });
});
