import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUILinearProgress } from "./BCMUILinearProgress";

const meta: Meta<typeof BCMUILinearProgress> = {
  tags: ["autodocs"],
  title: "Material UI/LinearProgress",
  component: BCMUILinearProgress,
};

export default meta;
type Story = StoryObj<typeof BCMUILinearProgress>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/linear-progress/">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
