import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUISwitch } from "./BCMUISwitch";

const meta: Meta<typeof BCMUISwitch> = {
  tags: ["autodocs"],
  title: "Material UI/Switch",
  component: BCMUISwitch,
};

export default meta;
type Story = StoryObj<typeof BCMUISwitch>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-switch/">found here.</a>
 */
export const Playground: Story = {
  args: {},
};
