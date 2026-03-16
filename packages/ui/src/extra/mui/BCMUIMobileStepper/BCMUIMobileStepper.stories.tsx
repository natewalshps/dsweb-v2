import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { useArgs } from "storybook/preview-api";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIMobileStepper } from "./BCMUIMobileStepper";

const meta: Meta<typeof BCMUIMobileStepper> = {
  tags: ["autodocs"],
  title: "Material UI/MobileStepper",
  component: BCMUIMobileStepper,
};

export default meta;
type Story = StoryObj<typeof BCMUIMobileStepper>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-stepper/#mobile-stepper">found here.</a>
 */
export const Playground: Story = {
  args: {
    variant: "dots",
    steps: 6,
    position: "static",
    activeStep: 0,
    sx: { maxWidth: 400, flexGrow: 1 },
  },
  render: function render(args) {
    const [{ activeStep, steps }, updateArgs] = useArgs();

    return (
      <BCMUIMobileStepper
        {...args}
        nextButton={
          <BCMUIButton
            size="small"
            onClick={() => {
              updateArgs({ activeStep: activeStep + 1 });
            }}
            disabled={activeStep === steps - 1}
          >
            Next
            <KeyboardArrowRight />
          </BCMUIButton>
        }
        backButton={
          <BCMUIButton
            size="small"
            onClick={() => {
              updateArgs({ activeStep: activeStep - 1 });
            }}
            disabled={activeStep === 0}
          >
            <KeyboardArrowLeft />
            Back
          </BCMUIButton>
        }
      />
    );
  },
};
