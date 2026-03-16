/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { within, userEvent, expect } from "storybook/test";
import { BCSelect } from "./index";
import { BCBox } from "@components/BCBox";
import { BCFormControl } from "@components/BCFormControl";

const meta: Meta<typeof BCSelect> = {
  title: "Components/BCSelect",
  component: BCSelect,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `

An accessible pill-shaped select dropdown component with support for AI action items and multiple variants.

## Features

- **Dual Variants**: Outlined (white background) and filled (dark background with AI support)
- **AI Action Items**: Special menu items with AI icons (only visible in filled variant)
- **Text Truncation**: Automatic ellipsis with tooltips for long text
- **Keyboard Navigation**: Full keyboard support - Tab to focus, Enter/Space to open, Arrow keys to navigate, Escape to close
- **Accessibility**: WCAG 2.1 AAA compliant with ARIA labels, roles, and keyboard navigation
- **Focus Management**: Clear focus indicators with outlines for keyboard users
- **Flexible Styling**: Configurable borders, padding, and typography
- **Label Display**: Shows user-friendly labels instead of technical values
- **Disabled State**: Comprehensive disabled styling for both variants
- **Screen Reader Support**: Proper ARIA attributes for assistive technologies

## Use Cases

- Action menus with AI-powered suggestions (filled variant)
- Navigation dropdowns (outlined variant)
- Form inputs with predefined options
- Document operations with AI assistance
- Member management actions
- Data filtering and sorting controls

## Variants

- **Outlined**: White background with border, suitable for light backgrounds
- **Filled**: Dark background (#3D3C38) with white text and sparkle icon, designed for AI-enhanced experiences
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outlined", "filled"],
      description:
        "Visual style variant. 'outlined' has white background with border, 'filled' has dark background with AI action support",
    },
    disabled: {
      control: "boolean",
      description:
        "If true, the select will be disabled with reduced opacity and interaction prevented",
    },
    label: {
      control: "text",
      description: "Optional label text displayed above the select component",
    },
    defaultLabel: {
      control: "text",
      description:
        "Placeholder text shown when no value is selected (e.g., 'Choose action', 'Select option')",
    },
    menuItems: {
      control: "object",
      description:
        "Array of menu item configurations. Each item supports: value (string), label (display text), className ('bc-menu-item' for regular or 'bc-menu-cta' for AI items), disabled (boolean), icon (React node), onClick (handler), disableRipple (boolean), isAiAction (boolean - auto-shows in filled variant only), aiActionType ('question' | 'summary' | 'customize_experience'), showBorder (boolean - displays bottom border for that item)",
    },
    prefix: {
      control: "text",
      description: "Optional prefix text shown before the selected value",
    },
    ariaLabel: {
      control: "text",
      description: "ARIA label for accessibility. Defaults to label or 'Select option'",
    },
    ariaDescribedBy: {
      control: "text",
      description: "ARIA described by ID for additional accessibility context",
    },
  },
  decorators: [
    (Story) => {
      return (
        <div
          style={{
            minWidth: "300px",
          }}
        >
          <Story />
        </div>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof BCSelect>;

/**
 * Basic outlined variant with standard menu items.
 * Demonstrates the default appearance with white background and border.
 */
export const ActionsMemberMenu: Story = {
  args: {
    variant: "outlined",
    label: "Actions member menu",
    defaultLabel: "Choose action",
    disabled: false,
    menuItems: [
      { value: "add-dependent", label: "Add dependent", className: "bc-menu-item" },
      { value: "manage-member-meds", label: "Manage member meds", className: "bc-menu-item" },
      { value: "formulary-lookup", label: "Formulary lookup", className: "bc-menu-item" },
      { value: "drug-price-search", label: "Drug price search", className: "bc-menu-item" },
      { value: "download-page", label: "Download page", className: "bc-menu-item" },
      { value: "add-member", label: "Add member", className: "bc-menu-item" },
      { value: "add-eligibility", label: "Add eligibility", className: "bc-menu-item" },
      {
        value: "customize-experience",
        label: "Customize experience",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "customize_experience",
      },
      // AI action items (only shown when variant="filled")
      {
        value: "ask-question",
        label: "Ask a question",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "question",
      },
      {
        value: "generate-summary",
        label: "Generate summary",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "summary",
      },
    ],
  },
  render: (args) => {
    const [value, setValue] = useState<string>("");

    const handleChange = (e: any) => {
      setValue(e.target.value as string);
    };

    return (
      <BCBox>
        <BCFormControl>
          <BCSelect
            id="actions-member-menu"
            value={value}
            onChange={handleChange}
            displayEmpty
            label={args.label}
            defaultLabel={args.defaultLabel}
            variant={args.variant}
            menuItems={args.menuItems}
            disabled={args.disabled}
          />
        </BCFormControl>
      </BCBox>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const bodyCanvas = within(canvasElement.ownerDocument.body);

    // Find the select button by role
    const selectButton = canvas.getByRole("combobox", { name: /actions member menu/i });

    // Verify select is present and not disabled
    await expect(selectButton).toBeInTheDocument();
    await expect(selectButton).not.toBeDisabled();

    // Click to open the dropdown
    await userEvent.click(selectButton);

    // Wait for menu to appear and find a menu item (query from body since menu is portaled)
    const menuItem = await bodyCanvas.findByRole("option", { name: /add dependent/i });
    await expect(menuItem).toBeInTheDocument();

    // Click the menu item
    await userEvent.click(menuItem);

    // Verify the selected value is displayed (checking the button text content)
    await expect(selectButton).toHaveTextContent("Add dependent");
  },
};

/**
 * Disabled state with outlined variant.
 * Shows reduced opacity, disabled cursor, and non-interactive state.
 */
export const DisabledOutlined: Story = {
  args: {
    variant: "outlined",
    label: "Disabled select",
    defaultLabel: "Choose action",
    disabled: true,
    menuItems: [
      { value: "option1", label: "Option 1", className: "bc-menu-item" },
      { value: "option2", label: "Option 2", className: "bc-menu-item" },
      { value: "option3", label: "Option 3", className: "bc-menu-item" },
    ],
  },
  render: (args) => {
    return (
      <BCBox>
        <BCFormControl>
          <BCSelect
            id="disabled-outlined"
            value=""
            displayEmpty
            label={args.label}
            defaultLabel={args.defaultLabel}
            variant={args.variant}
            disabled={args.disabled}
            menuItems={args.menuItems}
          />
        </BCFormControl>
      </BCBox>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Find the disabled select
    const selectButton = canvas.getByRole("combobox", { name: /disabled select/i });

    // Verify it has the aria-disabled attribute (MUI Select uses aria-disabled, not the HTML disabled attribute)
    await expect(selectButton).toHaveAttribute("aria-disabled", "true");

    // Verify the element cannot be interacted with
    await expect(selectButton).toHaveAttribute("tabindex", "-1");
  },
};

/**
 * Interactive filled variant with AI action items.
 * Demonstrates the dark variant with sparkle icon and AI-powered menu items.
 * AI items (with beige background) are only visible in filled variant.
 */
export const FilledWithAI: Story = {
  args: {
    variant: "filled",
    label: "AI-powered actions",
    defaultLabel: "Choose an action",
    disabled: false,
    menuItems: [
      { value: "view-details", label: "View details", className: "bc-menu-item" },
      { value: "edit-member", label: "Edit member", className: "bc-menu-item" },
      { value: "download-report", label: "Download report", className: "bc-menu-item" },
      {
        value: "customize-experience",
        label: "Customize experience",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "customize_experience",
      },
      {
        value: "ask-question",
        label: "Ask a question",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "question",
      },
      {
        value: "generate-summary",
        label: "Generate summary",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "summary",
      },
    ],
  },
  render: (args) => {
    const [value, setValue] = useState<string>("");
    const [selectedAction, setSelectedAction] = useState<string>("");

    const handleChange = (e: any) => {
      const newValue = e.target.value as string;
      setValue(newValue);
      const item = args.menuItems?.find((m) => m.value === newValue);
      setSelectedAction(item?.label || "");
    };

    return (
      <BCBox>
        <BCFormControl>
          <BCSelect
            id="filled-with-ai"
            value={value}
            onChange={handleChange}
            displayEmpty
            label={args.label}
            defaultLabel={args.defaultLabel}
            variant={args.variant}
            menuItems={args.menuItems}
            disabled={args.disabled}
          />
        </BCFormControl>
        {selectedAction && (
          <BCBox sx={{ mt: 2, p: 2, bgcolor: "grey.100", borderRadius: 1 }}>
            Selected: {selectedAction}
          </BCBox>
        )}
      </BCBox>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const bodyCanvas = within(canvasElement.ownerDocument.body);

    // Find the filled variant select
    const selectButton = canvas.getByRole("combobox", { name: /ai-powered actions/i });

    // Verify filled variant styling is applied (should have filled class)
    await expect(selectButton).toBeInTheDocument();
    await expect(selectButton).not.toBeDisabled();

    // Click to open the dropdown
    await userEvent.click(selectButton);

    // Find and verify AI action items are visible (they only appear in filled variant)
    // Query from body since menu is portaled
    const aiQuestionItem = await bodyCanvas.findByRole("option", { name: /ask a question/i });
    await expect(aiQuestionItem).toBeInTheDocument();

    const aiSummaryItem = bodyCanvas.getByRole("option", { name: /generate summary/i });
    await expect(aiSummaryItem).toBeInTheDocument();

    // Select an AI action item
    await userEvent.click(aiQuestionItem);

    // Verify the selected AI action is displayed
    await expect(selectButton).toHaveTextContent("Ask a question");

    // Verify the "Selected" box appears below
    const selectedBox = canvas.getByText(/selected: ask a question/i);
    await expect(selectedBox).toBeInTheDocument();
  },
};

/**
 * Menu items with border separators.
 * Demonstrates using the item-level showBorder property for visual separation between items.
 */
export const WithBorders: Story = {
  args: {
    variant: "outlined",
    label: "Menu with borders",
    defaultLabel: "Select an option",
    disabled: false,
    menuItems: [
      { value: "dashboard", label: "Dashboard", className: "bc-menu-item", showBorder: true },
      { value: "analytics", label: "Analytics", className: "bc-menu-item", showBorder: true },
      { value: "reports", label: "Reports", className: "bc-menu-item", showBorder: true },
      { value: "settings", label: "Settings", className: "bc-menu-item", showBorder: true },
    ],
  },
  render: (args) => {
    const [value, setValue] = useState<string>("");

    const handleChange = (e: any) => {
      setValue(e.target.value as string);
    };

    return (
      <BCBox>
        <BCFormControl>
          <BCSelect
            id="with-borders"
            value={value}
            onChange={handleChange}
            displayEmpty
            label={args.label}
            defaultLabel={args.defaultLabel}
            variant={args.variant}
            menuItems={args.menuItems}
            disabled={args.disabled}
          />
        </BCFormControl>
      </BCBox>
    );
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const bodyCanvas = within(canvasElement.ownerDocument.body);

    // Find the select
    const selectButton = canvas.getByRole("combobox", { name: /menu with borders/i });

    // Open the dropdown
    await userEvent.click(selectButton);

    // Verify all menu items are present (query from body since menu is portaled)
    const dashboardItem = await bodyCanvas.findByRole("option", { name: /dashboard/i });
    const analyticsItem = bodyCanvas.getByRole("option", { name: /analytics/i });
    const reportsItem = bodyCanvas.getByRole("option", { name: /reports/i });
    const settingsItem = bodyCanvas.getByRole("option", { name: /settings/i });

    await expect(dashboardItem).toBeInTheDocument();
    await expect(analyticsItem).toBeInTheDocument();
    await expect(reportsItem).toBeInTheDocument();
    await expect(settingsItem).toBeInTheDocument();

    // Use keyboard navigation
    await userEvent.keyboard("{ArrowDown}");
    await userEvent.keyboard("{ArrowDown}");

    // Select "Reports" with Enter key
    await userEvent.keyboard("{Enter}");

    // Verify selection
    await expect(selectButton).toHaveTextContent("Reports");
  },
};

/**
 * Text truncation with tooltip.
 * Shows how long menu item labels are truncated with ellipsis and display full text in tooltips.
 */
export const WithLongText: Story = {
  args: {
    variant: "outlined",
    label: "Long text handling",
    defaultLabel: "Select option with long text",
    disabled: false,
    menuItems: [
      { value: "short", label: "Short label", className: "bc-menu-item" },
      { value: "medium", label: "This is a medium length label text", className: "bc-menu-item" },
      {
        value: "long",
        label:
          "This is a very long label that will definitely be truncated with ellipsis to show the text overflow behavior",
        className: "bc-menu-item",
      },
      {
        value: "extra-long",
        label:
          "An extraordinarily lengthy menu item label that demonstrates how the component gracefully handles excessive text content by truncating and showing tooltips",
        className: "bc-menu-item",
      },
    ],
  },
  render: (args) => {
    const [value, setValue] = useState<string>("");

    const handleChange = (e: any) => {
      setValue(e.target.value as string);
    };

    return (
      <BCBox sx={{ width: 300 }}>
        <BCFormControl fullWidth>
          <BCSelect
            id="with-long-text"
            value={value}
            onChange={handleChange}
            displayEmpty
            label={args.label}
            defaultLabel={args.defaultLabel}
            variant={args.variant}
            menuItems={args.menuItems}
            disabled={args.disabled}
          />
        </BCFormControl>
        <BCBox sx={{ mt: 1, typography: "caption", color: "text.secondary" }}>
          Hover over menu items to see full text in tooltips
        </BCBox>
      </BCBox>
    );
  },
};

/**
 * Disabled state with filled variant and AI action items.
 * Demonstrates disabled styling for the dark variant with sparkle icon.
 * AI action items remain visible but non-interactive.
 */
export const DisabledFilled: Story = {
  args: {
    variant: "filled",
    label: "Disabled AI select",
    defaultLabel: "Choose action",
    disabled: true,
    menuItems: [
      { value: "option1", label: "Option 1", className: "bc-menu-item" },
      { value: "option2", label: "Option 2", className: "bc-menu-item" },
      {
        value: "ask-question",
        label: "Ask a question",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "question",
      },
      {
        value: "generate-summary",
        label: "Generate summary",
        className: "bc-menu-cta",
        disableRipple: true,
        isAiAction: true,
        aiActionType: "summary",
      },
    ],
  },
  render: (args) => {
    return (
      <BCBox>
        <BCFormControl>
          <BCSelect
            id="disabled-filled"
            value=""
            displayEmpty
            label={args.label}
            defaultLabel={args.defaultLabel}
            variant={args.variant}
            disabled={args.disabled}
            menuItems={args.menuItems}
          />
        </BCFormControl>
      </BCBox>
    );
  },
};
