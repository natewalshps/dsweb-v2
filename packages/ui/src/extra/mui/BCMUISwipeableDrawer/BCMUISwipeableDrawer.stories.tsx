import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useArgs } from "storybook/preview-api";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUIList } from "../BCMUIList/BCMUIList";
import { BCMUIListItem } from "../BCMUIListItem/BCMUIListItem";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIListItemButton } from "../BCMUIListItem/BCMUIListItemButton/BCMUIListItemButton";

import { BCMUISwipeableDrawer } from "./BCMUISwipeableDrawer";

const meta: Meta<typeof BCMUISwipeableDrawer> = {
  tags: ["autodocs"],
  title: "Material UI/SwipeableDrawer",
  component: BCMUISwipeableDrawer,
};

export default meta;
type Story = StoryObj<typeof BCMUISwipeableDrawer>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-drawer/#swipeable">found here.</a>
 */
export const Playground: Story = {
  args: {
    anchor: "top",
    open: false,
  },
  render: function render(args) {
    const [, updateArgs] = useArgs();

    return (
      <>
        <BCMUIButton
          onClick={() => {
            updateArgs({ open: true });
          }}
        >
          Open Swipeable Drawer
        </BCMUIButton>
        <BCMUISwipeableDrawer {...args}>
          <BCMUIList>
            <BCMUIListItem>
              <BCMUITypography variant="h6">Home</BCMUITypography>
            </BCMUIListItem>
            <BCMUIListItem>
              <BCMUITypography variant="h6">Settings</BCMUITypography>
            </BCMUIListItem>
            <BCMUIListItem>
              <BCMUITypography variant="h6">Info</BCMUITypography>
            </BCMUIListItem>
            <BCMUIListItem>
              <BCMUIListItemButton
                onClick={() => {
                  updateArgs({ open: false });
                }}
              >
                Close
              </BCMUIListItemButton>
            </BCMUIListItem>
          </BCMUIList>
        </BCMUISwipeableDrawer>
      </>
    );
  },
};
