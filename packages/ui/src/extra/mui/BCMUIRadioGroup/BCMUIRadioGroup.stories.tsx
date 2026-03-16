import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIFormControl } from "../BCMUIFormControl/BCMUIFormControl";
import { BCMUIRadio } from "../BCMUIRadio/BCMUIRadio";
import { BCMUIFormLabel } from "../BCMUIFormLabel/BCMUIFormLabel";

import { BCMUIRadioGroup } from "./BCMUIRadioGroup";
import { BCMUIFormHelperText } from "../BCMUIFormHelperText/BCMUIFormHelperText";

const meta: Meta<typeof BCMUIRadioGroup> = {
  tags: ["autodocs"],
  title: "Material UI/RadioGroup",
  component: BCMUIRadioGroup,
};

export default meta;
type Story = StoryObj<typeof BCMUIRadioGroup>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/joy-ui/react-radio-button/#usage-with-radio-group">found here.</a>
 */
export const Playground: Story = {
  args: {
    defaultValue: "female",
  },
  render: (args) => (
    <BCMUIFormControl>
      <BCMUIFormLabel>Gender</BCMUIFormLabel>
      <BCMUIRadioGroup {...args}>
        <BCMUIRadio
          value="female"
          label="Female"
          slotProps={{ input: { "aria-describedby": "female-helper-text" } }}
        />
        <BCMUIFormHelperText id="female-helper-text">
          Helper text for this radio.
        </BCMUIFormHelperText>
        <BCMUIRadio value="male" label="Male" />
        <BCMUIRadio value="other" label="Other" />
      </BCMUIRadioGroup>
      <BCMUIFormHelperText>This is helper text.</BCMUIFormHelperText>
    </BCMUIFormControl>
  ),
};
