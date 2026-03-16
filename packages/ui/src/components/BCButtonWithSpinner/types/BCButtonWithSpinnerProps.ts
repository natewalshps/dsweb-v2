import { ButtonProps } from "@mui/material";

export interface BCButtonWithSpinnerProps extends ButtonProps {
  spinner?: boolean;
  circularProgress?: boolean;
  linkId?: string;
}
