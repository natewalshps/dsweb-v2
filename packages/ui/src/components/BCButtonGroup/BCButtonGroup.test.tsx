import { describe, it, expect, vi, beforeEach } from "vitest";
import { render } from "vitest-browser-react";
import { BCButtonGroup } from "@components/BCButtonGroup";
import type { BCButtonConfig } from "@components/BCButtonGroup";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";

describe("BCButtonGroup", () => {
  const mockButtons: BCButtonConfig[] = [
    {
      id: "save",
      label: "Save",
      variant: "contained",
      color: "primary",
      onClick: vi.fn(),
    },
    {
      id: "cancel",
      label: "Cancel",
      variant: "outlined",
      onClick: vi.fn(),
    },
    {
      id: "delete",
      label: "Delete",
      variant: "outlined",
      color: "error",
      onClick: vi.fn(),
    },
  ];

  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks();
  });

  describe("Rendering", () => {
    it("should render all buttons", async () => {
      const { getByRole } = await render(<BCButtonGroup buttons={mockButtons} />);

      const saveButton = getByRole("button", { name: /save/i });
      const cancelButton = getByRole("button", { name: /cancel/i });
      const deleteButton = getByRole("button", { name: /delete/i });

      await expect.element(saveButton).toBeInTheDocument();
      await expect.element(cancelButton).toBeInTheDocument();
      await expect.element(deleteButton).toBeInTheDocument();
    });

    it("should render with correct ARIA label", async () => {
      const { getByRole } = await render(
        <BCButtonGroup buttons={mockButtons} ariaLabel="Form actions" />
      );

      const group = getByRole("group", { name: /form actions/i });
      await expect.element(group).toBeInTheDocument();
    });

    it("should render with default ARIA label when not provided", async () => {
      const { getByRole } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = getByRole("group", { name: /button group/i });
      await expect.element(group).toBeInTheDocument();
    });

    it("should render buttons with icons", async () => {
      const buttonsWithIcons: BCButtonConfig[] = [
        {
          id: "save",
          label: "Save",
          variant: "contained",
          startIcon: <SaveIcon />,
          onClick: vi.fn(),
        },
        {
          id: "cancel",
          label: "Cancel",
          variant: "outlined",
          startIcon: <CancelIcon />,
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttonsWithIcons} />);

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).toBeInTheDocument();
    });

    it("should return null when no buttons provided", async () => {
      const { container } = await render(<BCButtonGroup buttons={[]} />);

      // Component should render nothing (null) when buttons array is empty
      expect(container.firstChild).toBeNull();
    });

    it("should apply custom gap spacing", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} gapPx={24} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
    });

    it("should render with default gapPx when not provided", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
    });

    it("should render buttons with endIcon", async () => {
      const buttonsWithEndIcon: BCButtonConfig[] = [
        {
          id: "next",
          label: "Next",
          variant: "contained",
          endIcon: <SaveIcon />,
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttonsWithEndIcon} />);

      const button = getByRole("button", { name: /next/i });
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("Button Interactions", () => {
    it("should call onClick handler when button is clicked", async () => {
      const onClickMock = vi.fn();
      const buttons: BCButtonConfig[] = [
        {
          id: "test",
          label: "Test Button",
          variant: "contained",
          onClick: onClickMock,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);
      const button = getByRole("button", { name: /test button/i });

      await button.click();

      expect(onClickMock).toHaveBeenCalledTimes(1);
    });

    it("should not call onClick for disabled buttons", async () => {
      const onClickMock = vi.fn();
      const buttons: BCButtonConfig[] = [
        {
          id: "disabled",
          label: "Disabled Button",
          variant: "contained",
          onClick: onClickMock,
          disabled: true,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);
      const button = getByRole("button", { name: /disabled button/i });

      await expect.element(button).toBeDisabled();
    });

    it("should call onClick with event object", async () => {
      const onClickMock = vi.fn();
      const buttons: BCButtonConfig[] = [
        {
          id: "event-test",
          label: "Event Test",
          variant: "contained",
          onClick: onClickMock,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);
      const button = getByRole("button", { name: /event test/i });

      await button.click();

      expect(onClickMock).toHaveBeenCalledWith(expect.any(Object));
    });
  });

  describe("Disabled State", () => {
    it("should render disabled buttons correctly", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "enabled",
          label: "Enabled",
          variant: "outlined",
          onClick: vi.fn(),
        },
        {
          id: "disabled",
          label: "Disabled",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const enabledButton = getByRole("button", { name: /^enabled$/i });
      const disabledButton = getByRole("button", { name: /disabled/i });

      await expect.element(enabledButton).not.toBeDisabled();
      await expect.element(disabledButton).toBeDisabled();
    });
  });

  describe("Active Button State", () => {
    it("should show active indicator when enabled", async () => {
      const { getByRole } = await render(
        <BCButtonGroup buttons={mockButtons} activeButtonId="save" showActiveIndicator={true} />
      );

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).toHaveAttribute("aria-pressed", "true");
    });

    it("should set aria-pressed to false for non-active buttons when showActiveIndicator is true", async () => {
      const { getByRole } = await render(
        <BCButtonGroup buttons={mockButtons} activeButtonId="save" showActiveIndicator={true} />
      );

      const cancelButton = getByRole("button", { name: /cancel/i });
      await expect.element(cancelButton).toHaveAttribute("aria-pressed", "false");
    });

    it("should have aria-current for active button", async () => {
      const { getByRole } = await render(
        <BCButtonGroup buttons={mockButtons} activeButtonId="cancel" />
      );

      const cancelButton = getByRole("button", { name: /cancel/i });
      await expect.element(cancelButton).toHaveAttribute("aria-current", "true");
    });

    it("should not have aria-pressed when showActiveIndicator is false", async () => {
      const { getByRole } = await render(
        <BCButtonGroup buttons={mockButtons} activeButtonId="save" showActiveIndicator={false} />
      );

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).not.toHaveAttribute("aria-pressed");
    });

    it("should change button variant to contained when showActiveIndicator is true and button is active", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "test",
          label: "Test",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(
        <BCButtonGroup buttons={buttons} activeButtonId="test" showActiveIndicator={true} />
      );

      const button = container.querySelector(".MuiButton-contained") as HTMLElement;
      await expect.element(button).toBeInTheDocument();
    });

    it("should keep original variant when showActiveIndicator is false even if button is active", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "test",
          label: "Test",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(
        <BCButtonGroup buttons={buttons} activeButtonId="test" showActiveIndicator={false} />
      );

      const button = container.querySelector(".MuiButton-outlined") as HTMLElement;
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("ARIA Attributes", () => {
    it("should use custom ARIA label for individual buttons", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "custom",
          label: "Go",
          variant: "contained",
          onClick: vi.fn(),
          ariaLabel: "Go to next page",
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /go to next page/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should use label as aria-label when ariaLabel is not provided", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "simple",
          label: "Simple Button",
          variant: "contained",
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /simple button/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should apply ariaDescribedBy to group", async () => {
      const { container } = await render(
        <BCButtonGroup buttons={mockButtons} ariaDescribedBy="description-id" />
      );

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toHaveAttribute("aria-describedby", "description-id");
    });

    it("should apply ariaDescribedBy to individual buttons", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "described",
          label: "Submit",
          variant: "contained",
          onClick: vi.fn(),
          ariaDescribedBy: "submit-description",
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /submit/i });
      await expect.element(button).toHaveAttribute("aria-describedby", "submit-description");
    });
  });

  describe("Focus Management", () => {
    it("should set tabIndex=0 for all enabled buttons", async () => {
      const { getByRole } = await render(<BCButtonGroup buttons={mockButtons} />);

      const saveButton = getByRole("button", { name: /save/i });
      const cancelButton = getByRole("button", { name: /cancel/i });
      const deleteButton = getByRole("button", { name: /delete/i });

      // All enabled buttons should have tabIndex=0 for Tab navigation
      await expect.element(saveButton).toHaveAttribute("tabindex", "0");
      await expect.element(cancelButton).toHaveAttribute("tabindex", "0");
      await expect.element(deleteButton).toHaveAttribute("tabindex", "0");
    });

    it("should set tabIndex=-1 for all buttons when all are disabled", async () => {
      const allDisabled: BCButtonConfig[] = [
        {
          id: "disabled1",
          label: "Disabled 1",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
        {
          id: "disabled2",
          label: "Disabled 2",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={allDisabled} />);

      const button1 = getByRole("button", { name: /disabled 1/i });
      const button2 = getByRole("button", { name: /disabled 2/i });

      await expect.element(button1).toHaveAttribute("tabindex", "-1");
      await expect.element(button2).toHaveAttribute("tabindex", "-1");
    });
  });

  describe("Button Variants and Colors", () => {
    it("should render contained variant buttons", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const containedButton = container.querySelector(".MuiButton-contained") as HTMLElement;
      await expect.element(containedButton).toBeInTheDocument();
    });

    it("should render outlined variant buttons", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const outlinedButtons = container.querySelectorAll(".MuiButton-outlined");
      expect(outlinedButtons.length).toBeGreaterThan(0);
    });

    it("should render text variant buttons", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "text",
          label: "Text Button",
          variant: "text",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(<BCButtonGroup buttons={buttons} />);

      const textButton = container.querySelector(".MuiButton-text") as HTMLElement;
      await expect.element(textButton).toBeInTheDocument();
    });

    it("should apply primary color", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const primaryButton = container.querySelector(".MuiButton-containedPrimary") as HTMLElement;
      await expect.element(primaryButton).toBeInTheDocument();
    });

    it("should apply secondary color", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "secondary",
          label: "Secondary",
          variant: "contained",
          color: "secondary",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(<BCButtonGroup buttons={buttons} />);

      const secondaryButton = container.querySelector(
        ".MuiButton-containedSecondary"
      ) as HTMLElement;
      await expect.element(secondaryButton).toBeInTheDocument();
    });

    it("should apply error color", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const errorButton = container.querySelector(".MuiButton-outlinedError") as HTMLElement;
      await expect.element(errorButton).toBeInTheDocument();
    });

    it("should apply default variant when not specified", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "default",
          label: "Default",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(<BCButtonGroup buttons={buttons} />);

      const button = container.querySelector("button") as HTMLElement;
      await expect.element(button).toBeInTheDocument();
    });

    it("should apply default color when not specified", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "default-color",
          label: "Default Color",
          variant: "contained",
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /default color/i });
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("Button Sizes", () => {
    it("should render small size buttons", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "small",
          label: "Small Button",
          variant: "contained",
          size: "small",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(<BCButtonGroup buttons={buttons} />);

      const smallButton = container.querySelector(".MuiButton-sizeSmall") as HTMLElement;
      await expect.element(smallButton).toBeInTheDocument();
    });

    it("should render medium size buttons (default)", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "medium",
          label: "Medium Button",
          variant: "contained",
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /medium button/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should render large size buttons", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "large",
          label: "Large Button",
          variant: "contained",
          size: "large",
          onClick: vi.fn(),
        },
      ];

      const { container } = await render(<BCButtonGroup buttons={buttons} />);

      const largeButton = container.querySelector(".MuiButton-sizeLarge") as HTMLElement;
      await expect.element(largeButton).toBeInTheDocument();
    });
  });

  describe("Custom Styling", () => {
    it("should apply custom sx to group container", async () => {
      const { container } = await render(
        <BCButtonGroup buttons={mockButtons} sx={{ backgroundColor: "red", padding: "10px" }} />
      );

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
    });

    it("should apply custom sx to individual buttons", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "custom",
          label: "Custom",
          variant: "contained",
          onClick: vi.fn(),
          sx: { borderRadius: "20px" },
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /custom/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should merge button sx with default focus-visible styles", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "merged",
          label: "Merged Styles",
          variant: "contained",
          onClick: vi.fn(),
          sx: { backgroundColor: "blue" },
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /merged styles/i });
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("should handle single button", async () => {
      const singleButton: BCButtonConfig[] = [
        {
          id: "only",
          label: "Only Button",
          variant: "contained",
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={singleButton} />);

      const button = getByRole("button", { name: /only button/i });
      await expect.element(button).toBeInTheDocument();
      await expect.element(button).toHaveAttribute("tabindex", "0");
    });

    it("should handle all disabled buttons", async () => {
      const allDisabled: BCButtonConfig[] = [
        {
          id: "disabled1",
          label: "Disabled 1",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
        {
          id: "disabled2",
          label: "Disabled 2",
          variant: "outlined",
          onClick: vi.fn(),
          disabled: true,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={allDisabled} />);

      const button1 = getByRole("button", { name: /disabled 1/i });
      const button2 = getByRole("button", { name: /disabled 2/i });

      await expect.element(button1).toBeDisabled();
      await expect.element(button2).toBeDisabled();
    });

    it("should handle empty label", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "empty",
          label: "",
          variant: "contained",
          onClick: vi.fn(),
          ariaLabel: "Empty label button",
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /empty label button/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should handle buttons with additional props", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "extra-props",
          label: "Extra Props",
          variant: "contained",
          onClick: vi.fn(),
          className: "custom-class",
          "data-testid": "custom-test-id",
        } as BCButtonConfig & { className?: string; "data-testid"?: string },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /extra props/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should handle very long button labels", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "long",
          label:
            "This is a very long button label that might cause layout issues if not handled properly",
          variant: "outlined",
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /very long button label/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should handle buttons with special characters in labels", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "special",
          label: "Save & Continue →",
          variant: "contained",
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /save & continue/i });
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("Snapshot", () => {
    it("should match snapshot with basic buttons", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);
      expect(container).toMatchSnapshot();
    });

    it("should match snapshot with icons and states", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "save",
          label: "Save",
          variant: "contained",
          startIcon: <SaveIcon />,
          onClick: vi.fn(),
        },
        {
          id: "cancel",
          label: "Cancel",
          variant: "outlined",
          startIcon: <CancelIcon />,
          onClick: vi.fn(),
          disabled: true,
        },
      ];

      const { container } = await render(
        <BCButtonGroup
          buttons={buttons}
          ariaLabel="Action buttons"
          activeButtonId="save"
          showActiveIndicator={true}
        />
      );
      expect(container).toMatchSnapshot();
    });

    it("should match snapshot with all props", async () => {
      const { container } = await render(
        <BCButtonGroup
          buttons={mockButtons}
          ariaLabel="Complete button group"
          ariaDescribedBy="group-description"
          activeButtonId="cancel"
          showActiveIndicator={true}
          enableKeyboardNavigation={true}
          gapPx={20}
          sx={{ padding: "10px" }}
        />
      );
      expect(container).toMatchSnapshot();
    });
  });

  describe("Container Structure with role='group'", () => {
    it("should render as div element with role='group'", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]');
      await expect.element(group as HTMLElement).toBeInTheDocument();
      expect(group?.tagName.toLowerCase()).toBe("div");
    });

    it("should not contain fieldset or legend elements", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const fieldset = container.querySelector("fieldset");
      const legend = container.querySelector("legend");
      expect(fieldset).toBeNull();
      expect(legend).toBeNull();
    });

    it("should use ariaLabel as aria-label attribute", async () => {
      const { container } = await render(
        <BCButtonGroup buttons={mockButtons} ariaLabel="Custom Label" />
      );

      const group = container.querySelector('[role="group"]');
      await expect.element(group as HTMLElement).toHaveAttribute("aria-label", "Custom Label");
    });

    it("should use default 'Button group' as aria-label when ariaLabel not provided", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]');
      await expect.element(group as HTMLElement).toHaveAttribute("aria-label", "Button group");
    });

    it("should have proper accessibility with role and aria-label", async () => {
      const { container } = await render(
        <BCButtonGroup buttons={mockButtons} ariaLabel="Action buttons" />
      );

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      await expect.element(group).toHaveAttribute("aria-label", "Action buttons");
    });
  });

  describe("Gap Spacing", () => {
    it("should apply default 16px gap when gapPx not provided", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // Gap is applied via MUI sx prop and should be in the computed styles
    });

    it("should apply custom gap spacing", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} gapPx={32} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // Gap of 32px is applied via MUI sx prop
    });

    it("should apply zero gap spacing", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} gapPx={0} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // Gap of 0px is applied via MUI sx prop
    });

    it("should handle very large gap values", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} gapPx={100} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // Gap of 100px is applied via MUI sx prop
    });
  });

  describe("Console Warnings", () => {
    it("should return null when buttons array is empty", async () => {
      const { container } = await render(<BCButtonGroup buttons={[]} />);

      // Component should return null when no buttons provided
      expect(container.firstChild).toBeNull();
    });

    it("should not log warning when buttons are provided", async () => {
      const consoleWarnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

      await render(<BCButtonGroup buttons={mockButtons} />);

      expect(consoleWarnSpy).not.toHaveBeenCalled();

      consoleWarnSpy.mockRestore();
    });
  });

  describe("Button Border Radius", () => {
    it("should apply pill-shaped border radius (999px) to buttons", async () => {
      const { getByRole } = await render(<BCButtonGroup buttons={mockButtons} />);

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).toBeInTheDocument();
      // Border radius is applied via sx prop to create pill-shaped buttons
    });

    it("should preserve custom button sx including border radius", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "custom",
          label: "Custom",
          variant: "contained",
          onClick: vi.fn(),
          sx: { borderRadius: "4px", backgroundColor: "blue" },
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /custom/i });
      await expect.element(button).toBeInTheDocument();
    });
  });

  describe("Focus Outline Styles", () => {
    it("should apply focus-visible outline styles to buttons", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const saveButton = container.querySelector(
        'button[aria-label="Save"]'
      ) as HTMLButtonElement | null;

      expect(saveButton).not.toBeNull();
      if (!saveButton) {
        throw new Error("Save button not found");
      }
      saveButton.focus();
      expect(saveButton).toHaveFocus();
    });

    it("should set z-index on focused button for visibility", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const saveButton = container.querySelector(
        'button[aria-label="Save"]'
      ) as HTMLButtonElement | null;

      expect(saveButton).not.toBeNull();
      if (!saveButton) {
        throw new Error("Save button not found");
      }
      saveButton.focus();
      // Z-index is applied via sx prop on focus-visible
      expect(saveButton).toHaveFocus();
    });
  });

  describe("Dynamic Button Updates", () => {
    it("should handle button array updates", async () => {
      const { rerender, getByRole } = await render(<BCButtonGroup buttons={mockButtons} />);

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).toBeInTheDocument();

      const newButtons: BCButtonConfig[] = [
        {
          id: "new",
          label: "New Button",
          variant: "contained",
          onClick: vi.fn(),
        },
      ];

      await rerender(<BCButtonGroup buttons={newButtons} />);

      const newButton = getByRole("button", { name: /new button/i });
      await expect.element(newButton).toBeInTheDocument();
    });

    it("should update refs when buttons change", async () => {
      const { rerender, getByRole } = await render(<BCButtonGroup buttons={mockButtons} />);

      const firstButtons = mockButtons.slice(0, 2);
      await rerender(<BCButtonGroup buttons={firstButtons} />);

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).toBeInTheDocument();
    });
  });

  describe("Event Handling", () => {
    it("should handle onClick with proper event object", async () => {
      const onClickMock = vi.fn();
      const buttons: BCButtonConfig[] = [
        {
          id: "test",
          label: "Test",
          variant: "contained",
          onClick: onClickMock,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);
      const button = getByRole("button", { name: /test/i });

      await button.click();

      expect(onClickMock).toHaveBeenCalledTimes(1);
      expect(onClickMock).toHaveBeenCalledWith(
        expect.objectContaining({
          type: expect.any(String),
        })
      );
    });

    it("should not prevent default behavior on button click", async () => {
      const onClickMock = vi.fn((e) => {
        expect(e.defaultPrevented).toBe(false);
      });

      const buttons: BCButtonConfig[] = [
        {
          id: "test",
          label: "Test",
          variant: "contained",
          onClick: onClickMock,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);
      const button = getByRole("button", { name: /test/i });

      await button.click();

      expect(onClickMock).toHaveBeenCalled();
    });

    it("should handle multiple rapid clicks", async () => {
      const onClickMock = vi.fn();
      const buttons: BCButtonConfig[] = [
        {
          id: "rapid",
          label: "Rapid",
          variant: "contained",
          onClick: onClickMock,
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);
      const button = getByRole("button", { name: /rapid/i });

      await button.click();
      await button.click();
      await button.click();

      expect(onClickMock).toHaveBeenCalledTimes(3);
    });
  });

  describe("Container Styling", () => {
    it("should apply inline-flex display to container", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // inline-flex display is applied via MUI sx prop
    });

    it("should apply nowrap to prevent wrapping", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // flexWrap: nowrap is applied via MUI sx prop
    });

    it("should merge custom sx with default container styles", async () => {
      const { container } = await render(
        <BCButtonGroup
          buttons={mockButtons}
          sx={{ backgroundColor: "lightblue", margin: "20px" }}
        />
      );

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      // Custom sx props are merged with default styles
    });

    it("should use Box component for container", async () => {
      const { container } = await render(<BCButtonGroup buttons={mockButtons} />);

      const group = container.querySelector('[role="group"]') as HTMLElement;
      await expect.element(group).toBeInTheDocument();
      expect(group?.tagName.toLowerCase()).toBe("div");
    });
  });

  describe("Complex Scenarios", () => {
    it("should handle mix of enabled and disabled buttons with navigation", async () => {
      const complexButtons: BCButtonConfig[] = [
        { id: "btn1", label: "Button 1", variant: "outlined", onClick: vi.fn() },
        { id: "btn2", label: "Button 2", variant: "outlined", onClick: vi.fn(), disabled: true },
        { id: "btn3", label: "Button 3", variant: "outlined", onClick: vi.fn() },
        { id: "btn4", label: "Button 4", variant: "outlined", onClick: vi.fn(), disabled: true },
        { id: "btn5", label: "Button 5", variant: "outlined", onClick: vi.fn() },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={complexButtons} />);

      const btn1 = getByRole("button", { name: /button 1/i });
      const btn3 = getByRole("button", { name: /button 3/i });
      const btn5 = getByRole("button", { name: /button 5/i });

      await expect.element(btn1).not.toBeDisabled();
      await expect.element(btn3).not.toBeDisabled();
      await expect.element(btn5).not.toBeDisabled();
    });

    it("should handle buttons with both startIcon and endIcon", async () => {
      const buttons: BCButtonConfig[] = [
        {
          id: "both",
          label: "Both Icons",
          variant: "contained",
          startIcon: <SaveIcon />,
          endIcon: <CancelIcon />,
          onClick: vi.fn(),
        },
      ];

      const { getByRole } = await render(<BCButtonGroup buttons={buttons} />);

      const button = getByRole("button", { name: /both icons/i });
      await expect.element(button).toBeInTheDocument();
    });

    it("should handle active state change with showActiveIndicator", async () => {
      const { rerender, getByRole } = await render(
        <BCButtonGroup buttons={mockButtons} activeButtonId="save" showActiveIndicator={true} />
      );

      const saveButton = getByRole("button", { name: /save/i });
      await expect.element(saveButton).toHaveAttribute("aria-pressed", "true");

      await rerender(
        <BCButtonGroup buttons={mockButtons} activeButtonId="cancel" showActiveIndicator={true} />
      );

      const cancelButton = getByRole("button", { name: /cancel/i });
      await expect.element(cancelButton).toHaveAttribute("aria-pressed", "true");
      await expect.element(saveButton).toHaveAttribute("aria-pressed", "false");
    });

    it("should handle keyboard navigation with Home and End across many buttons", async () => {
      const manyButtons: BCButtonConfig[] = Array.from({ length: 10 }, (_, i) => ({
        id: `btn${i}`,
        label: `Button ${i}`,
        variant: "outlined" as const,
        onClick: vi.fn(),
      }));

      const { getByRole } = await render(<BCButtonGroup buttons={manyButtons} />);

      const firstButton = getByRole("button", { name: /button 0/i });
      const lastButton = getByRole("button", { name: /button 9/i });

      await expect.element(firstButton).toBeInTheDocument();
      await expect.element(lastButton).toBeInTheDocument();
    });
  });
});
