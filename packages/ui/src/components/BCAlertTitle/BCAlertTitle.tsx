import { AlertTitle as MUIAlertTitle, AlertTitleProps as MUIAlertTitleProps } from "@mui/material";

export const BCAlertTitle = ({ ...rest }: MUIAlertTitleProps) => <MUIAlertTitle {...rest} />;

export default BCAlertTitle;

export type { MUIAlertTitleProps as BCAlertTitleProps };
