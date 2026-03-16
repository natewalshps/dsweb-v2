import { MouseEvent } from "react";
import { type RoutingComponent } from "@uhg-skyline/types";
import { BCNavItem } from "../NavItem";

export interface BCNavLinkProps extends BCNavItem {
  routingComponent: RoutingComponent;
  active: boolean;
  onNavigate?: (event: MouseEvent<HTMLElement>) => void;
}
