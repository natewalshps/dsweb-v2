import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIMenuItem } from "../BCMUIMenuItem/BCMUIMenuItem";

import { BCMUIMenuList } from "./BCMUIMenuList";

const meta: Meta<typeof BCMUIMenuList> = {
  tags: ["autodocs"],
  title: "Material UI/MenuList",
  component: BCMUIMenuList,
};

export default meta;
type Story = StoryObj<typeof BCMUIMenuList>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-menu/#menulist-composition">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIMenuItem key="profile">Profile</BCMUIMenuItem>,
      <BCMUIMenuItem key="account">My account</BCMUIMenuItem>,
      <BCMUIMenuItem key="logout">Logout</BCMUIMenuItem>,
    ],
  },
};
