import { InputAdornment } from "@mui/material";
import React from "react";
import { BCInputComboProps } from "./types/BCInputComboProps";

export const BCInputCombo: React.FC<BCInputComboProps> = (props) => {
  const { input, button, disabled } = props;

  const ButtonNode = React.cloneElement(button, { disabled });

  const inputProps = {
    endAdornment: <InputAdornment position="end">{ButtonNode}</InputAdornment>,
  };

  const InputNode = React.cloneElement(input, { InputProps: inputProps, disabled });

  return <>{InputNode}</>;
};

BCInputCombo.displayName = "BCInputCombo";
