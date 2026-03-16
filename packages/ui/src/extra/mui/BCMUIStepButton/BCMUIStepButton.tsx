import { StepButton as MUIStepButton, StepButtonProps as MUIStepButtonProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCStepButtonProps = Omit<
// MUIStepButtonProps,
// 'ref' | 'component'
// >;

export const BCMUIStepButton = ({ ...rest }: MUIStepButtonProps) => <MUIStepButton {...rest} />;
