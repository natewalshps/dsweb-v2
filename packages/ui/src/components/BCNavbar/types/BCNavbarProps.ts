import React, { JSX } from "react";
import { type RoutingComponent } from "@uhg-skyline/types";

export interface BCUserDropdownLink {
  model: string;
  description: string;
  value: string;
  url: string;
}
export interface BCLogoutProps {
  userDropdownLinks: BCUserDropdownLink[];
  onSignOutClick: () => void;
  firstName: string;
  signOutText: string;
  routingComponent: BCNavRoutingComponent;
  onNavigate?: (event: React.MouseEvent<HTMLElement>) => void;
}

export interface BCNavLinkItem {
  title: string;
  path: string;
  url: string;
  target: string;
  id?: string;
}

export interface BCNavItem {
  title: string;
  path: string;
  target?: string;
  items?: BCNavLinkItem[];
  id?: string;
}

export interface BCNavbarContent {
  navbar: BCNavItem[];
}

export type BCNavRoutingComponent = React.ComponentType;

export interface BCNavbarProps {
  memberNavigation?: BCNavbarContent;
  additionalDrawers?: JSX.Element;
  activePath: string;
  routingComponent: RoutingComponent;
  color?: string;
  menu?: JSX.Element;
  close?: JSX.Element;
}
