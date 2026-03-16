import React from "react";
import { TextFieldProps, TextField } from "@mui/material";

export const BCTextField: React.FC<TextFieldProps> = ({ ...props }) => {
  return <TextField {...props} />;
};

export default BCTextField;
export { type TextFieldProps as BCTextFieldProps } from "@mui/material";
