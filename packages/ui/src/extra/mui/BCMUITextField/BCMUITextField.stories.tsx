import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUITextField } from "./BCMUITextField";

const meta: Meta<typeof BCMUITextField> = {
  tags: ["autodocs"],
  title: "Material UI/TextField",
  component: BCMUITextField,
};

export default meta;
type Story = StoryObj<typeof BCMUITextField>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-text-field/">found here.</a>
 */
export const Playground: Story = {
  args: {
    placeholder: "InputField placeholder",
  },
};
