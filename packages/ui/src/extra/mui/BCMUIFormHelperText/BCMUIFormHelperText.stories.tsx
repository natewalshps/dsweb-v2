import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIInputLabel } from "../BCMUIInputLabel/BCMUIInputLabel";
import { BCMUIInput } from "../BCMUIInput/BCMUIInput";
import { BCMUIFormControl } from "../BCMUIFormControl/BCMUIFormControl";

import { BCMUIFormHelperText } from "./BCMUIFormHelperText";

const meta: Meta<typeof BCMUIFormHelperText> = {
  tags: ["autodocs"],
  title: "Material UI/FormHelperText",
  component: BCMUIFormHelperText,
};

export default meta;
type Story = StoryObj<typeof BCMUIFormHelperText>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/form-helper-text/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: function render(args) {
    return (
      <BCMUIFormControl variant="standard">
        <BCMUIInputLabel htmlFor="component-helper">Name</BCMUIInputLabel>
        <BCMUIInput
          id="component-helper"
          defaultValue="Composed TextField"
          aria-describedby="component-helper-text"
        />
        <BCMUIFormHelperText {...args} id="component-helper-text">
          This is FormHelperText
        </BCMUIFormHelperText>
      </BCMUIFormControl>
    );
  },
};
