import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUISwitch } from "../BCMUISwitch/BCMUISwitch";

import { BCMUIFormControlLabel } from "./BCMUIFormControlLabel";

const meta: Meta<typeof BCMUIFormControlLabel> = {
  tags: ["autodocs"],
  title: "Material UI/FormControlLabel",
  component: BCMUIFormControlLabel,
  parameters: {
    controls: {
      exclude: ["control"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIFormControlLabel>;
/**
 * This component adds a label to a form control such as a checkbox or radio button.
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/form-control-label/">found here.</a>
 */
export const Playground: Story = {
  args: {
    control: <BCMUISwitch defaultChecked />,
    label: "Switch Label",
  },
};
