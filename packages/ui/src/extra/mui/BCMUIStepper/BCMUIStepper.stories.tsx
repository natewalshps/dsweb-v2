import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIStep } from "../BCMUIStep/BCMUIStep";
import { BCMUIStepLabel } from "../BCMUIStepLabel/BCMUIStepLabel";
import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUIStepper } from "./BCMUIStepper";

const meta: Meta<typeof BCMUIStepper> = {
  tags: ["autodocs"],
  title: "Material UI/Stepper",
  component: BCMUIStepper,
};

export default meta;
type Story = StoryObj<typeof BCMUIStepper>;

const steps = ["Select campaign settings", "Create an ad group", "Create an ad"];

/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-stepper/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: (args) => {
    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set<number>());

    const isStepOptional = (step: number) => {
      return step === 1;
    };

    const isStepSkipped = (step: number) => {
      return skipped.has(step);
    };

    const handleNext = () => {
      let newSkipped = skipped;
      if (isStepSkipped(activeStep)) {
        newSkipped = new Set(newSkipped.values());
        newSkipped.delete(activeStep);
      }

      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      setSkipped(newSkipped);
    };

    const handleBack = () => {
      setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
      if (!isStepOptional(activeStep)) {
        // You probably want to guard against something like this,
        // it should never occur unless someone's actively trying to break something.
        throw new Error("You can't skip a step that isn't optional.");
      }

      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      setSkipped((prevSkipped) => {
        const newSkipped = new Set(prevSkipped.values());
        newSkipped.add(activeStep);
        return newSkipped;
      });
    };

    const handleReset = () => {
      setActiveStep(0);
    };

    return (
      <BCMUIBox sx={{ width: "100%" }}>
        <BCMUIStepper {...args} activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps: { completed?: boolean } = {};
            const labelProps: {
              optional?: React.ReactNode;
            } = {};
            if (isStepOptional(index)) {
              labelProps.optional = <BCMUITypography variant="caption">Optional</BCMUITypography>;
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <BCMUIStep key={label} {...stepProps}>
                <BCMUIStepLabel {...labelProps}>{label}</BCMUIStepLabel>
              </BCMUIStep>
            );
          })}
        </BCMUIStepper>
        {activeStep === steps.length ? (
          <>
            <BCMUITypography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </BCMUITypography>
            <BCMUIBox sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <BCMUIBox sx={{ flex: "1 1 auto" }} />
              <BCMUIButton onClick={handleReset}>Reset</BCMUIButton>
            </BCMUIBox>
          </>
        ) : (
          <>
            <BCMUITypography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</BCMUITypography>
            <BCMUIBox sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
              <BCMUIButton
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </BCMUIButton>
              <BCMUIBox sx={{ flex: "1 1 auto" }} />
              {isStepOptional(activeStep) && (
                <BCMUIButton color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </BCMUIButton>
              )}
              <BCMUIButton onClick={handleNext}>
                {activeStep === steps.length - 1 ? "Finish" : "Next"}
              </BCMUIButton>
            </BCMUIBox>
          </>
        )}
      </BCMUIBox>
    );
  },
};
