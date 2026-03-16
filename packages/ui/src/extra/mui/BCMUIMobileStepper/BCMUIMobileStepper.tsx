import {
  MobileStepper as MUIMobileStepper,
  MobileStepperProps as MUIMobileStepperProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCMobileStepperProps = Omit<
// MUIMobileStepperProps,
// 'ref' | 'component'
// >;

export const BCMUIMobileStepper = ({ ...rest }: MUIMobileStepperProps) => (
  <MUIMobileStepper {...rest} />
);
