import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCDashboardColumnsMenuDefaultExample } from "./examples/BCDashboardColumnsMenuDefault.example";
import BCDashboardColumnsMenuDefaultCode from "./examples/BCDashboardColumnsMenuDefault.example.tsx?raw";

const metaBasic = {
  title: "Components/BCDashboardColumnsMenu",
  component: BCDashboardColumnsMenuDefaultExample,
  parameters: {
    layout: "centered",
    docs: {
      source: {
        code: BCDashboardColumnsMenuDefaultCode,
        language: "tsx",
        type: "code",
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta<typeof BCDashboardColumnsMenuDefaultExample>;

export default metaBasic;
type Story = StoryObj<typeof metaBasic>;
export const Basic: Story = {};

export const DashboardColumnsMenuDefault: Story = {
  render: () => <BCDashboardColumnsMenuDefaultExample />,
  parameters: {
    docs: {
      source: {
        code: BCDashboardColumnsMenuDefaultCode,
        language: "tsx",
        type: "code",
      },
    },
  },
};
