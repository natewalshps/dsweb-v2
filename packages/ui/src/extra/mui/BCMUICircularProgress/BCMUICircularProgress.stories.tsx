import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUICircularProgress } from "./BCMUICircularProgress";

const meta: Meta<typeof BCMUICircularProgress> = {
  tags: ["autodocs"],
  title: "Material UI/CircularProgress",
  component: BCMUICircularProgress,
};

export default meta;
type Story = StoryObj<typeof BCMUICircularProgress>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/circular-progress/">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
