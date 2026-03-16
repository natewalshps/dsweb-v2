import ErrorIcon from "@mui/icons-material/Error";
import { FormHelperText } from "@mui/material";
import React from "react";

export interface BCErrorMessageTextProps {
  id?: string;
  errorMessage: string;
  errorIcon?: boolean;
  dataTestId?: string;
}

export const BCErrorMessageText: React.FC<BCErrorMessageTextProps> = (props) => {
  const { id, errorMessage, errorIcon, dataTestId } = props;
  return (
    <FormHelperText id={id} error sx={{ display: "flex", alignItems: "center" }}>
      {errorIcon && (
        <ErrorIcon
          data-testid={dataTestId ? `${dataTestId}-ErrorMessageTextIcon` : "ErrorMessageTextIcon"}
          fontSize="small"
          sx={{ mr: 0.5 }}
        />
      )}{" "}
      {errorMessage}
    </FormHelperText>
  );
};
