import { Stepper as MUIStepper, StepperProps as MUIStepperProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCStepperProps = Omit<
// MUIStepperProps,
// 'ref' | 'component'
// >;

export const BCMUIStepper = ({ ...rest }: MUIStepperProps) => <MUIStepper {...rest} />;
