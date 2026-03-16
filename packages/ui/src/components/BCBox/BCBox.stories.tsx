import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCBox } from "./index";
import { BCTypography } from "@components/BCTypography";

// Import example code as raw strings
import BCBoxDefaultExampleCode from "./examples/BCBoxDefault.example.tsx?raw";
import BCBoxColorExampleCode from "./examples/BCBoxColor.example.tsx?raw";
import BCBoxBorderExampleCode from "./examples/BCBoxBorder.example.tsx?raw";
import BCBoxShadowExampleCode from "./examples/BCBoxShadow.example.tsx?raw";
import BCBoxPaddingExampleCode from "./examples/BCBoxPadding.example.tsx?raw";
import BCBoxFlexExampleCode from "./examples/BCBoxFlex.example.tsx?raw";
import BCBoxGridExampleCode from "./examples/BCBoxGrid.example.tsx?raw";

const meta = {
  title: "Components/BCBox",
  component: BCBox,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    component: {
      control: "text",
      description: "The component used for the root node",
    },
    sx: {
      description: "System prop to customize styling",
    },
  },
} satisfies Meta<typeof BCBox>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Box component with basic content
 */
export const Default: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxDefaultExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ p: 2, bgcolor: "background.paper" }}>
      <BCTypography>This is a basic Box component</BCTypography>
    </BCBox>
  ),
};

/**
 * Box with background color
 */
export const WithColor: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxColorExampleCode,
      },
    },
  },
  render: () => (
    <BCBox
      sx={{
        p: 3,
        bgcolor: "primary.main",
        color: "primary.contrastText",
        borderRadius: 2,
      }}
    >
      <BCTypography>Box with primary background color</BCTypography>
    </BCBox>
  ),
};

/**
 * Box with border
 */
export const WithBorder: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxBorderExampleCode,
      },
    },
  },
  render: () => (
    <BCBox
      sx={{
        p: 2,
        border: 2,
        borderColor: "primary.main",
        borderRadius: 2,
      }}
    >
      <BCTypography>Box with border</BCTypography>
    </BCBox>
  ),
};

/**
 * Box with shadow
 */
export const WithShadow: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxShadowExampleCode,
      },
    },
  },
  render: () => (
    <BCBox
      sx={{
        p: 3,
        bgcolor: "background.paper",
        boxShadow: 3,
        borderRadius: 2,
      }}
    >
      <BCTypography>Box with shadow</BCTypography>
    </BCBox>
  ),
};

/**
 * Box with padding and margin
 */
export const WithPadding: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxPaddingExampleCode,
      },
    },
  },
  render: () => (
    <BCBox sx={{ border: "1px dashed grey" }}>
      <BCBox sx={{ p: 4, bgcolor: "info.light", borderRadius: 1 }}>
        <BCTypography>Box with padding of 4 units</BCTypography>
      </BCBox>
    </BCBox>
  ),
};

/**
 * Box as flex container
 */
export const FlexContainer: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxFlexExampleCode,
      },
    },
  },
  render: () => (
    <BCBox
      sx={{
        display: "flex",
        gap: 2,
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 2,
      }}
    >
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1, flex: 1 }}>
        <BCTypography>Item 3</BCTypography>
      </BCBox>
    </BCBox>
  ),
};

/**
 * Box as grid container
 */
export const GridContainer: Story = {
  parameters: {
    docs: {
      source: {
        code: BCBoxGridExampleCode,
      },
    },
  },
  render: () => (
    <BCBox
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 2,
        p: 2,
        bgcolor: "background.paper",
        borderRadius: 2,
      }}
    >
      <BCBox sx={{ p: 2, bgcolor: "primary.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 1</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "secondary.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 2</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "success.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 3</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "warning.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 4</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "error.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 5</BCTypography>
      </BCBox>
      <BCBox sx={{ p: 2, bgcolor: "info.light", borderRadius: 1 }}>
        <BCTypography>Grid Item 6</BCTypography>
      </BCBox>
    </BCBox>
  ),
};
