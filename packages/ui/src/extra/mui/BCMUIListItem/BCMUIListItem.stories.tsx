import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import FolderIcon from "@mui/icons-material/Folder";
import DeleteIcon from "@mui/icons-material/Delete";

import { BCMUIAvatar } from "../BCMUIAvatar/BCMUIAvatar";
import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";

import { BCMUIListItemText } from "./BCMUIListItemText/BCMUIListItemText";
import { BCMUIListItemIcon } from "./BCMUIListItemIcon/BCMUIListItemIcon";
import { BCMUIListItemButton } from "./BCMUIListItemButton/BCMUIListItemButton";
import { BCMUIListItem } from "./BCMUIListItem";
import { BCMUIListItemAvatar } from "./BCMUIListItemAvatar/BCMUIListItemAvatar";
import { BCMUIListSubheader } from "./BCMUIListSubheader/BCMUIListSubheader";
import { BCMUIListItemSecondaryAction } from "./BCMUIListItemSecondaryAction/BCMUIListItemSecondaryAction";

const meta: Meta<typeof BCMUIListItem> = {
  tags: ["autodocs"],
  title: "Material UI/ListItem",
  component: BCMUIListItem,
};

export default meta;
type Story = StoryObj<typeof BCMUIListItem>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/list-item/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIListItemButton key="item">
        <BCMUIListItemAvatar>
          <BCMUIAvatar>
            <FolderIcon />
          </BCMUIAvatar>
        </BCMUIListItemAvatar>
        <BCMUIListItemText primary="ItemText" />
        <BCMUIListSubheader>Subheader Text</BCMUIListSubheader>
        <BCMUIListItemIcon>
          <NavigateNextIcon />
        </BCMUIListItemIcon>
        <BCMUIListItemSecondaryAction>
          <BCMUIIconButton edge="end" aria-label="delete">
            <DeleteIcon />
          </BCMUIIconButton>
        </BCMUIListItemSecondaryAction>
      </BCMUIListItemButton>,
    ],
  },
};
