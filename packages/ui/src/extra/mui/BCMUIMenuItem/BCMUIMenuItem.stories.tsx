import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContentCut } from "@mui/icons-material";

import { BCMUIListItemIcon } from "../BCMUIListItem/BCMUIListItemIcon/BCMUIListItemIcon";
import { BCMUIListItemText } from "../BCMUIListItem/BCMUIListItemText/BCMUIListItemText";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUIMenuItem } from "./BCMUIMenuItem";

const meta: Meta<typeof BCMUIMenuItem> = {
  tags: ["autodocs"],
  title: "Material UI/MenuItem",
  component: BCMUIMenuItem,
};

export default meta;
type Story = StoryObj<typeof BCMUIMenuItem>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/menu-item/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIListItemIcon key="icon">
        <ContentCut fontSize="small" />
      </BCMUIListItemIcon>,
      <BCMUIListItemText key="text">Cut</BCMUIListItemText>,
      <BCMUITypography key="shortcut" variant="body2" color="text.secondary">
        ⌘X
      </BCMUITypography>,
    ],
  },
};
