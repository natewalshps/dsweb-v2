import {
  FormControl as MUIFormControl,
  FormControlProps as MUIFormControlProps,
} from "@mui/material";

export const BCFormControl = ({ ...rest }: MUIFormControlProps) => <MUIFormControl {...rest} />;
export type { MUIFormControlProps as BCFormControlProps };
