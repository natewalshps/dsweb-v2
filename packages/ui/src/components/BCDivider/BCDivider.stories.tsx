import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCDivider } from "./index";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";
import { BCStack } from "@components/BCStack";
import { Chip } from "@mui/material";

// Import example code as raw strings
import BCDividerDefaultExampleCode from "./examples/BCDividerDefault.example.tsx?raw";
import BCDividerWithTextExampleCode from "./examples/BCDividerWithText.example.tsx?raw";
import BCDividerTextAlignmentExampleCode from "./examples/BCDividerTextAlignment.example.tsx?raw";
import BCDividerVariantsExampleCode from "./examples/BCDividerVariants.example.tsx?raw";
import BCDividerVerticalExampleCode from "./examples/BCDividerVertical.example.tsx?raw";
import BCDividerInListExampleCode from "./examples/BCDividerInList.example.tsx?raw";
import BCDividerLightExampleCode from "./examples/BCDividerLight.example.tsx?raw";
import BCDividerWithChipExampleCode from "./examples/BCDividerWithChip.example.tsx?raw";

const meta = {
  title: "Components/BCDivider",
  component: BCDivider,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
      description: {
        component:
          "BCDivider is a thin line that groups content in lists and layouts. It can be rendered horizontally or vertically, and can include text or other components.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "The component orientation",
      table: {
        defaultValue: { summary: "horizontal" },
      },
    },
    variant: {
      control: "select",
      options: ["fullWidth", "inset", "middle"],
      description: "The variant to use",
      table: {
        defaultValue: { summary: "fullWidth" },
      },
    },
    textAlign: {
      control: "select",
      options: ["center", "left", "right"],
      description: "The text alignment",
      table: {
        defaultValue: { summary: "center" },
      },
    },
    flexItem: {
      control: "boolean",
      description:
        "If true, a vertical divider will have the correct height when used in a flex container",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    light: {
      control: "boolean",
      description: "If true, the divider will have a lighter color",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    absolute: {
      control: "boolean",
      description: "Absolutely position the element",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    children: {
      control: "text",
      description: "The content of the component",
    },
    sx: {
      control: false,
      description: "System prop to customize styling",
    },
    component: {
      control: "text",
      description: "The component used for the root node",
    },
  },
} satisfies Meta<typeof BCDivider>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default horizontal divider
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerDefaultExampleCode,
      },
    },
  },
  render: () => <BCDivider />,
};

/**
 * Divider with centered text
 */
export const WithText: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerWithTextExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="body1" gutterBottom>
        Content before divider
      </BCTypography>
      <BCDivider>CENTER</BCDivider>
      <BCTypography variant="body1" sx={{ mt: 2 }}>
        Content after divider
      </BCTypography>
    </BCBox>
  ),
};

/**
 * Divider with different text alignments
 */
export const TextAlignment: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerTextAlignmentExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="body1" gutterBottom>
        Content above
      </BCTypography>
      <BCDivider textAlign="left">LEFT</BCDivider>
      <BCTypography variant="body2" sx={{ my: 2 }}>
        Some content
      </BCTypography>
      <BCDivider textAlign="center">CENTER</BCDivider>
      <BCTypography variant="body2" sx={{ my: 2 }}>
        Some content
      </BCTypography>
      <BCDivider textAlign="right">RIGHT</BCDivider>
      <BCTypography variant="body1" sx={{ mt: 2 }}>
        Content below
      </BCTypography>
    </BCBox>
  ),
};

/**
 * Different divider variants
 */
export const Variants: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerVariantsExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="subtitle2" gutterBottom>
        Full Width (default)
      </BCTypography>
      <BCDivider />
      <BCTypography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
        Middle
      </BCTypography>
      <BCDivider variant="middle" />
      <BCTypography variant="subtitle2" gutterBottom sx={{ mt: 2 }}>
        Inset
      </BCTypography>
      <BCDivider variant="inset" />
    </BCBox>
  ),
};

/**
 * Vertical divider with flexItem prop
 */
