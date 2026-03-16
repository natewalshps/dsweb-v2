import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIFormControlLabel } from "../BCMUIFormControlLabel/BCMUIFormControlLabel";
import { BCMUIFormGroup } from "../BCMUIFormGroup/BCMUIFormGroup";

import { BCMUICheckbox } from "./BCMUICheckbox";

/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-checkbox/">found here.</a><br />
 * Scroll down for snippets with more examples.
 */

const meta: Meta<typeof BCMUICheckbox> = {
  tags: ["autodocs"],
  title: "Material UI/Checkbox",
  component: BCMUICheckbox,
};

export default meta;
type Story = StoryObj<typeof BCMUICheckbox>;
export const Playground: Story = {
  args: {},
};

export const WithLabel: Story = {
  render: function render(args) {
    return (
      <BCMUIFormGroup>
        <BCMUIFormControlLabel control={<BCMUICheckbox {...args} />} label="Label" />
        <BCMUIFormControlLabel control={<BCMUICheckbox {...args} />} label="Label 2" />
        <BCMUIFormControlLabel control={<BCMUICheckbox {...args} />} label="Label 3" />
      </BCMUIFormGroup>
    );
  },
};
