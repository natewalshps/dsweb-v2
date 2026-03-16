import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIFilledInput } from "./BCMUIFilledInput";

const meta: Meta<typeof BCMUIFilledInput> = {
  tags: ["autodocs"],
  title: "Material UI/FilledInput",
  component: BCMUIFilledInput,
};

export default meta;
type Story = StoryObj<typeof BCMUIFilledInput>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/filled-input/">found here.</a>
 */
export const Playground: Story = {
  args: {
    name: "Input name here",
    placeholder: "Placeholder text here",
    size: "medium",
    type: "text",
    required: false,
    multiline: false,
    error: false,
  },
};
