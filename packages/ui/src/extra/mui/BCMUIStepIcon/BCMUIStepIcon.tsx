import { StepIcon as MUIStepIcon, StepIconProps as MUIStepIconProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCStepIconProps = Omit<
// MUIStepIconProps,
// 'ref' | 'component'
// >;

export const BCMUIStepIcon = ({ ...rest }: MUIStepIconProps) => <MUIStepIcon {...rest} />;
