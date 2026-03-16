import { type RoutingComponent } from "@uhg-skyline/types";

export type BCNavItemType = Record<string, BCNavigationItem>;

export interface BCNavigationItem {
  name: string;
  description?: string;
  quickLinkDescription?: string;
  imgSrc?: string;
}

export interface BCSideNavigationProps {
  navigationItems: BCNavItemType;
  selectedTabIndex: number;
  onNavigateToSection: (name: string) => void;
  navigationKeys: string[];
  disabledSections?: number[];
  routingComponent?: RoutingComponent;
  alignment?: "left" | "right";
  selectedColor?: string;
}
