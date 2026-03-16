import { AlertProps } from "@mui/material";
import { type RoutingComponent } from "@uhg-skyline/types";
import { ReactNode } from "react";

export interface DataTestIdProps {
  customAlertDataTestId?: string;
  titleDataTestId?: string;
  contentDataTestId?: string;
}

export interface BCCustomAlertActionsProps {
  primaryButtonText?: string;
  secondaryButtonText?: string;
  linkButtonText?: string;
  handlePrimaryButtonClick: (primaryText: string) => void;
  handleSecondaryButtonClick: (secondaryText: string) => void;
  handleLinkButtonClick: (linkText: string) => void;
  href?: string;
  primaryHref?: string;
  secondaryHref?: string;
  routingComponent?: RoutingComponent;
}

export interface BCCustomAlertProps extends AlertProps {
  content?: string;
  primaryButtonText?: string;
  onPrimaryButtonClick?: () => void;
  secondaryButtonText?: string;
  onSecondaryButtonClick?: () => void;
  linkButtonText?: string;
  onLinkButtonClick?: () => void;
  href?: string;
  primaryHref?: string;
  secondaryHref?: string;
  displayCloseBtn?: boolean;
  onAnalyticsEvent?: (event: any) => void;
  analyticsErrorData?: {
    message: string;
    source: string;
    code: string;
    subtype?: string;
    customAttributes?: Record<string, unknown>;
  };
  showDefaultValues?: boolean;
  uniqueKey?: string;
  dataTestIds?: DataTestIdProps;
  routingComponent?: RoutingComponent;
  forceMobileView?: boolean;
  iconOverride?: ReactNode;
}
