import type { Meta, StoryObj } from "@storybook/react";
import { BCBasicCard } from "./BCBasicCard";
import { BCTypography } from "@components/BCTypography";
import { BCBox } from "@components/BCBox";

const meta: Meta<typeof BCBasicCard> = {
  title: "Components/BCBasicCard",
  component: BCBasicCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A versatile card component with various styling options including border styles, colors, and padding configurations.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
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
    cardType: {
      control: "select",
      options: ["selectable", "actionable", "clickable", "backdrop", undefined],
      description: "Card interaction type",
    },
    bottomDivider: {
      control: "boolean",
      description: "Show divider at the bottom of the card",
    },
    hasGutterBottom: {
      control: "boolean",
      description: "Add bottom margin to the card",
    },
    zeroPadding: {
      control: "boolean",
      description: "Remove all padding from the card",
    },
    dataTestId: {
      control: "text",
      description: "Custom data-testid for testing",
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCBasicCard>;

/**
 * Default card with standard styling
 */
export const Default: Story = {
  args: {
    cardColor: "default",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Default Card
        </BCTypography>
        <BCTypography variant="body2">
          This is a basic card with default styling. It uses the default card color and no border
          style.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with outlined border
 */
export const Outlined: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Outlined Card
        </BCTypography>
        <BCTypography variant="body2">
          This card has an outlined border style for better definition.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with raised elevation
 */
export const Raised: Story = {
  args: {
    cardColor: "default",
    borderStyle: "raised",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Raised Card
        </BCTypography>
        <BCTypography variant="body2">
          This card has elevation (shadow) to appear raised from the surface.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with dashed border
 */
export const Dashed: Story = {
  args: {
    cardColor: "default",
    borderStyle: "dashed",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Dashed Card
        </BCTypography>
        <BCTypography variant="body2">
          This card has a dashed border for a distinctive appearance.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with shaded background
 */
export const Shaded: Story = {
  args: {
    cardColor: "shaded",
    borderStyle: "outlined",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Shaded Card
        </BCTypography>
        <BCTypography variant="body2">
          This card uses a shaded background color for subtle emphasis.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with highlight background
 */
export const Highlight: Story = {
  args: {
    cardColor: "highlight",
    borderStyle: "outlined",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Highlight Card
        </BCTypography>
        <BCTypography variant="body2">
          This card uses a highlight background color to draw attention.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with transparent background
 */
export const Transparent: Story = {
  args: {
    cardColor: "transparent",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Transparent Card
        </BCTypography>
        <BCTypography variant="body2">
          This card has a transparent background, useful for layering.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with bottom divider
 */
export const WithBottomDivider: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    bottomDivider: true,
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Card with Divider
        </BCTypography>
        <BCTypography variant="body2">
          This card includes a bottom divider for content separation.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with zero padding
 */
export const ZeroPadding: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    zeroPadding: true,
    children: (
      <BCBox sx={{ p: 0, bgcolor: "primary.main", color: "white", height: 200 }}>
        <BCBox sx={{ p: 3 }}>
          <BCTypography variant="h6" sx={{ mb: 2 }}>
            Zero Padding Card
          </BCTypography>
          <BCTypography variant="body2">
            This card has no padding, allowing content to extend to the edges.
          </BCTypography>
        </BCBox>
      </BCBox>
    ),
  },
};

/**
 * Card with custom border radius
 */
export const CustomBorderRadius: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    borderRadiusSize: "xlargeBorderRadius",
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Large Border Radius
        </BCTypography>
        <BCTypography variant="body2">
          This card uses an extra large border radius for more rounded corners.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Clickable card type
 */
export const Clickable: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    cardType: "clickable",
    onClick: () => alert("Card clicked!"),
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Clickable Card
        </BCTypography>
        <BCTypography variant="body2">
          This card has interactive hover effects. Click me!
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Card with gutter bottom
 */
export const WithGutterBottom: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    hasGutterBottom: true,
    children: (
      <BCBox sx={{ p: 3 }}>
        <BCTypography variant="h6" sx={{ mb: 2 }}>
          Card with Gutter
        </BCTypography>
        <BCTypography variant="body2">
          This card has extra bottom margin for spacing between elements.
        </BCTypography>
      </BCBox>
    ),
  },
};

/**
 * Multiple cards showcasing different colors
 */
export const ColorVariants: Story = {
  render: () => (
    <BCBox sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <BCBasicCard cardColor="default" borderStyle="outlined">
        <BCBox sx={{ p: 2 }}>
          <BCTypography variant="body2">Default Color</BCTypography>
        </BCBox>
      </BCBasicCard>
      <BCBasicCard cardColor="shaded" borderStyle="outlined">
        <BCBox sx={{ p: 2 }}>
          <BCTypography variant="body2">Shaded Color</BCTypography>
        </BCBox>
      </BCBasicCard>
      <BCBasicCard cardColor="highlight" borderStyle="outlined">
        <BCBox sx={{ p: 2 }}>
          <BCTypography variant="body2">Highlight Color</BCTypography>
        </BCBox>
      </BCBasicCard>
      <BCBasicCard cardColor="neutral" borderStyle="outlined">
        <BCBox sx={{ p: 2 }}>
          <BCTypography variant="body2">Neutral Color</BCTypography>
        </BCBox>
      </BCBasicCard>
    </BCBox>
  ),
};
