import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIStepper } from "../BCMUIStepper/BCMUIStepper";
import { BCMUIStepLabel } from "../BCMUIStepLabel/BCMUIStepLabel";

import { BCMUIStep } from "./BCMUIStep";

const meta: Meta<typeof BCMUIStep> = {
  tags: ["autodocs"],
  title: "Material UI/Step",
  component: BCMUIStep,
};

export default meta;
type Story = StoryObj<typeof BCMUIStep>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/step/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: function render(args) {
    return (
      <BCMUIBox sx={{ width: "100%" }}>
        <BCMUIStepper activeStep={0} alternativeLabel>
          <BCMUIStep {...args} key="Our step label">
            <BCMUIStepLabel>Our step label</BCMUIStepLabel>
          </BCMUIStep>
        </BCMUIStepper>
      </BCMUIBox>
    );
  },
};
