import { ReactNode } from "react";
import { type RoutingComponent } from "@uhg-skyline/types";
import { LinkProps } from "@mui/material";

export type BCLinkIcon =
  | {
      startIcon: ReactNode;
      iconTitle: string;
      endIcon?: undefined;
    }
  | {
      endIcon: ReactNode;
      iconTitle: string;
      startIcon?: undefined;
    }
  | { iconTitle: string; endIcon: ReactNode; startIcon: ReactNode }
  | { iconTitle?: undefined; endIcon?: undefined; startIcon?: undefined };
interface BaseLinkProps extends LinkProps {
  dataTestId?: string;
  isBold?: boolean;
  displayIconInline?: boolean;
  component?: RoutingComponent;
}

export type BCAccesibleLinkProps = BaseLinkProps & BCLinkIcon;