export const Vertical: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerVerticalExampleCode,
      },
    },
  },
  render: () => (
    <BCStack direction="row" spacing={2} alignItems="center" sx={{ height: 100 }}>
      <BCTypography>Item 1</BCTypography>
      <BCDivider orientation="vertical" flexItem />
      <BCTypography>Item 2</BCTypography>
      <BCDivider orientation="vertical" flexItem />
      <BCTypography>Item 3</BCTypography>
    </BCStack>
  ),
};

/**
 * Divider used in a list
 */
export const InList: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerInListExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ width: "100%", bgcolor: "background.paper" }}>
      <BCBox sx={{ p: 2 }}>
        <BCTypography variant="body1">List Item 1</BCTypography>
      </BCBox>
      <BCDivider />
      <BCBox sx={{ p: 2 }}>
        <BCTypography variant="body1">List Item 2</BCTypography>
      </BCBox>
      <BCDivider />
      <BCBox sx={{ p: 2 }}>
        <BCTypography variant="body1">List Item 3</BCTypography>
      </BCBox>
    </BCBox>
  ),
};

/**
 * Light divider for dark backgrounds
 */
export const Light: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerLightExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ width: "100%", bgcolor: "grey.900", p: 3 }}>
      <BCTypography variant="body1" sx={{ color: "common.white" }} gutterBottom>
        Content with dark background
      </BCTypography>
      <BCDivider light />
      <BCTypography variant="body1" sx={{ color: "common.white", mt: 2 }}>
        Light divider for dark backgrounds
      </BCTypography>
    </BCBox>
  ),
};

/**
 * Divider with chip component
 */
export const WithChip: Story = {
  parameters: {
    docs: {
      source: {
        code: BCDividerWithChipExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="body1" gutterBottom>
        Content before
      </BCTypography>
      <BCDivider>
        <Chip label="CHIP" size="small" />
      </BCDivider>
      <BCTypography variant="body1" sx={{ mt: 2 }}>
        Content after
      </BCTypography>
    </BCBox>
  ),
};

/**
 * All divider orientations and variants
 */
export const Overview: Story = {
  render: () => (
    <BCBox sx={{ width: "100%" }}>
      <BCTypography variant="h6" gutterBottom>
        Horizontal Dividers
      </BCTypography>
      <BCDivider sx={{ mb: 2 }} />
      <BCDivider variant="middle" sx={{ mb: 2 }} />
      <BCDivider variant="inset" sx={{ mb: 3 }} />

      <BCTypography variant="h6" gutterBottom>
        With Text
      </BCTypography>
      <BCDivider textAlign="left" sx={{ mb: 2 }}>
        LEFT
      </BCDivider>
      <BCDivider textAlign="center" sx={{ mb: 2 }}>
        CENTER
      </BCDivider>
      <BCDivider textAlign="right" sx={{ mb: 3 }}>
        RIGHT
      </BCDivider>

      <BCTypography variant="h6" gutterBottom>
        Vertical Dividers
      </BCTypography>
      <BCStack direction="row" spacing={2} alignItems="center" sx={{ height: 80 }}>
        <BCTypography>A</BCTypography>
        <BCDivider orientation="vertical" flexItem />
        <BCTypography>B</BCTypography>
        <BCDivider orientation="vertical" flexItem />
        <BCTypography>C</BCTypography>
      </BCStack>
    </BCBox>
  ),
};

/**
 * Interactive playground for BCDivider
 */
export const Playground: Story = {
  args: {
    orientation: "horizontal",
    variant: "fullWidth",
  },
  render: (args) => (
    <BCBox sx={{ width: "100%", height: args.orientation === "vertical" ? 100 : "auto" }}>
      {args.orientation === "vertical" ? (
        <BCStack direction="row" spacing={2} alignItems="center" sx={{ height: "100%" }}>
          <BCTypography>Left</BCTypography>
          <BCDivider {...args} flexItem />
          <BCTypography>Right</BCTypography>
        </BCStack>
      ) : (
        <>
          <BCTypography variant="body1" gutterBottom>
            Content before
          </BCTypography>
          <BCDivider {...args} />
          <BCTypography variant="body1" sx={{ mt: 2 }}>
            Content after
          </BCTypography>
        </>
      )}
    </BCBox>
  ),
};
