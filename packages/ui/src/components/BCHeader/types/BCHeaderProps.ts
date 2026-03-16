import { type RoutingComponent } from "@uhg-skyline/types";
import { ReactNode } from "react";
import { BCNavbarContent } from "../../BCNavbar/BCNavbarContent";

export interface BCUserDropdownLink {
  model: string;
  description: string;
  value: string;
  url: string;
  target?: string;
}

export interface BCHeaderContent {
  headerMain: {
    model: string;
    skipToText: string;
    skipToTag: string;
    userDropdown: {
      model: string;
      signOutText: string;
      userDropdownLinks: BCUserDropdownLink[];
    };
  };
  headerLogo: {
    logoAlt: string;
    logo: string;
  };
  clientLogo?: {
    clientLogo: string;
    clientLogoAlt: string;
  };
}

interface BCLogoutDropdownWithProps {
  onLogout: () => void;
  firstName: string;
}

interface BCLogoutWithoutDropdownProps {
  onLogout?: undefined;
  firstName?: undefined;
}

// This type allows either both onLogout and firstName to be provided, or neither to be provided.
type BCLogoutDropdownProps = BCLogoutDropdownWithProps | BCLogoutWithoutDropdownProps;

interface BCHeaderBaseProps {
  banner?: ReactNode;
  content: BCHeaderContent;
  memberNavigation?: BCNavbarContent;
  dataTestId?: string;
  navBarColor?: string;
  activePath: string;
  routingComponent: RoutingComponent;
  /** @deprecated userDropdownLinks is being removed from the top level and instead should be set within header content. */
  userDropdownLinks?: BCUserDropdownLink[];
}

export type BCHeaderProps = BCHeaderBaseProps & BCLogoutDropdownProps;
