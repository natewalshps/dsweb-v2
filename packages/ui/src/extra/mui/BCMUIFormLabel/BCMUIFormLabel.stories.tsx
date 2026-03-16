import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIFormControl } from "../BCMUIFormControl/BCMUIFormControl";
import { BCMUIFormGroup } from "../BCMUIFormGroup/BCMUIFormGroup";
import { BCMUIFormControlLabel } from "../BCMUIFormControlLabel/BCMUIFormControlLabel";
import { BCMUICheckbox } from "../BCMUICheckbox/BCMUICheckbox";

import { BCMUIFormLabel } from "./BCMUIFormLabel";

const meta: Meta<typeof BCMUIFormLabel> = {
  tags: ["autodocs"],
  title: "Material UI/FormLabel",
  component: BCMUIFormLabel,
};

export default meta;
type Story = StoryObj<typeof BCMUIFormLabel>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/form-label/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: function render(args) {
    return (
      <BCMUIFormControl component="fieldset">
        <BCMUIFormLabel {...args} component="legend">
          This is our FormLabel
        </BCMUIFormLabel>
        <BCMUIFormGroup aria-label="position" row>
          <BCMUIFormControlLabel
            value="end"
            control={<BCMUICheckbox />}
            label="Checkbox"
            labelPlacement="end"
          />
        </BCMUIFormGroup>
      </BCMUIFormControl>
    );
  },
};
