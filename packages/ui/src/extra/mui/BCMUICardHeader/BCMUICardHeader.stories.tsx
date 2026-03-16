import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import MoreVertIcon from "@mui/icons-material/MoreVert";

import { BCMUICard } from "../BCMUICard/BCMUICard";
import { BCMUICardContent } from "../BCMUICardContent/BCMUICardContent";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIAvatar } from "../BCMUIAvatar/BCMUIAvatar";
import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";

import { BCMUICardHeader } from "./BCMUICardHeader";

const meta: Meta<typeof BCMUICardHeader> = {
  tags: ["autodocs"],
  title: "Material UI/CardHeader",
  component: BCMUICardHeader,
};

export default meta;
type Story = StoryObj<typeof BCMUICardHeader>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/card-header/">found here.</a>
 */
export const Playground: Story = {
  args: {
    avatar: [
      <BCMUIAvatar key="avatar" aria-label="recipe">
        R
      </BCMUIAvatar>,
    ],
    action: [
      <BCMUIIconButton key="avataricon" aria-label="settings">
        <MoreVertIcon />
      </BCMUIIconButton>,
    ],
    title: "This is the header title of the card",
    subheader: "This is the subheader",
  },
  render: function render(args) {
    return (
      <BCMUICard sx={{ minWidth: 275 }}>
        <BCMUICardHeader {...args} />
        <BCMUICardContent>
          <BCMUITypography>Card content displayed below the header</BCMUITypography>
        </BCMUICardContent>
      </BCMUICard>
    );
  },
};
