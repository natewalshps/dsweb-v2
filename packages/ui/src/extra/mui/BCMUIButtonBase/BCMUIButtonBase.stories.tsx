import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButtonBase } from "./BCMUIButtonBase";

const meta: Meta<typeof BCMUIButtonBase> = {
  tags: ["autodocs"],
  title: "Material UI/ButtonBase",
  component: BCMUIButtonBase,
};

export default meta;
type Story = StoryObj<typeof BCMUIButtonBase>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/button-base/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: "Press Me",
  },
};
