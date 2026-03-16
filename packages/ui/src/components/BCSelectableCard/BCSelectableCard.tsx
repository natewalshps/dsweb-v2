import React from "react";
import { Box, FormControlLabel, Radio, Checkbox } from "@mui/material";

import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import { BCBasicCard } from "../BCBasicCard";
import {
  BCSelectableCardCheckboxProps,
  BCSelectableCardRadioProps,
} from "./types/BCSelectableCardProps";

export const BCSelectableCard: React.FC<
  BCSelectableCardRadioProps | BCSelectableCardCheckboxProps
> = (props) => {
  const {
    controlProps,
    onClick,
    value,
    label,
    description,
    mode,
    "data-testid": dataTestId = "",
  } = props;

  return (
    <BCBasicCard
      variant="elevation"
      cardColor="default"
      elevation={2}
      cardType="selectable"
      onClick={onClick}
    >
      <FormControlLabel
        label={label || value}
        control={
          mode === "checkbox" ? (
            <Checkbox data-testid={`${dataTestId}-checkbox`} {...controlProps} />
          ) : (
            <Radio
              data-testid={`${dataTestId}-radio`}
              icon={<RadioButtonUncheckedIcon />}
              checkedIcon={<CheckCircleIcon />}
              {...controlProps}
            />
          )
        }
        value={value}
        componentsProps={{ typography: { variant: "h6" } }}
      />
      {description && (
        <Box sx={{ mt: 0.5, ml: 4 }} data-testid={`${dataTestId}-description`}>
          {description}
        </Box>
      )}
    </BCBasicCard>
  );
};
BCSelectableCard.displayName = "BCSelectableCard";
