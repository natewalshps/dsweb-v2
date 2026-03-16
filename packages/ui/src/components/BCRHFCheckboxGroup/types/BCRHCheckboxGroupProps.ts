import { ReactNode, ChangeEvent } from "react";
import { CheckboxProps } from "@mui/material";

export interface BCRHFCheckboxGroupProps {
  label?: string;
  options: { label: string; value: string; disabled?: boolean; checked?: boolean }[];
  helperText?: string;
  labelElement?: ReactNode;
  onChange: (e: ChangeEvent<HTMLInputElement>, c: boolean) => void;
  checkBoxFill: CheckboxProps["color"];
}
