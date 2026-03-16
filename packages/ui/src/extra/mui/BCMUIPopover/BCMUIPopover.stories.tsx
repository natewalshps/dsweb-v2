import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUIPopover } from "./BCMUIPopover";

const meta: Meta<typeof BCMUIPopover> = {
  tags: ["autodocs"],
  title: "Material UI/Popover",
  component: BCMUIPopover,
};

export default meta;
type Story = StoryObj<typeof BCMUIPopover>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-popover/">found here.</a>
 */
export const Playground: Story = {
  args: {
    anchorOrigin: {
      vertical: "bottom",
      horizontal: "left",
    },
  },
  render: (args) => {
    const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? "simple-popover" : undefined;

    return (
      <div>
        <BCMUIButton aria-describedby={id} variant="contained" onClick={handleClick}>
          Open Popover
        </BCMUIButton>
        <BCMUIPopover {...args} id={id} open={open} anchorEl={anchorEl} onClose={handleClose}>
          <BCMUITypography sx={{ p: 2 }}>The content of the Popover.</BCMUITypography>
        </BCMUIPopover>
      </div>
    );
  },
};
