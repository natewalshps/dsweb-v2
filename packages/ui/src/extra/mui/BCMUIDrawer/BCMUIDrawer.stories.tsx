import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { useArgs } from "storybook/preview-api";

import { BCMUIList } from "../BCMUIList/BCMUIList";
import { BCMUIListItem } from "../BCMUIListItem/BCMUIListItem";
import { BCMUIListItemButton } from "../BCMUIListItem/BCMUIListItemButton/BCMUIListItemButton";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIDrawer } from "./BCMUIDrawer";

const meta: Meta<typeof BCMUIDrawer> = {
  tags: ["autodocs"],
  title: "Material UI/Drawer",
  component: BCMUIDrawer,
};

export default meta;
type Story = StoryObj<typeof BCMUIDrawer>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-drawer/">found here.</a>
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
          Open Drawer
        </BCMUIButton>
        <BCMUIDrawer {...args}>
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
        </BCMUIDrawer>
      </>
    );
  },
};
