import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIStepper } from "../BCMUIStepper/BCMUIStepper";
import { BCMUIStepLabel } from "../BCMUIStepLabel/BCMUIStepLabel";
import { BCMUIStep } from "../BCMUIStep/BCMUIStep";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIStepContent } from "./BCMUIStepContent";

const meta: Meta<typeof BCMUIStepContent> = {
  tags: ["autodocs"],
  title: "Material UI/StepContent",
  component: BCMUIStepContent,
  parameters: {
    controls: {
      exclude: ["children"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIStepContent>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/step-content/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: (
      <>
        <BCMUITypography>
          This is our Step description text. For each ad campaign that you create, you can control
          how much you&apos;re willing to spend on clicks and conversions, which networks and
          geographical locations you want your ads to show on, and more.
        </BCMUITypography>
        <BCMUIBox sx={{ mb: 2 }}>
          <div>
            <BCMUIButton variant="contained" sx={{ mt: 1, mr: 1 }}>
              Continue
            </BCMUIButton>
            <BCMUIButton sx={{ mt: 1, mr: 1 }}>Back</BCMUIButton>
          </div>
        </BCMUIBox>
      </>
    ),
  },
  render: function render(args) {
    return (
      <BCMUIBox sx={{ width: "100%", height: 200 }}>
        <BCMUIStepper activeStep={0} orientation="vertical">
          <BCMUIStep key="Our step label">
            <BCMUIStepLabel>Our step label</BCMUIStepLabel>
            <BCMUIStepContent {...args} />
          </BCMUIStep>
          <BCMUIStep key="Our step label2">
            <BCMUIStepLabel>Our step label2</BCMUIStepLabel>
            <BCMUIStepContent>
              <BCMUITypography>
                This is our Step 2 description text. For each ad campaign that you create, you can
                control how much you&apos;re willing to spend on clicks and conversions, which
                networks and geographical locations you want your ads to show on, and more.
              </BCMUITypography>
              <BCMUIBox sx={{ mb: 2 }}>
                <div>
                  <BCMUIButton variant="contained" sx={{ mt: 1, mr: 1 }}>
                    Continue
                  </BCMUIButton>
                  <BCMUIButton sx={{ mt: 1, mr: 1 }}>Back</BCMUIButton>
                </div>
              </BCMUIBox>
            </BCMUIStepContent>
          </BCMUIStep>
        </BCMUIStepper>
      </BCMUIBox>
    );
  },
};
