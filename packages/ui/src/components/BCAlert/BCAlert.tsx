import { Alert as MUIAlert, AlertProps as MUIAlertProps } from "@mui/material";

// Set this to hide arguments from controls in story.
type BCAlertProps = Omit<MUIAlertProps, "ref" | "component">;

export const BCAlert = ({ ...rest }: BCAlertProps) => <MUIAlert {...rest} />;

export default BCAlert;

export type { BCAlertProps };
