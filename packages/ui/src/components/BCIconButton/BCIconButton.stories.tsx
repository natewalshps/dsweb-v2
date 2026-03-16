import type { Meta, StoryObj } from "@storybook/react-vite";
import AlarmIcon from "@mui/icons-material/Alarm";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

import { BCIconButton } from "./index";

// Import example code as raw strings
import IconButtonExampleCode from "./examples/IconButton.example.tsx?raw";
import IconButtonSecondaryExampleCode from "./examples/IconButtonSecondary.example.tsx?raw";

const meta = {
  title: "Components/BCIconButton",
  component: BCIconButton,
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
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "error", "info", "success", "warning"],
      description: "The color of the icon button",
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "The size of the icon button",
    },
  },
} satisfies Meta<typeof BCIconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default icon button with primary color
 */
export const Default: Story = {
  args: {
    color: "primary",
    size: "medium",
    children: <AlarmIcon fontSize="inherit" />,
  },
  parameters: {
    docs: {
      source: {
        code: IconButtonExampleCode,
      },
    },
  },
};

/**
 * Icon button with secondary color
 */
export const Secondary: Story = {
  args: {
    color: "secondary",
    size: "medium",
    children: <DeleteIcon fontSize="inherit" />,
  },
  parameters: {
    docs: {
      source: {
        code: IconButtonSecondaryExampleCode,
      },
    },
  },
};

/**
 * Small size icon button
 */
export const SmallSize: Story = {
  args: {
    color: "primary",
    size: "small",
    children: <EditIcon fontSize="inherit" />,
  },
};

/**
 * Large size icon button
 */
export const LargeSize: Story = {
  args: {
    color: "primary",
    size: "large",
    children: <AlarmIcon fontSize="inherit" />,
  },
};

/**
 * Icon button with error color
 */
export const Error: Story = {
  args: {
    color: "error",
    size: "medium",
    children: <DeleteIcon fontSize="inherit" />,
  },
};
