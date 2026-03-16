import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIInput } from "../BCMUIInput/BCMUIInput";
import { BCMUIFormControl } from "../BCMUIFormControl/BCMUIFormControl";

import { BCMUIInputLabel } from "./BCMUIInputLabel";

const meta: Meta<typeof BCMUIInputLabel> = {
  tags: ["autodocs"],
  title: "Material UI/InputLabel",
  component: BCMUIInputLabel,
};

export default meta;
type Story = StoryObj<typeof BCMUIInputLabel>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/input-label/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: "This is an InputLabel",
    htmlFor: "component-simple",
  },
  render: function render(args) {
    return (
      <BCMUIFormControl variant="standard">
        <BCMUIInputLabel {...args}>{args.children}</BCMUIInputLabel>
        <BCMUIInput id="component-simple" defaultValue="Composed TextField" />
      </BCMUIFormControl>
    );
  },
};
