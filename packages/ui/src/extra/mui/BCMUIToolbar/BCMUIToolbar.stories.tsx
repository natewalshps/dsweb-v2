import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import MenuIcon from "@mui/icons-material/Menu";

import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIToolbar } from "./BCMUIToolbar";

const meta: Meta<typeof BCMUIToolbar> = {
  tags: ["autodocs"],
  title: "Material UI/Toolbar",
  component: BCMUIToolbar,
};

export default meta;
type Story = StoryObj<typeof BCMUIToolbar>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/toolbar/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIIconButton
        key="menu-icon"
        color="inherit"
        aria-label="open drawer"
        edge="start"
        sx={{ mr: 2, display: { sm: "none" } }}
      >
        <MenuIcon />
      </BCMUIIconButton>,
      <BCMUITypography
        key="typography"
        variant="h6"
        component="div"
        sx={{ flexGrow: 1, display: { xs: "none", sm: "block" } }}
      >
        MUI
      </BCMUITypography>,
      <BCMUIBox key="nav-buttons" sx={{ display: { xs: "none", sm: "block" } }}>
        <BCMUIButton key="Home" sx={{ color: "#fff" }}>
          Home
        </BCMUIButton>
        <BCMUIButton key="About" sx={{ color: "#fff" }}>
          About
        </BCMUIButton>
        <BCMUIButton key="Contact" sx={{ color: "#fff" }}>
          Contact
        </BCMUIButton>
      </BCMUIBox>,
    ],
  },
};
