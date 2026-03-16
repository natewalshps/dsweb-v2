import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIAvatar } from "./BCMUIAvatar";

const meta: Meta<typeof BCMUIAvatar> = {
  tags: ["autodocs"],
  title: "Material UI/Avatar",
  component: BCMUIAvatar,
};

export default meta;
type Story = StoryObj<typeof BCMUIAvatar>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-avatar/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: "AB",
  },
};
