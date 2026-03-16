import { MouseEvent } from "react";
import { BCUserDropdownLink } from "@/components/BCHeader";
import { type RoutingComponent } from "@uhg-skyline/types";

export interface BCUserDropdownLinkProps {
  link: BCUserDropdownLink;
  routingComponent: RoutingComponent;
  onNavigate?: (event: MouseEvent<HTMLParagraphElement | HTMLSpanElement>) => void;
}

export interface BCLogoutProps {
  userDropdownLinks: BCUserDropdownLink[];
  onSignOutClick: () => void;
  firstName: string;
  signOutText: string;
  routingComponent: RoutingComponent;
  onNavigate?: (event: MouseEvent<HTMLElement>) => void;
}
