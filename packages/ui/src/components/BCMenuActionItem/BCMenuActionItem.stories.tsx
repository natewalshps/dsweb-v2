import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCMenuActionItem } from "./index";
import SaveIcon from "@mui/icons-material/Save";
import ShareIcon from "@mui/icons-material/Share";
import PrintIcon from "@mui/icons-material/Print";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";

const meta = {
  title: "Components/BCMenuActionItem",
  component: BCMenuActionItem,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    items: {
      description: "Array of menu action items with label, icon, onClick, and disabled",
    },
    backgroundColor: {
      control: "color",
      description: "Background color for the menu",
    },
    subHeading: {
      control: "text",
      description: "Optional subheading text displayed above the menu items",
    },
    width: {
      control: "text",
      description: "Width of the menu list (e.g. 200, '100%', '15rem')",
    },
    color: {
      control: "color",
      description: "Text and icon color for menu items",
    },
    hoverColor: {
      control: "color",
      description: "Background color on hover",
    },
    dividerColor: {
      control: "color",
      description: "Color of the divider",
    },
    dividerThickness: {
      control: "text",
      description: "Thickness of the divider",
    },
  },
} satisfies Meta<typeof BCMenuActionItem>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Positioned Icon Menu with Save, Share, and Print actions
 */
export const DefaultMenuActionItem: Story = {
  args: {
    items: [
      {
        label: "Save",
        icon: <SaveIcon fontSize="small" />,
        onClick: () => console.log("Save clicked"),
      },
      {
        label: "Share",
        icon: <ShareIcon fontSize="small" />,
        onClick: () => console.log("Share clicked"),
      },
      {
        label: "Print",
        icon: <PrintIcon fontSize="small" />,
        onClick: () => console.log("Print clicked"),
      },
    ],
    width: 200,
    backgroundColor: "#ffffff",
    hoverColor: "rgba(0, 0, 0, 0.04)",
    subHeading: "",
    dividerColor: "#e0e0e0",
    dividerThickness: "1px",
  },
};

/**
 * Menu with Edit, Copy, and Delete actions using a horizontal icon trigger
 */
export const EditActionsMenu: Story = {
  args: {
    items: [
      {
        label: "Edit",
        icon: <EditIcon fontSize="small" />,
        onClick: () => console.log("Edit clicked"),
      },
      {
        label: "Copy",
        icon: <ContentCopyIcon fontSize="small" />,
        onClick: () => console.log("Copy clicked"),
      },
      {
        label: "Delete",
        icon: <DeleteIcon fontSize="small" />,
        onClick: () => console.log("Delete clicked"),
      },
    ],
    width: 200,
    backgroundColor: "#ffffff",
    hoverColor: "rgba(0, 0, 0, 0.04)",
    subHeading: "",
    dividerColor: "#e0e0e0",
    dividerThickness: "1px",
  },
};

/**
 * Menu with a disabled item
 */
export const WithDisabledItem: Story = {
  args: {
    items: [
      {
        label: "Save",
        icon: <SaveIcon fontSize="small" />,
        onClick: () => console.log("Save clicked"),
      },
      {
        label: "Share",
        icon: <ShareIcon fontSize="small" />,
        disabled: true,
        onClick: () => console.log("Share clicked"),
      },
      {
        label: "Print",
        icon: <PrintIcon fontSize="small" />,
        onClick: () => console.log("Print clicked"),
      },
    ],
    width: 200,
    backgroundColor: "#ffffff",
    hoverColor: "rgba(0, 0, 0, 0.04)",
    subHeading: "",
    dividerColor: "#e0e0e0",
    dividerThickness: "1px",
  },
};

/**
 * Menu with custom width
 */
export const CustomWidth: Story = {
  args: {
    items: [
      {
        label: "Save",
        icon: <SaveIcon fontSize="small" />,
        onClick: () => console.log("Save clicked"),
      },
      {
        label: "Share",
        icon: <ShareIcon fontSize="small" />,
        onClick: () => console.log("Share clicked"),
      },
      {
        label: "Print",
        icon: <PrintIcon fontSize="small" />,
        onClick: () => console.log("Print clicked"),
      },
    ],
    width: "100px",
    subHeading: "Actions",
    backgroundColor: "#f0f0f0",
    hoverColor: "rgba(0, 0, 0, 0.04)",
    dividerColor: "#ccc",
    dividerThickness: "1px",
  },
};

/**
 * Menu with custom color and hover color
 */
export const CustomColors: Story = {
  args: {
    items: [
      {
        label: "Edit",
        icon: <EditIcon fontSize="small" />,
        onClick: () => console.log("Edit clicked"),
      },
      {
        label: "Copy",
        icon: <ContentCopyIcon fontSize="small" />,
        onClick: () => console.log("Copy clicked"),
      },
      {
        label: "Delete",
        icon: <DeleteIcon fontSize="small" />,
        onClick: () => console.log("Delete clicked"),
      },
    ],
    width: 200,
    color: "#1976d2",
    hoverColor: "#e3f2fd",
    subHeading: "Actions",
    backgroundColor: "#f0f0f0",
    dividerColor: "#e0e0e0",
    dividerThickness: "1px",
  },
};

/**
 * Menu with width, color, and hover color combined
 */
export const FullyCustomized: Story = {
  args: {
    items: [
      {
        label: "Save",
        icon: <SaveIcon fontSize="small" />,
        onClick: () => console.log("Save clicked"),
      },
      {
        label: "Share",
        icon: <ShareIcon fontSize="small" />,
        onClick: () => console.log("Share clicked"),
      },
      {
        label: "Print",
        icon: <PrintIcon fontSize="small" />,
        onClick: () => console.log("Print clicked"),
      },
    ],
    width: "200px",
    color: "#0c0c0cff",
    hoverColor: "#fff",
    subHeading: "Actions",
    backgroundColor: "#fff",
    dividerColor: "#ccc",
    dividerThickness: "1px",
  },
};
