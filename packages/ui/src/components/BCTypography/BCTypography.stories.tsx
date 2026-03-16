import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCTypography } from "./index";

// Import example code as raw strings
import BCTypographyH1ExampleCode from "./examples/BCTypographyH1.example.tsx?raw";
import BCTypographyH2ExampleCode from "./examples/BCTypographyH2.example.tsx?raw";
import BCTypographyBodyExampleCode from "./examples/BCTypographyBody.example.tsx?raw";
import BCTypographyCaptionExampleCode from "./examples/BCTypographyCaption.example.tsx?raw";
import BCTypographyColorExampleCode from "./examples/BCTypographyColor.example.tsx?raw";
import BCTypographyAlignExampleCode from "./examples/BCTypographyAlign.example.tsx?raw";
import BCTypographyGutterExampleCode from "./examples/BCTypographyGutter.example.tsx?raw";

const meta = {
  title: "Components/BCTypography",
  component: BCTypography,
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
    variant: {
      control: "select",
      options: [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "subtitle1",
        "subtitle2",
        "body1",
        "body2",
        "caption",
        "button",
        "overline",
      ],
      description: "The variant to use",
    },
    align: {
      control: "select",
      options: ["left", "center", "right", "justify"],
      description: "Set the text-align on the component",
    },
    color: {
      control: "text",
      description: "The color of the text",
    },
    gutterBottom: {
      control: "boolean",
      description: "If true, adds margin bottom",
    },
  },
} satisfies Meta<typeof BCTypography>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * H1 heading variant
 */
export const H1: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyH1ExampleCode,
      },
    },
  },
  render: () => <BCTypography variant="h1">Heading 1</BCTypography>,
};

/**
 * H2 heading variant
 */
export const H2: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyH2ExampleCode,
      },
    },
  },
  render: () => <BCTypography variant="h2">Heading 2</BCTypography>,
};

/**
 * Body text variant
 */
export const Body: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyBodyExampleCode,
      },
    },
  },
  render: () => (
    <BCTypography variant="body1">
      This is body text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
      tempor incididunt ut labore et dolore magna aliqua.
    </BCTypography>
  ),
};

/**
 * Caption text variant
 */
export const Caption: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyCaptionExampleCode,
      },
    },
  },
  render: () => <BCTypography variant="caption">This is caption text</BCTypography>,
};

/**
 * Typography with color
 */
export const WithColor: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyColorExampleCode,
      },
    },
  },
  render: () => (
    <>
      <BCTypography color="primary" gutterBottom>
        Primary color text
      </BCTypography>
      <BCTypography color="secondary" gutterBottom>
        Secondary color text
      </BCTypography>
      <BCTypography color="error" gutterBottom>
        Error color text
      </BCTypography>
      <BCTypography color="success">Success color text</BCTypography>
    </>
  ),
};

/**
 * Typography with text alignment
 */
export const WithAlign: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyAlignExampleCode,
      },
    },
  },
  render: () => (
    <div style={{ width: "400px" }}>
      <BCTypography align="left" gutterBottom>
        Left aligned text
      </BCTypography>
      <BCTypography align="center" gutterBottom>
        Center aligned text
      </BCTypography>
      <BCTypography align="right" gutterBottom>
        Right aligned text
      </BCTypography>
      <BCTypography align="justify">
        Justified text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </BCTypography>
    </div>
  ),
};

/**
 * Typography with gutter bottom
 */
export const WithGutter: Story = {
  parameters: {
    docs: {
      source: {
        code: BCTypographyGutterExampleCode,
      },
    },
  },
  render: () => (
    <>
      <BCTypography variant="h4" gutterBottom>
        Title with gutter
      </BCTypography>
      <BCTypography variant="body1">
        This paragraph has spacing above it because the title has gutterBottom set to true.
      </BCTypography>
    </>
  ),
};
