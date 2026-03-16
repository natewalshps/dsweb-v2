import { CheckboxProps as MUICheckboxProps, SxProps, Theme } from "@mui/material";

export interface BCCheckboxProps extends MUICheckboxProps {
  /**
   * The id of the checkbox element
   */
  id?: string;

  /**
   * If true, the checkbox is disabled
   */
  disabled?: boolean;

  /**
   * Custom styles for the checkbox wrapper Box
   */
  checkboxBoxStyling?: SxProps<Theme>;
}
