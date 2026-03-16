import React from "react";
import { Button, CircularProgress } from "@mui/material";

import { BCSpinner } from "../BCSpinner";

import { BCButtonWithSpinnerProps } from "./types/BCButtonWithSpinnerProps";

export const BCButtonWithSpinner: React.FC<BCButtonWithSpinnerProps> = (props) => {
  const {
    spinner = false,
    circularProgress = false,
    children,
    color = "primary",
    linkId,
    ...rest
  } = props;
  const spinnerComponent = circularProgress ? (
    <CircularProgress
      color={color === "primary" ? "secondary" : "primary"}
      data-testid="circular-spinner"
      size="24px"
    />
  ) : (
    <BCSpinner variant={color === "primary" ? "secondary" : "primary"} />
  );
  return (
    <Button
      {...rest}
      link-id={linkId}
      aria-live="polite"
      aria-busy={spinner}
      color={color}
      variant="contained"
    >
      {!spinner ? <span>{children}</span> : spinnerComponent}
    </Button>
  );
};
