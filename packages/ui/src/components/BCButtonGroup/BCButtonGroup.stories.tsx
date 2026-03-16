import type { Meta, StoryObj } from "@storybook/react-vite";

import { Stack, Paper, Typography } from "@mui/material";
import { useState } from "react";
import { within, userEvent, expect, fn } from "storybook/test";
import SaveIcon from "@mui/icons-material/Save";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import DownloadIcon from "@mui/icons-material/Download";
import ShareIcon from "@mui/icons-material/Share";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { BCButtonGroup, BCButtonGroupProps } from "@components/BCButtonGroup";

const meta = {
  title: "Components/BCButtonGroup",
  component: BCButtonGroup,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `

An accessible button group component that renders multiple independent buttons with configurable spacing.

## Features

- **Independent Actions**: Each button is independent with its own onClick handler
- **Keyboard Navigation**: Arrow keys, Home, and End keys for navigation
- **Flexible Spacing**: Configurable gap between buttons
- **Accessibility**: Full ARIA support and WCAG 2.1 compliance
- **Icon Support**: Start and end icons for buttons
- **Variants**: All MUI button variants supported

## Use Cases

- Form actions (Save, Cancel, Delete)
- Document operations (Edit, Download, Share)
- Data manipulation (Add, Remove)
- Any group of related independent actions
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    buttons: {
      description: "Array of button configurations",
      control: { type: "object" },
    },
    gapPx: {
      description: "Gap between buttons in pixels",
      control: { type: "number", min: 0, max: 48, step: 4 },
    },
    ariaLabel: {
      description: "ARIA label for the button group",
      control: { type: "text" },
    },
    enableKeyboardNavigation: {
      description: "Enable keyboard navigation with arrow keys",
      control: { type: "boolean" },
    },
    defaultVariant: {
      description: "Default variant for all buttons (can be overridden per button)",
      control: { type: "select" },
      options: ["contained", "outlined", "text"],
    },
    defaultColor: {
      description: "Default color for all buttons (can be overridden per button)",
      control: { type: "select" },
      options: ["primary", "secondary", "error", "info", "warning", "success"],
    },
  },
} satisfies Meta<typeof BCButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Basic example with three action buttons
 */
export const Basic: Story = {
  args: {
    buttons: [
      {
        id: "save",
        label: "Save",
        variant: "contained",
        color: "primary",
        onClick: () => alert("Save clicked"),
      },
      {
        id: "cancel",
        label: "Cancel",
        variant: "outlined",
        onClick: () => alert("Cancel clicked"),
      },
      {
        id: "delete",
        label: "Delete",
        variant: "outlined",
        color: "error",
        onClick: () => alert("Delete clicked"),
      },
    ],
    ariaLabel: "Form actions",
    gapPx: 16,
  },
};

/**
 * Button group with icons
 */
export const WithIcons: Story = {
  args: {
    buttons: [
      {
        id: "save",
        label: "Save",
        variant: "contained",
        color: "primary",
        startIcon: <SaveIcon />,
        onClick: () => alert("Save clicked"),
      },
      {
        id: "cancel",
        label: "Cancel",
        variant: "outlined",
        startIcon: <CancelIcon />,
        onClick: () => alert("Cancel clicked"),
      },
      {
        id: "delete",
        label: "Delete",
        variant: "outlined",
        color: "error",
        startIcon: <DeleteIcon />,
        onClick: () => alert("Delete clicked"),
      },
    ],
    ariaLabel: "Form actions with icons",
    gapPx: 16,
  },
};

/**
 * Interactive example with state management
 */
export const Interactive: Story = {
  args: { buttons: [] },
  render: () => {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState("");

    return (
      <Stack spacing={3} alignItems="center">
        <BCButtonGroup
          buttons={[
            {
              id: "increment",
              label: "Increment",
              variant: "contained",
              color: "primary",
              startIcon: <AddIcon />,
              onClick: () => {
                setCount((prev) => prev + 1);
                setMessage("Incremented");
              },
            },
            {
              id: "decrement",
              label: "Decrement",
              variant: "outlined",
              startIcon: <RemoveIcon />,
              onClick: () => {
                setCount((prev) => prev - 1);
                setMessage("Decremented");
              },
            },
            {
              id: "reset",
              label: "Reset",
              variant: "outlined",
              color: "secondary",
              onClick: () => {
                setCount(0);
                setMessage("Reset to 0");
              },
            },
          ]}
          ariaLabel="Counter actions"
          gapPx={16}
        />
        <Paper elevation={2} sx={{ p: 3, minWidth: 200, textAlign: "center" }}>
          <Typography variant="h4">{count}</Typography>
          {message && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {message}
            </Typography>
          )}
        </Paper>
      </Stack>
    );
  },
};

/**
 * Different button variants
 */
export const Variants: Story = {
  args: { buttons: [] },
  render: () => (
    <Stack spacing={3}>
      <div>
        <Typography variant="caption" display="block" gutterBottom>
          Contained
        </Typography>
        <BCButtonGroup
          buttons={[
            {
              id: "primary",
              label: "Primary",
              variant: "contained",
              color: "primary",
              onClick: () => alert("Primary"),
            },
            {
              id: "secondary",
              label: "Secondary",
              variant: "contained",
              color: "secondary",
              onClick: () => alert("Secondary contained"),
            },
            {
              id: "error",
              label: "Error",
              variant: "contained",
              color: "error",
              onClick: () => alert("Error"),
            },
          ]}
          gapPx={16}
        />
      </div>
      <div>
        <Typography variant="caption" display="block" gutterBottom>
          Outlined
        </Typography>
        <BCButtonGroup
          buttons={[
            {
              id: "primary-outlined",
              label: "Primary",
              variant: "outlined",
              color: "primary",
              onClick: () => alert("Primary"),
            },
            {
              id: "secondary-outlined",
              label: "Secondary",
              variant: "outlined",
              color: "secondary",
              onClick: () => alert("Secondary"),
            },
            {
              id: "error-outlined",
              label: "Error",
              variant: "outlined",
              color: "error",
              onClick: () => alert("Error"),
            },
          ]}
          gapPx={16}
        />
      </div>
      <div>
        <Typography variant="caption" display="block" gutterBottom>
          Text
        </Typography>
        <BCButtonGroup
          buttons={[
            {
              id: "primary-text",
              label: "Primary",
              variant: "text",
              color: "primary",
              onClick: () => alert("Primary"),
            },
            {
              id: "secondary-text",
              label: "Secondary",
              variant: "text",
              color: "secondary",
              onClick: () => alert("Secondary"),
            },
            {
              id: "error-text",
              label: "Error",
              variant: "text",
              color: "error",
              onClick: () => alert("Error"),
            },
          ]}
          gapPx={16}
        />
      </div>
    </Stack>
  ),
};

/**
 * Different sizes
 */
export const Sizes: Story = {
  args: { buttons: [] },
  render: () => (
    <Stack spacing={3}>
      <div>
        <Typography variant="caption" display="block" gutterBottom>
          Small
        </Typography>
        <BCButtonGroup
          buttons={[
            {
              id: "save-small",
              label: "Save",
              variant: "contained",
              size: "small",
              onClick: () => alert("Save"),
            },
            {
              id: "cancel-small",
              label: "Cancel",
              variant: "outlined",
              size: "small",
              onClick: () => alert("Cancel"),
            },
          ]}
          gapPx={12}
        />
      </div>
      <div>
        <Typography variant="caption" display="block" gutterBottom>
          Medium (Default)
        </Typography>
        <BCButtonGroup
          buttons={[
            {
              id: "save-medium",
              label: "Save",
              variant: "contained",
              onClick: () => alert("Save"),
            },
            {
              id: "cancel-medium",
              label: "Cancel",
              variant: "outlined",
              onClick: () => alert("Cancel"),
            },
          ]}
          gapPx={16}
        />
      </div>
      <div>
        <Typography variant="caption" display="block" gutterBottom>
          Large
        </Typography>
        <BCButtonGroup
          buttons={[
            {
              id: "save-large",
              label: "Save",
              variant: "contained",
              size: "large",
              onClick: () => alert("Save"),
            },
            {
              id: "cancel-large",
              label: "Cancel",
              variant: "outlined",
              size: "large",
              onClick: () => alert("Cancel"),
            },
          ]}
          gapPx={20}
        />
      </div>
    </Stack>
  ),
};

/**
 * Different gap sizes
 */
export const GapSizes: Story = {
  args: { buttons: [] },
  render: () => (
    <Stack spacing={3}>
      {[8, 16, 24, 32].map((gap) => (
        <div key={gap}>
          <Typography variant="caption" display="block" gutterBottom>
            Gap: {gap}px
          </Typography>
          <BCButtonGroup
            buttons={[
              {
                id: `save-${gap}`,
                label: "Save",
                variant: "contained",
                onClick: () => alert("Save"),
              },
              {
                id: `cancel-${gap}`,
                label: "Cancel",
                variant: "outlined",
                onClick: () => alert("Cancel"),
              },
              {
                id: `delete-${gap}`,
                label: "Delete",
                variant: "outlined",
                color: "error",
                onClick: () => alert("Delete"),
              },
            ]}
            gapPx={gap}
          />
        </div>
      ))}
    </Stack>
  ),
};

/**
 * Document actions
 */
export const DocumentActions: Story = {
  args: {
    buttons: [
      {
        id: "edit",
        label: "Edit",
        variant: "outlined",
        color: "primary",
        startIcon: <EditIcon />,
        onClick: () => alert("Edit clicked"),
      },
      {
        id: "download",
        label: "Download",
        variant: "outlined",
        color: "primary",
        startIcon: <DownloadIcon />,
        onClick: () => alert("Download clicked"),
      },
      {
        id: "share",
        label: "Share",
        variant: "outlined",
        color: "primary",
        startIcon: <ShareIcon />,
        onClick: () => alert("Share clicked"),
      },
    ],
    ariaLabel: "Document actions",
    gapPx: 16,
  },
};

/**
 * With disabled buttons
 */
export const WithDisabledButtons: Story = {
  args: {
    buttons: [
      {
        id: "save",
        label: "Save",
        variant: "contained",
        color: "primary",
        onClick: () => alert("Save clicked"),
        disabled: false,
      },
      {
        id: "submit",
        label: "Submit",
        variant: "contained",
        onClick: () => alert("Submit clicked"),
        disabled: true,
        ariaLabel: "Submit (disabled - form must be valid)",
      },
      {
        id: "cancel",
        label: "Cancel",
        variant: "outlined",
        onClick: () => alert("Cancel clicked"),
        disabled: false,
      },
    ],
    ariaLabel: "Form actions with disabled button",
    gapPx: 16,
  },
};

/**
 * Icon-only buttons
 */
export const IconOnly: Story = {
  args: {
    buttons: [
      {
        id: "edit",
        label: "",
        variant: "outlined",
        onClick: () => alert("Edit"),
        startIcon: <EditIcon />,
        ariaLabel: "Edit document",
      },
      {
        id: "download",
        label: "",
        variant: "outlined",
        onClick: () => alert("Download"),
        startIcon: <DownloadIcon />,
        ariaLabel: "Download document",
      },
      {
        id: "share",
        label: "",
        variant: "outlined",
        onClick: () => alert("Share"),
        startIcon: <ShareIcon />,
        ariaLabel: "Share document",
      },
      {
        id: "delete",
        label: "",
        variant: "outlined",
        color: "error",
        onClick: () => alert("Delete"),
        startIcon: <DeleteIcon />,
        ariaLabel: "Delete document",
      },
    ],
    ariaLabel: "Document actions",
    gapPx: 8,
  },
};

/**
 * Mixed button styles
 */
export const MixedStyles: Story = {
  args: {
    buttons: [
      {
        id: "primary-action",
        label: "Primary Action",
        variant: "contained",
        color: "primary",
        onClick: () => alert("Primary"),
      },
      {
        id: "secondary-action",
        label: "Secondary",
        variant: "outlined",
        color: "secondary",
        onClick: () => alert("Secondary"),
      },
      {
        id: "tertiary-action",
        label: "Tertiary",
        variant: "text",
        onClick: () => alert("Tertiary"),
      },
    ],
    ariaLabel: "Mixed button styles",
    gapPx: 16,
  },
};

/**
 * Custom styling
 */
export const CustomStyling: Story = {
  args: {
    buttons: [
      {
        id: "custom1",
        label: "Custom 1",
        variant: "contained",
        onClick: () => alert("Custom 1"),
        sx: {
          borderRadius: "20px",
          textTransform: "none",
        },
      },
      {
        id: "custom2",
        label: "Custom 2",
        variant: "outlined",
        onClick: () => alert("Custom 2"),
        sx: {
          borderRadius: "20px",
          textTransform: "none",
        },
      },
      {
        id: "custom3",
        label: "Custom 3",
        variant: "outlined",
        color: "secondary",
        onClick: () => alert("Custom 3"),
        sx: {
          borderRadius: "20px",
          textTransform: "none",
        },
      },
    ],
    ariaLabel: "Custom styled buttons",
    gapPx: 12,
    sx: {
      padding: "8px",
      backgroundColor: "background.paper",
      borderRadius: "24px",
    },
  },
};

/**
 * Using default variant and color props
 * All buttons inherit the default variant and color unless overridden
 */
export const WithDefaults: Story = {
  args: {
    buttons: [
      {
        id: "btn1",
        label: "Button 1",
        onClick: () => alert("Button 1"),
        // Inherits defaultVariant and defaultColor
      },
      {
        id: "btn2",
        label: "Button 2",
        onClick: () => alert("Button 2"),
        // Inherits defaultVariant and defaultColor
      },
      {
        id: "btn3",
        label: "Button 3 (Override)",
        onClick: () => alert("Button 3"),
        color: "error", // Overrides defaultColor
      },
    ],
    ariaLabel: "Buttons with defaults",
    defaultVariant: "outlined",
    defaultColor: "secondary",
    gapPx: 16,
  },
};

/**
 * Different default colors
 */
export const DefaultColors: Story = {
  args: { buttons: [] },
  render: () => (
    <Stack spacing={3}>
      {["primary", "secondary", "error", "info", "warning", "success"].map((color) => (
        <div key={color}>
          <Typography variant="caption" display="block" gutterBottom>
            Default Color: {color}
          </Typography>
          <BCButtonGroup
            buttons={[
              {
                id: `${color}-1`,
                label: "Action 1",
                onClick: () => alert("Action 1"),
              },
              {
                id: `${color}-2`,
                label: "Action 2",
                onClick: () => alert("Action 2"),
              },
              {
                id: `${color}-3`,
                label: "Action 3",
                onClick: () => alert("Action 3"),
              },
            ]}
            defaultVariant="contained"
            defaultColor={
              color as "primary" | "secondary" | "error" | "info" | "warning" | "success"
            }
            gapPx={12}
          />
        </div>
      ))}
    </Stack>
  ),
};

/**
 * Interactive test with play function - Click testing
 */
export const PlayClickTest: Story = {
  args: {
    buttons: [
      {
        id: "save",
        label: "Save",
        variant: "contained",
        onClick: fn(),
        startIcon: <SaveIcon />,
      },
      {
        id: "cancel",
        label: "Cancel",
        variant: "outlined",
        onClick: fn(),
      },
      {
        id: "delete",
        label: "Delete",
        variant: "outlined",
        color: "error",
        onClick: fn(),
      },
    ],
    ariaLabel: "Form actions",
  },
  play: async ({
    canvasElement,
    args,
  }: {
    canvasElement: HTMLElement;
    args: BCButtonGroupProps;
  }) => {
    const canvas = within(canvasElement);

    // Clear all mocks before testing
    args.buttons.forEach((btn: any) => (btn.onClick as ReturnType<typeof fn>).mockClear());

    // Find and click Save button
    const saveButton = canvas.getByRole("button", { name: /save/i });
    await userEvent.click(saveButton);
    await expect(args.buttons[0].onClick).toHaveBeenCalledTimes(1);

    // Find and click Cancel button
    const cancelButton = canvas.getByRole("button", { name: /cancel/i });
    await userEvent.click(cancelButton);
    await expect(args.buttons[1].onClick).toHaveBeenCalledTimes(1);

    // Find and click Delete button
    const deleteButton = canvas.getByRole("button", { name: /delete/i });
    await userEvent.click(deleteButton);
    await expect(args.buttons[2].onClick).toHaveBeenCalledTimes(1);
  },
};

/**
 * Interactive test with play function - Keyboard navigation
 */
export const PlayKeyboardNavigation: Story = {
  args: {
    buttons: [
      {
        id: "first",
        label: "First",
        variant: "outlined",
        onClick: fn(),
      },
      {
        id: "second",
        label: "Second",
        variant: "outlined",
        onClick: fn(),
      },
      {
        id: "third",
        label: "Third",
        variant: "outlined",
        onClick: fn(),
      },
      {
        id: "fourth",
        label: "Fourth",
        variant: "outlined",
        onClick: fn(),
      },
    ],
    ariaLabel: "Navigation test",
    enableKeyboardNavigation: true,
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Get all buttons
    const firstButton = canvas.getByRole("button", { name: /first/i });
    const secondButton = canvas.getByRole("button", { name: /second/i });
    const thirdButton = canvas.getByRole("button", { name: /third/i });
    const fourthButton = canvas.getByRole("button", { name: /fourth/i });

    // Focus first button
    firstButton.focus();
    await expect(firstButton).toHaveFocus();

    // Press ArrowRight to move to second button
    await userEvent.keyboard("{ArrowRight}");
    await expect(secondButton).toHaveFocus();

    // Press ArrowRight to move to third button
    await userEvent.keyboard("{ArrowRight}");
    await expect(thirdButton).toHaveFocus();

    // Press ArrowLeft to move back to second button
    await userEvent.keyboard("{ArrowLeft}");
    await expect(secondButton).toHaveFocus();

    // Press End to jump to last button
    await userEvent.keyboard("{End}");
    await expect(fourthButton).toHaveFocus();

    // Press Home to jump to first button
    await userEvent.keyboard("{Home}");
    await expect(firstButton).toHaveFocus();
  },
};

/**
 * Interactive test with play function - Disabled buttons
 */
export const PlayWithDisabled: Story = {
  args: {
    buttons: [
      {
        id: "enabled1",
        label: "Enabled 1",
        variant: "outlined",
        onClick: fn(),
      },
      {
        id: "disabled",
        label: "Disabled",
        variant: "outlined",
        onClick: fn(),
        disabled: true,
      },
      {
        id: "enabled2",
        label: "Enabled 2",
        variant: "outlined",
        onClick: fn(),
      },
    ],
    ariaLabel: "Disabled button test",
  },
  play: async ({
    canvasElement,
    args,
  }: {
    canvasElement: HTMLElement;
    args: BCButtonGroupProps;
  }) => {
    const canvas = within(canvasElement);

    // Get buttons
    const enabled1 = canvas.getByRole("button", { name: /enabled 1/i });
    const disabled = canvas.getByRole("button", { name: /disabled/i });
    const enabled2 = canvas.getByRole("button", { name: /enabled 2/i });

    // Verify disabled button is actually disabled
    await expect(disabled).toBeDisabled();

    // Click enabled buttons should work
    await userEvent.click(enabled1);
    await expect(args.buttons[0].onClick).toHaveBeenCalled();

    await userEvent.click(enabled2);
    await expect(args.buttons[2].onClick).toHaveBeenCalled();

    // Disabled button's onClick should never be called (can't test click due to pointer-events: none)
    await expect(args.buttons[1].onClick).not.toHaveBeenCalled();
  },
};

/**
 * Interactive test with play function - Focus visibility
 */
export const PlayFocusTest: Story = {
  args: {
    buttons: [
      {
        id: "button1",
        label: "Button 1",
        variant: "outlined",
        onClick: fn(),
      },
      {
        id: "button2",
        label: "Button 2",
        variant: "outlined",
        onClick: fn(),
      },
    ],
    ariaLabel: "Focus test",
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Tab to first button
    const button1 = canvas.getByRole("button", { name: /button 1/i });
    await userEvent.tab();

    // Verify first button has focus
    await expect(button1).toHaveFocus();

    // Press Enter to activate
    await userEvent.keyboard("{Enter}");

    // Use arrow key to navigate
    await userEvent.keyboard("{ArrowRight}");
    const button2 = canvas.getByRole("button", { name: /button 2/i });
    await expect(button2).toHaveFocus();
  },
};
