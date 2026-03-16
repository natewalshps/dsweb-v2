import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIIcon } from "./BCMUIIcon";

const meta: Meta<typeof BCMUIIcon> = {
  tags: ["autodocs"],
  title: "Material UI/Icon",
  component: BCMUIIcon,
};

export default meta;
type Story = StoryObj<typeof BCMUIIcon>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/icons/#icon-font-icons">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: ["add_circle"],
  },
};
