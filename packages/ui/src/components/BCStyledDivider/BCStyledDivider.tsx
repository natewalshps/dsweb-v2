import * as React from "react";
import { useTheme } from "@mui/material";
import { BCDivider } from "@components/BCDivider";
import { BCStyledDividerProps } from "./types/BCStyledDividerProps";

export const BCStyledDivider: React.FC<BCStyledDividerProps> = ({
  orientation,
  variant,
  length,
  color,
  dataTestId,
  thikness,
  ...props
}) => {
  const theme = useTheme();
  const updatedDataTestId = dataTestId ? `${dataTestId}-` : "";
  let width = "4px";
  let height = "4px";
  if (orientation === "horizontal") {
    width = variant === "fullWidth" ? "100%" : length || "60px";
    height = thikness || "4px";
  } else {
    width = thikness || "4px";
    height = variant === "fullWidth" ? "100%" : length || "60px";
  }

  return (
    <BCDivider
      data-testid={`${updatedDataTestId}styledDivider`}
      sx={{
        background: color || theme?.palette?.primary?.main,
        width,
        height,
        margin: variant === "middle" ? "0 auto" : "0",
      }}
      {...props}
    />
  );
};
