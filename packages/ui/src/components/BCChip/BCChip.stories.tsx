import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCChip, type BCChipProps } from "./index";
import DoneIcon from "@mui/icons-material/Done";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import Star from "@mui/icons-material/Star";
import Stars from "@mui/icons-material/Stars";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
// import FlagIcon from "@mui/icons-material/Flag";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import { Badge } from "@mui/material";

import OptumChipExampleCode from "./examples/OptumChip.example.tsx?raw";
import InformationalChipExampleCode from "./examples/InformationalChip.example.tsx?raw";

const meta = {
  title: "Components/BCChip",
  component: BCChip,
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
    label: {
      control: "text",
      description: "The content of the label.",
    },
    // color: {
    //   control: "radio",
    //   options: ["default", "primary", "secondary"],
    //   description: "The color of the component.",
    // },
    size: {
      control: "radio",
      options: ["small", "medium"],
      description: "The size of the chip.",
    },
    variant: {
      control: "radio",
      options: ["filled", "outlined"],
      description: "The variant to use.",
    },
    clickable: {
      control: "boolean",
      description: "If true, the chip will appear clickable.",
    },
    onDelete: {
      control: false,
      description: "Callback fired when the delete icon is clicked.",
    },
    icon: {
      control: false,
      description: "Icon element.",
    },
    deleteIcon: {
      control: false,
      description: "Override the default delete icon element.",
    },
    className: {
      control: "text",
      description: "Custom class for chip tag styles.",
    },
  },
} satisfies Meta<typeof BCChip>;

export default meta;
type Story = StoryObj<typeof meta>;

const noop = () => undefined;

const render = (args: BCChipProps) => {
  const isSuccess = args.label === "success status" || args.className === "MuiChip-customSuccess";

  const baseSx = {
    color: "primary.main",
    borderColor: "primary.main",
    "& .MuiChip-icon": {
      color: "primary.main",
      fontSize: "1.25rem",
    },
    "& .MuiChip-deleteIcon": {
      color: "primary.main",
      fontSize: "1.25rem",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      marginRight: "4px",
    },
  };

  const successSx = {
    padding: "8px 4px",
    borderRadius: "8px",
    fontWeight: 500,
    fontSize: "0.875rem",
    border: "none",
    backgroundColor: "#E6F7E9",
    color: "#19191A",
    "& .MuiChip-icon": { color: "#1B5E20" },
  };

  return <BCChip {...args} sx={{ ...baseSx, ...(isSuccess ? successSx : {}) }} />;
};

/**
 * Default chip state with standard label
 */
export const Default: Story = {
  render,
  args: {
    clickable: true,
    label: "Label",
    size: "medium",
    variant: "outlined",
  },
};

/**
 * Small size chip with icon and delete action
 */
export const Small: Story = {
  render,
  args: {
    clickable: true,
    label: "Small Chip",
    icon: <CheckCircleOutlinedIcon aria-label="Action successful" />,
    onDelete: noop,
    size: "small",
    variant: "outlined",
  },
};

// /**
//  * Medium size chip with icon and delete action
//  */
export const Medium: Story = {
  render,
  args: {
    clickable: true,
    label: "Medium Chip",
    icon: <CheckCircleOutlinedIcon aria-label="Action successful" />,
    onDelete: noop,
    size: "medium",
    variant: "outlined",
  },
};

// /**
//  * Selected state
//  */
export const Selected: Story = {
  render,
  args: {
    clickable: true,
    label: "Selected",
    icon: <DoneIcon />,
    size: "medium",
    variant: "filled",
  },
};

// /**
//  * Delete icon example (expand)
//  */
export const DeleteExpand: Story = {
  render,
  args: {
    clickable: true,
    label: "Expand",
    deleteIcon: <ExpandMore />,
    onDelete: noop,
    size: "medium",
    variant: "outlined",
  },
};

// /**
//  * Delete icon example (collapse)
//  */
export const DeleteCollapse: Story = {
  render,
  args: {
    clickable: true,
    label: "Collapse",
    deleteIcon: <ExpandLess />,
    onDelete: noop,
    size: "medium",
    variant: "outlined",
  },
};

