export type BCIconType =
  | "Alert"
  | "Info"
  | "Success"
  | "Transparent"
  | "Warning"
  | "Neutral"
  | "Outlined";

export interface BCIconProps {
  iconType?: BCIconType;
  dataTestId?: string;
}
