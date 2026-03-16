import React from "react";
import { Button as MuiButton, ButtonProps } from "@mui/material";

export const BCButton = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
  return <MuiButton ref={ref} {...props} />;
});

BCButton.displayName = "BCButton";

export default BCButton;

export type { ButtonProps as BCButtonProps } from "@mui/material";
