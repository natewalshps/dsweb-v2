import React from "react";

export interface MenuActionItem {
  label: string;
  icon?: React.ReactElement;
  onClick?: () => void;
  disabled?: boolean;
}

export interface BCMenuActionItemProps {
  /** The list of menu action items to display */
  items: MenuActionItem[];
  /** Width of the menu list (e.g. 200, '100%', '15rem') */
  width: number | string;
  /** Text and icon color for menu items */
  color?: string;
  /** Background color on hover */
  hoverColor: string;
  /** Background color for the menu */
  backgroundColor: string;
  /** Optional subheading text displayed above the menu items */
  subHeading: string;
  /** Color of the divider */
  dividerColor: string;
  /** Thickness of the divider */
  dividerThickness: string;
}
