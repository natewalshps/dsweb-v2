import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "./BCMUIButton";

const meta: Meta<typeof BCMUIButton> = {
  tags: ["autodocs"],
  title: "Material UI/Button",
  component: BCMUIButton,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIButton>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-button/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: "Press Me",
    variant: "contained",
  },
};
