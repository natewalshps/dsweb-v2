import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUICircularProgress } from "../BCMUICircularProgress/BCMUICircularProgress";

import { BCMUIBackdrop } from "./BCMUIBackdrop";

const meta: Meta<typeof BCMUIBackdrop> = {
  tags: ["autodocs"],
  title: "Material UI/Backdrop",
  component: BCMUIBackdrop,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIBackdrop>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-backdrop/">found here.</a>
 */
export const Playground: Story = {
  render: function Render(args) {
    const [open, setOpen] = React.useState(false);
    const handleClose = () => {
      setOpen(false);
    };
    const handleOpen = () => {
      setOpen(true);
    };
    return (
      <>
        <BCMUIButton variant="text" onClick={handleOpen}>
          Show backdrop
        </BCMUIButton>
        <BCMUIBackdrop
          {...args}
          sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={open}
          onClick={handleClose}
        >
          <BCMUICircularProgress color="inherit" />
        </BCMUIBackdrop>
      </>
    );
  },
};
