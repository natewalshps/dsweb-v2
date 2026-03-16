import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIFormControl } from "../BCMUIFormControl/BCMUIFormControl";
import { BCMUIOutlinedInput } from "../BCMUIOutlinedInput/BCMUIOutlinedInput";
import { BCMUIInputLabel } from "../BCMUIInputLabel/BCMUIInputLabel";

import { BCMUIInputAdornment } from "./BCMUIInputAdornment";

const meta: Meta<typeof BCMUIInputAdornment> = {
  tags: ["autodocs"],
  title: "Material UI/InputAdornment",
  component: BCMUIInputAdornment,
};

export default meta;
type Story = StoryObj<typeof BCMUIInputAdornment>;
/**
 * This can be used to add a prefix, a suffix, or an action to an input. For instance, you can use an icon button to hide or reveal the password.
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-text-field/#input-adornments">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: "$",
    position: "start",
  },
  render: function render(args) {
    return (
      <BCMUIFormControl fullWidth sx={{ m: 1 }}>
        <BCMUIInputLabel htmlFor="outlined-adornment-amount">Amount</BCMUIInputLabel>
        <BCMUIOutlinedInput
          id="outlined-adornment-amount"
          value="1,000"
          startAdornment={<BCMUIInputAdornment {...args} />}
          label="Amount"
        />
      </BCMUIFormControl>
    );
  },
};
