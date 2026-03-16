import { StepLabel as MUIStepLabel, StepLabelProps as MUIStepLabelProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCStepLabelProps = Omit<
// MUIStepLabelProps,
// 'ref' | 'component'
// >;

export const BCMUIStepLabel = ({ ...rest }: MUIStepLabelProps) => <MUIStepLabel {...rest} />;
