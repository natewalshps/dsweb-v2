import React from "react";
import { useId } from "react-id-generator";
import { FormLabel, Box, FormControl, FormGroup, FormHelperText, Checkbox } from "@mui/material";
import { BCRHFCheckboxGroupProps } from "./types/BCRHCheckboxGroupProps";

export const BCRHFCheckboxGroup: React.FC<BCRHFCheckboxGroupProps> = (props) => {
  const { labelElement, label, options, helperText, onChange } = props;
  const [id] = useId(1, "checkbox");
  const formLabel = labelElement ? (
    <Box display="inline-flex" alignItems="center">
      <FormLabel id={id}>{label}</FormLabel>
      <Box ml={1}>{labelElement}</Box>
    </Box>
  ) : (
    <FormLabel id={id}>{label}</FormLabel>
  );
  const checkBoxFill = props.checkBoxFill || "primary";
  return (
    <FormControl>
      <Box mb={1}>{formLabel}</Box>
      <FormGroup aria-labelledby={id} role="group">
        {options.map((option) => (
          <label htmlFor="check" key={option.value}>
            <Checkbox
              name={option.value}
              id={option.value}
              color={checkBoxFill}
              key={option.value}
              disabled={!!option.disabled}
              data-testid={option.value}
              value={option.value}
              onChange={onChange}
              sx={{ py: 3 }}
              {...(typeof option?.checked === "boolean" ? { checked: !!option.checked } : {})}
            />
            {option.label}
          </label>
        ))}
      </FormGroup>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};
