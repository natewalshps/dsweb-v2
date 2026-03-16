import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import RestoreIcon from "@mui/icons-material/Restore";

import { BCMUIBottomNavigationAction } from "./BCMUIBottomNavigationAction";

const meta: Meta<typeof BCMUIBottomNavigationAction> = {
  tags: ["autodocs"],
  title: "Material UI/BottomNavigationAction",
  component: BCMUIBottomNavigationAction,
  parameters: {
    controls: {
      exclude: ["icon"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIBottomNavigationAction>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/bottom-navigation-action/">found here.</a>
 */
export const Playground: Story = {
  args: {
    label: "Recents",
    icon: <RestoreIcon />,
  },
};
