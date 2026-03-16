import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIOutlinedInput } from "./BCMUIOutlinedInput";

const meta: Meta<typeof BCMUIOutlinedInput> = {
  tags: ["autodocs"],
  title: "Material UI/OutlinedInput",
  component: BCMUIOutlinedInput,
};

export default meta;
type Story = StoryObj<typeof BCMUIOutlinedInput>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/outlined-input/">found here.</a>
 */
export const Playground: Story = {
  args: {
    placeholder: "Placeholder for input",
  },
};
