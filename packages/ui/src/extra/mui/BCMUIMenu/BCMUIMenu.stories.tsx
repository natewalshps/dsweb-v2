import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUIMenuItem } from "../BCMUIMenuItem/BCMUIMenuItem";
import { BCMUIMenu } from "./BCMUIMenu";

const meta: Meta<typeof BCMUIMenu> = {
  tags: ["autodocs"],
  title: "Material UI/Menu",
  component: BCMUIMenu,
};

export default meta;
type Story = StoryObj<typeof BCMUIMenu>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-menu/">found here.</a>
 */
export const Playground: Story = {
  args: {
    id: "basic-menu",
    open: false,
    classes: {
      paper: "skyline-custom-menu",
    },
    MenuListProps: {
      "aria-labelledby": "basic-button",
    },
  },
  render: function render(args) {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
      setAnchorEl(null);
    };

    return (
      <div>
        <BCMUIButton
          id="basic-button"
          aria-controls={open ? "basic-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
        >
          Dashboard
        </BCMUIButton>
        <BCMUIMenu
          {...args}
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            "aria-labelledby": "basic-button",
          }}
        >
          <BCMUIMenuItem onClick={handleClose}>Profile</BCMUIMenuItem>
          <BCMUIMenuItem onClick={handleClose}>My account</BCMUIMenuItem>
          <BCMUIMenuItem onClick={handleClose}>Logout</BCMUIMenuItem>
        </BCMUIMenu>
      </div>
    );
  },
};
