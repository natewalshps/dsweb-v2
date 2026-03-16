import {
  StepContent as MUIStepContent,
  StepContentProps as MUIStepContentProps,
} from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCStepContentProps = Omit<
// MUIStepContentProps,
// 'ref' | 'component'
// >;

export const BCMUIStepContent = ({ ...rest }: MUIStepContentProps) => <MUIStepContent {...rest} />;
