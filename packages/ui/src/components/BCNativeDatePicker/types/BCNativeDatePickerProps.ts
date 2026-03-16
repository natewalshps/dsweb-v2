import { TextFieldProps } from "@mui/material";

// We're extending the TextFieldProps, but omitting the 'variant' prop as it's set to outline
export interface BCNativeDatePickerProps extends Omit<TextFieldProps<"outlined">, "variant"> {
  label: string;
  value: string;
  maxDate: string;
  minDate: string;
  required: boolean;
  onDateChange?: (date: string) => void;
}
