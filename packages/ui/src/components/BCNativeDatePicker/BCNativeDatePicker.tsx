import React, { useEffect, useState } from "react";
import { TextField } from "@mui/material";
import { BCNativeDatePickerProps } from "./types/BCNativeDatePickerProps";

export const BCNativeDatePicker: React.FC<BCNativeDatePickerProps> = (props) => {
  const { label, value, maxDate, minDate, required, onDateChange, ...rest } = props;
  const [date, setDate] = useState(value);

  useEffect(() => {
    setDate(value);
  }, [value]);

  return (
    <TextField
      {...rest}
      required
      label={label}
      InputLabelProps={{ required }}
      type="date"
      value={date}
      onChange={(e) => {
        setDate(e.target.value);
        if (onDateChange) {
          onDateChange(e.target.value);
        }
      }}
      variant="outlined"
      inputProps={{ max: maxDate, min: minDate }}
    />
  );
};
BCNativeDatePicker.displayName = "BCNativeDatePicker";
