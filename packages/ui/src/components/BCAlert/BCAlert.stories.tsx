import type { Meta, StoryObj } from "@storybook/react-vite";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { BCAlert } from "./index";

// Import example code as raw strings
import BCAlertSuccessExampleCode from "./examples/BCAlertSuccess.example.tsx?raw";
import BCAlertInfoExampleCode from "./examples/BCAlertInfo.example.tsx?raw";
import BCAlertWarningExampleCode from "./examples/BCAlertWarning.example.tsx?raw";
import BCAlertErrorExampleCode from "./examples/BCAlertError.example.tsx?raw";
import BCAlertFilledExampleCode from "./examples/BCAlertFilled.example.tsx?raw";
import BCAlertOutlinedExampleCode from "./examples/BCAlertOutlined.example.tsx?raw";
import BCAlertWithCloseExampleCode from "./examples/BCAlertWithClose.example.tsx?raw";
import BCAlertCustomIconExampleCode from "./examples/BCAlertCustomIcon.example.tsx?raw";
import BCAlertWithoutIconExampleCode from "./examples/BCAlertWithoutIcon.example.tsx?raw";
import BCAlertLongContentExampleCode from "./examples/BCAlertLongContent.example.tsx?raw";

const meta = {
  title: "Components/BCAlert",
  component: BCAlert,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
      description: {
        component:
          "BCAlert component displays brief messages for the user without interrupting their workflow. It supports different severity levels (success, info, warning, error) and optional actions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    severity: {
      control: "select",
      options: ["error", "warning", "info", "success"],
      description: "The severity of the alert. This defines the color and icon used.",
      table: {
        defaultValue: { summary: "success" },
      },
    },
    variant: {
      control: "select",
      options: ["standard", "filled", "outlined"],
      description: "The variant to use.",
      table: {
        defaultValue: { summary: "standard" },
      },
    },
    color: {
      control: "select",
      options: ["error", "warning", "info", "success"],
      description:
        "The main color for the alert. Unless provided, the value is taken from the severity prop.",
    },
    icon: {
      control: false,
      description:
        "Override the icon displayed before the children. Set to false to remove the icon.",
    },
    iconMapping: {
      control: false,
      description: "The mapping of severity to icon. Any icon can be used.",
    },
    action: {
      control: false,
      description: "The action to display. It renders after the message, at the end of the alert.",
    },
    closeText: {
      control: "text",
      description: "Override the default label for the close popup icon button.",
      table: {
        defaultValue: { summary: "Close" },
      },
    },
    onClose: {
      control: false,
      description:
        "Callback fired when the component requests to be closed. When provided and no action prop is set, a close icon button is displayed.",
    },
    sx: {
      control: false,
      description: "System prop to customize styling",
    },
  },
} satisfies Meta<typeof BCAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default success alert with standard variant
 */
export const Success: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertSuccessExampleCode,
      },
    },
  },
  render: () => <BCAlert severity="success">This is a success alert — check it out!</BCAlert>,
};

/**
 * Info alert displays informational messages
 */
export const Info: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertInfoExampleCode,
      },
    },
  },
  render: () => <BCAlert severity="info">This is an info alert — check it out!</BCAlert>,
};

/**
 * Warning alert for cautionary messages
 */
export const Warning: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertWarningExampleCode,
      },
    },
  },
  render: () => <BCAlert severity="warning">This is a warning alert — check it out!</BCAlert>,
};

/**
 * Error alert for error messages
 */
export const Error: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertErrorExampleCode,
      },
    },
  },
  render: () => <BCAlert severity="error">This is an error alert — check it out!</BCAlert>,
};

/**
 * Filled variant provides a more prominent alert
 */
export const FilledVariant: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertFilledExampleCode,
      },
    },
  },
  render: () => (
    <>
      <BCAlert severity="success" variant="filled" sx={{ mb: 2 }}>
        This is a success alert — check it out!
      </BCAlert>
      <BCAlert severity="info" variant="filled" sx={{ mb: 2 }}>
        This is an info alert — check it out!
      </BCAlert>
      <BCAlert severity="warning" variant="filled" sx={{ mb: 2 }}>
        This is a warning alert — check it out!
      </BCAlert>
      <BCAlert severity="error" variant="filled">
        This is an error alert — check it out!
      </BCAlert>
    </>
  ),
};

/**
 * Outlined variant for a subtle alert
 */
export const OutlinedVariant: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertOutlinedExampleCode,
      },
    },
  },
  render: () => (
    <>
      <BCAlert severity="success" variant="outlined" sx={{ mb: 2 }}>
        This is a success alert — check it out!
      </BCAlert>
      <BCAlert severity="info" variant="outlined" sx={{ mb: 2 }}>
        This is an info alert — check it out!
      </BCAlert>
      <BCAlert severity="warning" variant="outlined" sx={{ mb: 2 }}>
        This is a warning alert — check it out!
      </BCAlert>
      <BCAlert severity="error" variant="outlined">
        This is an error alert — check it out!
      </BCAlert>
    </>
  ),
};

/**
 * Alert with close button
 */
export const WithCloseButton: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertWithCloseExampleCode,
      },
    },
  },
  render: () => (
    <BCAlert
      severity="info"
      onClose={() => {
        console.log("Alert closed");
      }}
    >
      This alert has a close button — click it!
    </BCAlert>
  ),
};

/**
 * Alert with custom icon
 */
export const WithCustomIcon: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertCustomIconExampleCode,
      },
    },
  },
  render: () => (
    <BCAlert severity="success" icon={<CheckCircleOutlineIcon fontSize="inherit" />}>
      This alert has a custom icon!
    </BCAlert>
  ),
};

/**
 * Alert without icon
 */
export const WithoutIcon: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertWithoutIconExampleCode,
      },
    },
  },
  render: () => (
    <BCAlert severity="info" icon={false}>
      This alert has no icon
    </BCAlert>
  ),
};

/**
 * Alert with long content
 */
export const WithLongContent: Story = {
  parameters: {
    docs: {
      source: {
        code: BCAlertLongContentExampleCode,
      },
    },
  },
  render: () => (
    <BCAlert severity="warning">
      This is a warning alert with a longer message to demonstrate how the alert handles multiple
      lines of text. The alert will expand to accommodate the content while maintaining proper
      styling and readability.
    </BCAlert>
  ),
};

/**
 * All severities in standard variant
 */
export const AllSeverities: Story = {
  render: () => (
    <>
      <BCAlert severity="success" sx={{ mb: 2 }}>
        This is a success alert — check it out!
      </BCAlert>
      <BCAlert severity="info" sx={{ mb: 2 }}>
        This is an info alert — check it out!
      </BCAlert>
      <BCAlert severity="warning" sx={{ mb: 2 }}>
        This is a warning alert — check it out!
      </BCAlert>
      <BCAlert severity="error">This is an error alert — check it out!</BCAlert>
    </>
  ),
};

/**
 * Interactive playground for BCAlert
 */
export const Playground: Story = {
  args: {
    severity: "info",
    variant: "standard",
    children: "This is an alert message",
  },
};
