import {
  FormHelperText as MUIFormHelperText,
  FormHelperTextProps as MUIFormHelperTextProps,
} from "@mui/material";

export const BCFormHelperText = ({ ...rest }: MUIFormHelperTextProps) => (
  <MUIFormHelperText {...rest} />
);

export type { MUIFormHelperTextProps as BCFormHelperTextProps };
