import { StandardTextFieldProps } from "@mui/material";

export interface BCTextInputFieldProps extends StandardTextFieldProps {
  instructionText?: string;
  helperText?: string;
  errorMessage?: string;
  "data-testid"?: string;
}
