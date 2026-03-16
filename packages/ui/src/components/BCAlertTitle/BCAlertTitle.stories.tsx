import type { Meta, StoryObj } from "@storybook/react";
import { BCAlertTitle } from "./BCAlertTitle";

// Import raw example code
import BCAlertTitleDefaultRaw from "./examples/BCAlertTitleDefault.example.tsx?raw";
import BCAlertTitleSeveritiesRaw from "./examples/BCAlertTitleSeverities.example.tsx?raw";
import BCAlertTitleFilledRaw from "./examples/BCAlertTitleFilled.example.tsx?raw";
import BCAlertTitleOutlinedRaw from "./examples/BCAlertTitleOutlined.example.tsx?raw";
import BCAlertTitleWithCloseRaw from "./examples/BCAlertTitleWithClose.example.tsx?raw";
import BCAlertTitleLongContentRaw from "./examples/BCAlertTitleLongContent.example.tsx?raw";
import BCAlertTitleCustomStyledRaw from "./examples/BCAlertTitleCustomStyled.example.tsx?raw";

// Import example components
import { BCAlertTitleDefaultExample } from "./examples/BCAlertTitleDefault.example";
import { BCAlertTitleSeveritiesExample } from "./examples/BCAlertTitleSeverities.example";
import { BCAlertTitleFilledExample } from "./examples/BCAlertTitleFilled.example";
import { BCAlertTitleOutlinedExample } from "./examples/BCAlertTitleOutlined.example";
import { BCAlertTitleWithCloseExample } from "./examples/BCAlertTitleWithClose.example";
import { BCAlertTitleLongContentExample } from "./examples/BCAlertTitleLongContent.example";
import { BCAlertTitleCustomStyledExample } from "./examples/BCAlertTitleCustomStyled.example";

const meta: Meta<typeof BCAlertTitle> = {
  title: "Components/BCAlertTitle",
  component: BCAlertTitle,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "BCAlertTitle is a wrapper around Material-UI's AlertTitle component. It provides a styled title for BCAlert components, making it easier to structure alert messages with clear headings.",
      },
    },
  },
  argTypes: {
    children: {
      control: "text",
      description: "The content of the alert title",
      table: {
        type: { summary: "node" },
      },
    },
    sx: {
      control: "object",
      description: "The system prop that allows defining custom styles",
      table: {
        type: { summary: "SxProps<Theme>" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCAlertTitle>;

export const Default: Story = {
  render: () => <BCAlertTitleDefaultExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleDefaultRaw,
      },
      description: {
        story: "Basic usage of BCAlertTitle within a BCAlert component.",
      },
    },
  },
};

export const AllSeverities: Story = {
  render: () => <BCAlertTitleSeveritiesExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleSeveritiesRaw,
      },
      description: {
        story:
          "BCAlertTitle automatically adapts its styling based on the severity of the parent BCAlert component (success, info, warning, error).",
      },
    },
  },
};

export const FilledVariant: Story = {
  render: () => <BCAlertTitleFilledExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleFilledRaw,
      },
      description: {
        story: "BCAlertTitle used with filled variant BCAlert components.",
      },
    },
  },
};

export const OutlinedVariant: Story = {
  render: () => <BCAlertTitleOutlinedExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleOutlinedRaw,
      },
      description: {
        story: "BCAlertTitle used with outlined variant BCAlert components.",
      },
    },
  },
};

export const WithCloseButton: Story = {
  render: () => <BCAlertTitleWithCloseExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleWithCloseRaw,
      },
      description: {
        story: "BCAlertTitle in a dismissible alert with a close button.",
      },
    },
  },
};

export const LongContent: Story = {
  render: () => <BCAlertTitleLongContentExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleLongContentRaw,
      },
      description: {
        story:
          "BCAlertTitle with longer content demonstrating how it helps organize substantial alert messages.",
      },
    },
  },
};

export const CustomStyled: Story = {
  render: () => <BCAlertTitleCustomStyledExample />,
  parameters: {
    docs: {
      source: {
        code: BCAlertTitleCustomStyledRaw,
      },
      description: {
        story: "BCAlertTitle with custom styling using the sx prop.",
      },
    },
  },
};
