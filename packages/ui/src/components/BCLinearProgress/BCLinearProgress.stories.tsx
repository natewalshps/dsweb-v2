import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCLinearProgress } from "./index";
import { BCBox } from "@components/BCBox";

const meta: Meta<typeof BCLinearProgress> = {
  tags: ["autodocs"],
  title: "Components/BCLinearProgress",
  parameters: {
    layout: "centered",
    docs: {
      source: {
        type: "code",
        language: "tsx",
      },
    },
  },
  component: BCLinearProgress,
};

export default meta;
type Story = StoryObj<typeof BCLinearProgress>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/linear-progress/">found here.</a>
 */
export const Playground: Story = {
  render: () => (
    <BCBox sx={{ width: "100%", minWidth: 240, maxWidth: 600 }}>
      <BCLinearProgress />
    </BCBox>
  ),
  args: {},
  parameters: {
    docs: {
      source: {
        code: `<BCLinearProgress {...args} />`,
      },
    },
  },
};
