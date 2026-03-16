import { Step as MUIStep, StepProps as MUIStepProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCStepProps = Omit<
// MUIStepProps,
// 'ref' | 'component'
// >;

export const BCMUIStep = ({ ...rest }: MUIStepProps) => <MUIStep {...rest} />;
