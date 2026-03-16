import React from "react";

export interface BCTabsNavigationProps {
  currentValue: string;
  tabs: { label: string; path: string }[];
  handleNavigate: (event: React.SyntheticEvent, value: string) => void | Promise<void>;
  ariaLabel?: string;
  sx?: React.CSSProperties;
}
