import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIStepper } from "../BCMUIStepper/BCMUIStepper";
import { BCMUIStep } from "../BCMUIStep/BCMUIStep";

import { BCMUIStepLabel } from "./BCMUIStepLabel";

const meta: Meta<typeof BCMUIStepLabel> = {
  tags: ["autodocs"],
  title: "Material UI/StepLabel",
  component: BCMUIStepLabel,
};

export default meta;
type Story = StoryObj<typeof BCMUIStepLabel>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/step-label/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: (args) => {
    return (
      <BCMUIStepper activeStep={1} alternativeLabel>
        <BCMUIStep key="Our Label Text">
          <BCMUIStepLabel {...args}>Our Label Text</BCMUIStepLabel>
        </BCMUIStep>
      </BCMUIStepper>
    );
  },
};
