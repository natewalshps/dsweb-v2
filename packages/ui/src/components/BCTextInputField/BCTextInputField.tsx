import React from "react";
import { FormControl, TextField, FormHelperText } from "@mui/material";

import { BCErrorMessageText } from "../BCErrorMessageText";
import { BCTextInputFieldProps } from "./types/BCTextInputFieldProps";

export const BCTextInputField: React.FC<BCTextInputFieldProps> = ({
  instructionText,
  helperText,
  errorMessage,
  "data-testid": dataTestId,
  ...rest
}) => {
  const updatedDataTestId = dataTestId ? `${dataTestId}-` : "";
  return (
    <FormControl>
      {instructionText && (
        <FormHelperText
          className="labelInstructionText"
          data-testid={`${updatedDataTestId}instruction-text`}
        >
          {instructionText}
        </FormHelperText>
      )}
      <TextField data-testid={`${updatedDataTestId}text-field`} {...rest} />
      {helperText && (
        <FormHelperText data-testid={`${updatedDataTestId}helper-text`}>
          {helperText}
        </FormHelperText>
      )}
      {errorMessage && (
        <BCErrorMessageText
          errorMessage={errorMessage}
          dataTestId={`${updatedDataTestId}error-message`}
        />
      )}
    </FormControl>
  );
};
