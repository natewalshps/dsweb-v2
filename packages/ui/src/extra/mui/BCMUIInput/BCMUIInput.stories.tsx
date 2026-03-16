import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIInput } from "./BCMUIInput";

const meta: Meta<typeof BCMUIInput> = {
  tags: ["autodocs"],
  title: "Material UI/Input",
  component: BCMUIInput,
};

export default meta;
type Story = StoryObj<typeof BCMUIInput>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-text-field/#inputs">found here.</a>
 */
export const Playground: Story = {
  args: {
    defaultValue: "Input default value",
    inputProps: { "aria-label": "description" },
    multiline: false,
    error: false,
    size: "medium",
    fullWidth: false,
    color: "primary",
  },
};
