import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIStepper } from "../BCMUIStepper/BCMUIStepper";
import { BCMUIStep } from "../BCMUIStep/BCMUIStep";

import { BCMUIStepButton } from "./BCMUIStepButton";

const meta: Meta<typeof BCMUIStepButton> = {
  tags: ["autodocs"],
  title: "Material UI/StepButton",
  component: BCMUIStepButton,
};

export default meta;
type Story = StoryObj<typeof BCMUIStepButton>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/step-button/">found here.</a>
 */
export const Playground: Story = {
  args: {
    color: "inherit",
  },
  render: function render(args) {
    return (
      <BCMUIBox sx={{ width: "100%" }}>
        <BCMUIStepper activeStep={0} alternativeLabel>
          <BCMUIStep key="Step Button label" completed={1}>
            <BCMUIStepButton {...args}>Step Button label</BCMUIStepButton>
          </BCMUIStep>
        </BCMUIStepper>
      </BCMUIBox>
    );
  },
};
