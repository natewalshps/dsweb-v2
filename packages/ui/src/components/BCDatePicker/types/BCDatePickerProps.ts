import { ReactNode } from "react";
import { DatePickerProps as MuiDatePickerProps } from "@mui/x-date-pickers/DatePicker";
export interface BCDatePickerProps extends Omit<MuiDatePickerProps<true>, "onChange"> {
  label?: ReactNode;
  onOpen?: () => void;
  isFullWidth?: boolean;
  isIconCalender: boolean;
  customHelperText?: string;
  isFromDate?: boolean;
  isThruDate?: boolean;
  onSelectDate?: (date: Date | null) => void;
  secondaryOnChange?: (event: Date | null, name: string) => void;
}
