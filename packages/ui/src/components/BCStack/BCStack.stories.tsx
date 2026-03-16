import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCStack } from "./index";
import { BCBox } from "@components/BCBox";
import { BCTypography } from "@components/BCTypography";
import { Divider } from "@mui/material";

// Import example code as raw strings
import BCStackDefaultExampleCode from "./examples/BCStackDefault.example.tsx?raw";
import BCStackRowExampleCode from "./examples/BCStackRow.example.tsx?raw";
import BCStackDividerExampleCode from "./examples/BCStackDivider.example.tsx?raw";
import BCStackAlignmentExampleCode from "./examples/BCStackAlignment.example.tsx?raw";
import BCStackResponsiveExampleCode from "./examples/BCStackResponsive.example.tsx?raw";
import BCStackNestedExampleCode from "./examples/BCStackNested.example.tsx?raw";
import BCStackSpacingExampleCode from "./examples/BCStackSpacing.example.tsx?raw";

const meta = {
  title: "Components/BCStack",
  component: BCStack,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
      description: {
        component:
          "BCStack is a layout component that manages the layout of immediate children along the vertical or horizontal axis with optional spacing and dividers.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: ["row", "row-reverse", "column", "column-reverse"],
      description: "Defines the flex-direction style property",
      table: {
        defaultValue: { summary: "column" },
      },
    },
    spacing: {
      control: "number",
      description: "Defines the space between immediate children",
      table: {
        defaultValue: { summary: "0" },
      },
    },
    divider: {
      control: false,
      description: "Add an element between each child",
    },
    alignItems: {
      control: "select",
      options: ["flex-start", "center", "flex-end", "stretch", "baseline"],
      description: "Defines the align-items style property",
    },
    justifyContent: {
      control: "select",
      options: [
        "flex-start",
        "center",
        "flex-end",
        "space-between",
        "space-around",
        "space-evenly",
      ],
      description: "Defines the justify-content style property",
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
} satisfies Meta<typeof BCStack>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default vertical stack with spacing between items
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackDefaultExampleCode,
      },
    },
  },
  render: () => (
    <BCStack spacing={2}>
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Item 3</BCTypography>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Horizontal stack with row direction
 */
export const RowDirection: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackRowExampleCode,
      },
    },
  },
  render: () => (
    <BCStack direction="row" spacing={2}>
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Item 3</BCTypography>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Stack with dividers between items
 */
export const WithDivider: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackDividerExampleCode,
      },
    },
  },
  render: () => (
    <BCStack divider={<Divider orientation="horizontal" flexItem />} spacing={2}>
      <BCBox>
        <BCTypography variant="h6">Section 1</BCTypography>
        <BCTypography variant="body2">Content for section 1</BCTypography>
      </BCBox>
      <BCBox>
        <BCTypography variant="h6">Section 2</BCTypography>
        <BCTypography variant="body2">Content for section 2</BCTypography>
      </BCBox>
      <BCBox>
        <BCTypography variant="h6">Section 3</BCTypography>
        <BCTypography variant="body2">Content for section 3</BCTypography>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Stack with alignment and justification
 */
export const WithAlignment: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackAlignmentExampleCode,
      },
    },
  },
  render: () => (
    <BCStack
      direction="row"
      spacing={2}
      alignItems="center"
      justifyContent="space-between"
      sx={{ width: "100%", p: 2, bgcolor: "background.paper", borderRadius: 2 }}
    >
      <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Left</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Center</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 1, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Right</BCTypography>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Responsive stack that changes direction based on breakpoint
 */
export const Responsive: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackResponsiveExampleCode,
      },
    },
  },
  render: () => (
    <BCStack
      direction={{ xs: "column", sm: "row" }}
      spacing={{ xs: 1, sm: 2, md: 4 }}
      sx={{ width: "100%" }}
    >
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Responsive Item 1</BCTypography>
        <BCTypography variant="body2">Stacks vertically on mobile</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Responsive Item 2</BCTypography>
        <BCTypography variant="body2">Stacks horizontally on desktop</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Responsive Item 3</BCTypography>
        <BCTypography variant="body2">Spacing adjusts per breakpoint</BCTypography>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Nested stacks demonstrating horizontal and vertical layouts
 */
export const Nested: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackNestedExampleCode,
      },
    },
  },
  render: () => (
    <BCStack spacing={3} sx={{ p: 2, bgcolor: "background.paper", borderRadius: 2 }}>
      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Horizontal Stack
        </BCTypography>
        <BCStack direction="row" spacing={2}>
          <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
            <BCTypography>A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
            <BCTypography>B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.light", borderRadius: 1 }}>
            <BCTypography>C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>
      <BCBox>
        <BCTypography variant="h6" gutterBottom>
          Vertical Stack
        </BCTypography>
        <BCStack spacing={1}>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography>Item 1</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography>Item 2</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography>Item 3</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Different spacing values demonstration
 */
export const SpacingVariations: Story = {
  parameters: {
    docs: {
      source: {
        code: BCStackSpacingExampleCode,
      },
    },
  },
  render: () => (
    <BCStack spacing={3}>
      <BCBox>
        <BCTypography variant="subtitle2" gutterBottom>
          No Spacing (0)
        </BCTypography>
        <BCStack direction="row" spacing={0}>
          <BCBox sx={{ p: 1, bgcolor: "primary.light" }}>
            <BCTypography variant="body2">A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.main" }}>
            <BCTypography variant="body2">B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "primary.dark" }}>
            <BCTypography variant="body2">C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>

      <BCBox>
        <BCTypography variant="subtitle2" gutterBottom>
          Small Spacing (1)
        </BCTypography>
        <BCStack direction="row" spacing={1}>
          <BCBox sx={{ p: 1, bgcolor: "secondary.light", borderRadius: 1 }}>
            <BCTypography variant="body2">A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.main", borderRadius: 1 }}>
            <BCTypography variant="body2">B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "secondary.dark", borderRadius: 1 }}>
            <BCTypography variant="body2">C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>

      <BCBox>
        <BCTypography variant="subtitle2" gutterBottom>
          Large Spacing (4)
        </BCTypography>
        <BCStack direction="row" spacing={4}>
          <BCBox sx={{ p: 1, bgcolor: "success.light", borderRadius: 1 }}>
            <BCTypography variant="body2">A</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "success.main", borderRadius: 1 }}>
            <BCTypography variant="body2">B</BCTypography>
          </BCBox>
          <BCBox sx={{ p: 1, bgcolor: "success.dark", borderRadius: 1 }}>
            <BCTypography variant="body2">C</BCTypography>
          </BCBox>
        </BCStack>
      </BCBox>
    </BCStack>
  ),
};

/**
 * Interactive playground for BCStack
 */
export const Playground: Story = {
  args: {
    direction: "column",
    spacing: 2,
  },
  render: (args) => (
    <BCStack {...args}>
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Item 3</BCTypography>
      </BCBox>
    </BCStack>
  ),
};
