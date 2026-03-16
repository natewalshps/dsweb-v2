import type { Meta, StoryObj } from "@storybook/react";
import { BCMultilevelProgressBar } from "./index";
import { BCBox } from "@components/BCBox";

const meta: Meta<typeof BCMultilevelProgressBar> = {
  title: "Components/BCMultilevelProgressBar",
  component: BCMultilevelProgressBar,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A multi-level progress bar showing accumulated and spent values. The first bar (blue) shows the accumulated amount at the time of claim, and the second bar (green) shows the amount spent.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    dataTestId: {
      control: "text",
      description: "Custom data-testid for testing",
    },
    subtitle: {
      control: "text",
      description: "Subtitle text to display at the top",
    },
    title: {
      control: "text",
      description: "Title text to display below subtitle",
    },
    totalAmount: {
      control: "number",
      description: "Total amount as a number (for calculations)",
    },
    accumulatedAmount: {
      control: "number",
      description: "Amount accumulated at the time of claim",
    },
    spentAmount: {
      control: "number",
      description: "Amount spent after the accumulated amount",
    },
    cardColor: {
      control: "select",
      options: [
        "default",
        "transparent",
        "shaded",
        "shadedBackdrop",
        "highlight",
        "neutral",
        "none",
      ],
      description: "Background color variant of the card",
    },
    borderStyle: {
      control: "select",
      options: ["dashed", "outlined", "raised", undefined],
      description: "Border style of the card",
    },
    borderRadiusSize: {
      control: "select",
      options: [
        "xsmallBorderRadius",
        "smallBorderRadius",
        "mediumBorderRadius",
        "largeBorderRadius",
        "xlargeBorderRadius",
      ],
      description: "Border radius size",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMultilevelProgressBar>;

/**
 * Default multilevel example showing accumulated and spent amounts
 */
export const Default: Story = {
  args: {
    subtitle: "Individual",
    title: "Deductible",
    totalAmount: 5000,
    accumulatedAmount: 1000,
    spentAmount: 1500,
    tooltipText:
      "This is the deductible amount you have accumulated at the time of claim and the amount you have spent after that.",
  },
  render: (args) => (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar {...args} />
    </BCBox>
  ),
};

/**
 * Simple variant: Single bar showing client paid vs insurance covered
 */
export const SimpleVariant: Story = {
  args: {
    variant: "simple",
    subtitle: "Coinsurance",
    title: "Client vs Insurance",
    totalAmount: 5000,
    accumulatedAmount: 2000,
  },
  render: (args) => (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar {...args} />
    </BCBox>
  ),
};

/**
 * Low values example
 */
export const LowValues: Story = {
  args: {
    subtitle: "Family",
    title: "Out of Pocket Maximum",
    totalAmount: 5000,
    accumulatedAmount: 500,
    spentAmount: 300,
  },
  render: (args) => (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar {...args} />
    </BCBox>
  ),
};

/**
 * High values example
 */
export const HighValues: Story = {
  args: {
    subtitle: "Family",
    title: "Out of Pocket Maximum",
    totalAmount: 10000,
    accumulatedAmount: 8000,
    spentAmount: 1500,
  },
  render: (args) => (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar {...args} />
    </BCBox>
  ),
};

/**
 * Deductible met - shows check icon and "Deductible met" message
 */
export const DeductibleMet: Story = {
  args: {
    subtitle: "Individual",
    title: "Out of Pocket Maximum",
    totalAmount: 5000,
    accumulatedAmount: 3000,
    spentAmount: 2000,
  },
  render: (args) => (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar {...args} />
    </BCBox>
  ),
};

/**
 * Empty state
 */
export const Empty: Story = {
  args: {
    subtitle: "Out of Pocket Maximum",
    title: "Individual",
    totalAmount: 5000,
    accumulatedAmount: 0,
    spentAmount: 0,
  },
  render: (args) => (
    <BCBox sx={{ p: 3, width: "100%", maxWidth: 600 }}>
      <BCMultilevelProgressBar {...args} />
    </BCBox>
  ),
};
