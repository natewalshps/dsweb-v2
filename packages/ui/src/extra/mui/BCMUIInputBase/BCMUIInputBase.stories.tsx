import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIInputBase } from "./BCMUIInputBase";

const meta: Meta<typeof BCMUIInputBase> = {
  tags: ["autodocs"],
  title: "Material UI/InputBase",
  component: BCMUIInputBase,
};

export default meta;
type Story = StoryObj<typeof BCMUIInputBase>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/input-base/">found here.</a>
 */
export const Playground: Story = {
  args: {
    size: "medium",
    placeholder: "InputBase placeholder",
    inputProps: { "aria-label": "search google maps" },
  },
};
