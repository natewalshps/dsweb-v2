import React from "react";
import { Checkbox as MUICheckbox, CheckboxProps as MUICheckboxProps } from "@mui/material";

// Set this to hide arguments from controls in story.
// type BCCheckboxProps = Omit<
// MUICheckboxProps,
// 'ref' | 'component'
// >;

export const BCMUICheckbox = ({ ...rest }: MUICheckboxProps) => <MUICheckbox {...rest} />;
