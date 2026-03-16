import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUIClickAwayListener } from "./BCMUIClickAwayListener";

const meta: Meta<typeof BCMUIClickAwayListener> = {
  tags: ["autodocs"],
  title: "Material UI/ClickAwayListener",
  component: BCMUIClickAwayListener,
};

export default meta;
type Story = StoryObj<typeof BCMUIClickAwayListener>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/LINK-HERE/">found here.</a>
 */
export const Playground: Story = {
  args: {},
  render: function Render(args) {
    const [open, setOpen] = React.useState(false);

    const handleClick = () => {
      setOpen((prev) => !prev);
    };

    return (
      <BCMUIClickAwayListener {...args}>
        <BCMUIBox sx={{ position: "relative" }}>
          <button type="button" onClick={handleClick}>
            Open menu dropdown
          </button>
          {open ? (
            <BCMUIBox
              sx={{
                position: "absolute",
                top: 28,
                right: 0,
                left: 0,
                zIndex: 1,
                border: "1px solid",
                p: 1,
                bgcolor: "background.paper",
              }}
            >
              Click me, I will stay visible until you click outside.
            </BCMUIBox>
          ) : null}
        </BCMUIBox>
      </BCMUIClickAwayListener>
    );
  },
};
