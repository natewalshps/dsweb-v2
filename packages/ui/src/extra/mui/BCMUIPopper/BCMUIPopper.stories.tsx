import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIPopper } from "./BCMUIPopper";

const meta: Meta<typeof BCMUIPopper> = {
  tags: ["autodocs"],
  title: "Material UI/Popper",
  component: BCMUIPopper,
};

export default meta;
type Story = StoryObj<typeof BCMUIPopper>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-popper/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: (args) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(anchorEl ? null : event.currentTarget);
    };

    const open = Boolean(anchorEl);
    const id = open ? "simple-popper" : undefined;
    return (
      <>
        <BCMUIButton aria-describedby={id} type="button" onClick={handleClick}>
          Toggle Popper
        </BCMUIButton>
        <BCMUIPopper {...args} id={id} open={open} anchorEl={anchorEl}>
          <BCMUIBox sx={{ border: 1, p: 1, bgcolor: "background.paper" }}>
            The content of the Popper.
          </BCMUIBox>
        </BCMUIPopper>
      </>
    );
  },
};
