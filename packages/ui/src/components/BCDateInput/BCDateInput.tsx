import React from "react";
import TextField, { TextFieldProps as MuiTextFieldProps } from "@mui/material/TextField";

import { BCformatMonthDayYear } from "./BCdateFormatter";

export const BCDateInput: React.FC<MuiTextFieldProps> = ({ onChange, onBlur, value, ...props }) => {
  const [localValue, setLocalValue] = React.useState(BCformatMonthDayYear((value as string) || ""));
  const [formattedValue, setFormattedValue] = React.useState(localValue);

  function onChangeLocal(e: React.ChangeEvent<HTMLInputElement>) {
    const formattedDate = BCformatMonthDayYear(e.target.value);
    setLocalValue(e.target.value);
    setFormattedValue(formattedDate);

    if (onChange) {
      onChange(e);
    }
  }

  function onBlurLocal(e: React.FocusEvent<HTMLInputElement>) {
    setLocalValue(formattedValue);

    if (onChange) {
      onChange({ ...e, target: { ...e.target, value: formattedValue } });
    }

    if (onBlur) {
      onBlur(e);
    }
  }

  React.useEffect(() => {
    if (value !== localValue) {
      setLocalValue(BCformatMonthDayYear((value as string) || ""));
    }
  }, [value]);

  return <TextField {...props} value={localValue} onChange={onChangeLocal} onBlur={onBlurLocal} />;
};

BCDateInput.displayName = "BCDateInput";
