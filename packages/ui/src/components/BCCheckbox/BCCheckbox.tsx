import React from "react";
import { BCMUICheckbox } from "@extra/mui/BCMUICheckbox/BCMUICheckbox";
import { BCBox } from "@components/BCBox";
import { BCCheckboxProps } from "./types/BCCheckboxProps";

export const BCCheckbox: React.FC<BCCheckboxProps> = (props) => {
  const { id, checked, defaultChecked, disabled, onChange, checkboxBoxStyling, ...checkboxProps } =
    props;

  const [checkValue, setCheckValue] = React.useState(checked || false);
  React.useEffect(() => {
    if (typeof checked === "boolean" && checked !== checkValue) {
      setCheckValue(checked);
    }
  }, [checkValue, checked]);

  const handleChange: BCCheckboxProps["onChange"] | React.ChangeEventHandler<HTMLInputElement> = (
    e,
    checkedParam
  ) => {
    const value =
      typeof checkedParam === "boolean" ? checkedParam : (e.target as HTMLInputElement).checked;
    // update internal state only when uncontrolled
    if (typeof checked !== "boolean") {
      setCheckValue(value);
    }
    if (onChange) onChange(e as React.ChangeEvent<HTMLInputElement>, value);
  };

  return (
    <BCBox sx={checkboxBoxStyling}>
      <BCMUICheckbox
        id={id}
        checked={checkValue}
        defaultChecked={defaultChecked}
        disabled={disabled}
        onChange={handleChange}
        {...checkboxProps}
      />
    </BCBox>
  );
};