// /**
//  * Alert tag styling
//  */
export const Alert: Story = {
  render,
  args: {
    clickable: false,
    className: "MuiChip-customAlert",
    icon: <ErrorIcon aria-label="Error occurred. Try again." />,
    label: "alert status",
    size: "small",
  },
};

// /**
//  * Success tag styling
//  */
export const Success: Story = {
  render,
  args: {
    clickable: false,
    className: "MuiChip-customSuccess",
    icon: <CheckCircleOutlinedIcon aria-label="Action successful" />,
    label: "Active",
    size: "small",
  },
};

// /**
//  * Informational tag styling
//  */
export const Informational: Story = {
  args: {
    clickable: false,
    className: "MuiChip-customInfo",
    label: "#771991508632",
    size: "small",
  },
  render: (args) => (
    <BCChip
      {...args}
      variant="filled"
      sx={{
        padding: "8px 4px",
        borderRadius: "8px",
        fontWeight: 500,
        fontSize: "0.875rem",
        border: "none",
        backgroundColor: "#EBE8E1",
        color: "rgba(0,0,0,0.87)",
        "& .MuiChip-icon": { color: "rgba(0,0,0,0.87)" },
        "& .MuiChip-deleteIcon": { color: "rgba(0,0,0,0.87)" },
      }}
    />
  ),
  parameters: {
    docs: {
      source: {
        code: InformationalChipExampleCode,
      },
    },
  },
};

// /**
//  * Warning tag styling
//  */
export const Warning: Story = {
  render,
  args: {
    clickable: false,
    className: "MuiChip-customWarning",
    icon: <WarningIcon aria-label="Warning. Attention required." />,
    label: "warning",
    size: "small",
  },
};

// /**
//  * Neutral tag styling
//  */
export const Neutral: Story = {
  render,
  args: {
    clickable: false,
    className: "MuiChip-customNeutral",
    icon: <DescriptionOutlinedIcon aria-label="FYI" />,
    label: "Label",
    size: "small",
  },
};

// /**
//  * Transparent tag styling
//  */
export const Transparent: Story = {
  render,
  args: {
    clickable: false,
    className: "MuiChip-customTransparent",
    icon: <Star />,
    label: "Preferred",
    size: "small",
  },
};

// /**
//  * Alternate icons
//  */
export const StarsIcon: Story = {
  render,
  args: {
    clickable: false,
    icon: <Stars />,
    label: "Featured",
    size: "small",
  },
};

/**
 * Optum chip (active = outlined + tick icon)
 */
export const OptumChip: Story = {
  render: (args) => {
    const [active, setActive] = useState(false);

    return (
      <BCChip
        {...args}
        clickable
        icon={active ? <DoneIcon /> : undefined}
        label={active ? "Active" : "In-active"}
        variant="outlined"
        onClick={() => setActive((prev) => !prev)}
        sx={{
          color: active ? "primary.main" : "secondary.dark",
          backgroundColor: active ? "#E3F2FD" : "transparent",
          fontFamily: "EnterpriseSans-Regular, Arial, sans-serif",
          "& .MuiChip-icon": {
            color: "primary.main",
            fontSize: "1.25rem",
          },
          "& .MuiChip-deleteIcon": {
            color: "primary.main",
            fontSize: "1.25rem",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            marginRight: "4px",
          },
        }}
        deleteIcon={
          <Badge
            badgeContent={active ? 8 : 24}
            color="primary"
            sx={{
              "& .MuiBadge-badge": {
                position: "static",
                transform: "none",
                backgroundColor: active ? "primary.main" : "#E3F2FD",
                color: active ? "background.paper" : "primary.main",
                fontWeight: 600,
                fontSize: "0.75rem",
                borderRadius: "25%",
                marginRight: "8px",
                border: "none",
              },
            }}
          />
        }
        onDelete={noop}
      />
    );
  },
  args: {
    size: "medium",
  },
  parameters: {
    docs: {
      source: {
        code: OptumChipExampleCode,
      },
    },
  },
};
