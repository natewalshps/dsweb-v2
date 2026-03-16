import { ReactNode } from "react";
import { CheckboxProps, RadioProps } from "@mui/material";

interface BCSelectableCardBaseProps {
  value: string;
  label?: ReactNode;
  description?: ReactNode;
  onClick?: () => void;
  "data-testid"?: string;
}

export interface BCSelectableCardRadioProps extends BCSelectableCardBaseProps {
  mode: "radio";
  controlProps?: RadioProps;
}

export interface BCSelectableCardCheckboxProps extends BCSelectableCardBaseProps {
  mode: "checkbox";
  controlProps?: CheckboxProps;
}
