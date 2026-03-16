import { ReactNode } from "react";

export interface BCDismissibleBannerProps {
  /** String heading of the banner */
  heading?: string;

  /** String subheading of the banner */
  subheading?: string;

  /** Element for image icon  */
  icon?: ReactNode;

  /** Buttons on the right side of the banner */
  actions?: ReactNode[];

  /** Callback function when the banner is dismissed */
  onDismiss?: () => void;

  /** Element for close icon  */
  closeIcon?: ReactNode;
}
