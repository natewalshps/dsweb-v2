import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCOverviewCard } from "./index";

const meta = {
  title: "Components/BCOverviewCard",
  component: BCOverviewCard,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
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
    },
    borderStyle: {
      control: "select",
      options: ["dashed", "outlined", "raised"],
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
    },
    title: {
      control: "text",
    },
    items: {
      control: "object",
      description: "Simple mode: Array of items. Mutually exclusive with 'sections'.",
    },
    itemLayout: {
      control: "radio",
      options: ["vertical", "horizontal"],
      table: {
        type: { summary: "'horizontal' | 'vertical'" },
      },
      description:
        "Layout for each key-value pair. 'horizontal': value next to label. 'vertical': value below label.",
    },
    columns: {
      control: "number",
      min: 1,
      table: {
        type: { summary: "number" },
      },
      description:
        "Number of columns to distribute items across. Applies to both simple mode and sections mode.",
    },
    showGroupDividers: {
      control: "boolean",
      table: {
        type: { summary: "boolean" },
      },
      description: "Only for simple mode (items). Groups items by 4 with dividers.",
    },
    showSectionDividers: {
      control: "boolean",
      table: {
        type: { summary: "boolean" },
      },
      description: "Only for sections mode. Shows dividers between sections.",
    },
    footerItems: {
      control: "object",
      description:
        "Extra information displayed at the bottom as footer, separated by a divider. Used in both simple mode and sections mode.",
    },
    sections: {
      control: "object",
      description: "Sections mode: Array of sections. Mutually exclusive with 'items'.",
    },
    zeroPadding: {
      control: "boolean",
      table: {
        type: { summary: "boolean" },
      },
    },
  },
} satisfies Meta<typeof BCOverviewCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    borderRadiusSize: "mediumBorderRadius",
    title: "Employee Information",
    items: [
      { label: "Employee ID", value: "EMP-12345" },
      { label: "Full Name", value: "John Doe" },
      { label: "Department", value: "Engineering" },
      { label: "Position", value: "Senior Developer" },
      { label: "Email", value: "john.doe@company.com" },
      { label: "Phone", value: "(555) 123-4567" },
      { label: "Start Date", value: "01/15/2020" },
      { label: "Manager", value: "Jane Smith" },
      { label: "Status", value: "Active" },
    ],
    itemLayout: "horizontal",
    columns: 2,
    showGroupDividers: true,
    zeroPadding: false,
  },
  render: (args) => <BCOverviewCard {...args} sx={{ p: 3 }}></BCOverviewCard>,
};

export const WithSections: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    borderRadiusSize: "mediumBorderRadius",
    title: "Plan Information",
    itemLayout: "horizontal",
    columns: 2,
    showSectionDividers: false,
    sections: [
      {
        subtitle: "Coverage Details",
        items: [
          { label: "Plan Type", value: "PPO" },
          { label: "Coverage Level", value: "Employee + Family" },
          { label: "Network", value: "Nationwide" },
          { label: "Deductible", value: "$1,500" },
        ],
        footerItems: [
          { label: "Premium", value: "$450/month" },
          { label: "Status", value: "Active" },
        ],
      },
      {
        subtitle: "Benefits Summary",
        items: [
          { label: "Office Visit", value: "$25 copay" },
          { label: "Specialist", value: "$50 copay" },
          { label: "Emergency Room", value: "$250 copay" },
          { label: "Prescription", value: "$10/$30/$60" },
        ],
      },
      {
        subtitle: "Additional Information",
        items: [
          { label: "Effective Date", value: "01/01/2026" },
          { label: "Renewal Date", value: "12/31/2026" },
          { label: "Policy Number", value: "POL-789456" },
          { label: "Group Number", value: "GRP-123" },
        ],
        footerItems: [
          { label: "Total Annual Cost", value: "$5,400" },
          { label: "Last Updated", value: "02/13/2026" },
        ],
      },
    ],
    zeroPadding: false,
  },
  render: (args) => <BCOverviewCard {...args} sx={{ p: 3 }}></BCOverviewCard>,
};

export const WithMultipleColumns: Story = {
  args: {
    cardColor: "default",
    borderStyle: "outlined",
    borderRadiusSize: "mediumBorderRadius",
    title: "System Metrics",
    items: [
      { label: "CPU Usage", value: "45%" },
      { label: "Memory", value: "8.2 GB" },
      { label: "Disk Space", value: "125 GB" },
      { label: "Network In", value: "1.2 MB/s" },
      { label: "Network Out", value: "850 KB/s" },
      { label: "Uptime", value: "15 days" },
      { label: "Active Users", value: "1,234" },
      { label: "Requests/min", value: "5,678" },
      { label: "Error Rate", value: "0.02%" },
      { label: "Response Time", value: "45ms" },
    ],
    itemLayout: "horizontal",
    columns: 4,
    showGroupDividers: false,
    zeroPadding: false,
  },
  render: (args) => <BCOverviewCard {...args} sx={{ p: 3 }}></BCOverviewCard>,
};
