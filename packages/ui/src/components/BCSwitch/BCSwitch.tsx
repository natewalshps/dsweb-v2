import React from "react";
import { Box, Switch as MUISwitch, SwitchProps } from "@mui/material";
import { BCSwitchProps } from "./types/BCSwitchProps";

export const BCSwitch: React.FC<BCSwitchProps> = (props) => {
  const {
    id,
    icon,
    checked,
    checkedIcon,
    defaultChecked,
    enableLabel,
    checkedLabel,
    uncheckedLabel,
    labelStyling,
    switchBoxStyling,
    ...switchProps
  } = props;
  const [checkValue, setCheckValue] = React.useState(checked || false);

  React.useEffect(() => {
    if (typeof checked === "boolean" && checked !== checkValue) {
      setCheckValue(checked);
    }
  }, [checkValue, checked]);

  const handleChange: SwitchProps["onChange"] | React.ChangeEventHandler<HTMLInputElement> = (
    e,
    checkedParam
  ) => {
    const value =
      typeof checkedParam === "boolean" ? checkedParam : (e.target as HTMLInputElement).checked;
    // update internal state only when uncontrolled
    if (typeof checked !== "boolean") {
      setCheckValue(value);
    }
    if (props.onChange) props.onChange(e as React.ChangeEvent<HTMLInputElement>, value);
  };

  return (
    <Box sx={switchBoxStyling}>
      <MUISwitch
        id={id}
        checked={checkValue}
        defaultChecked={defaultChecked}
        onChange={handleChange}
        icon={icon}
        checkedIcon={checkedIcon}
        {...switchProps}
      />
      {enableLabel ? (
        <span style={labelStyling}>{checkValue ? checkedLabel : uncheckedLabel}</span>
      ) : null}
    </Box>
  );
};
