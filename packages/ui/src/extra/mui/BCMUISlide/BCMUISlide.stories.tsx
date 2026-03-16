import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";
import { BCMUISlide } from "./BCMUISlide";

const meta: Meta<typeof BCMUISlide> = {
  tags: ["autodocs"],
  title: "Material UI/Slide",
  component: BCMUISlide,
};

export default meta;
type Story = StoryObj<typeof BCMUISlide>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/LINK-HERE/">found here.</a>
 */
export const Playground: Story = {
  args: {
    in: true,
    direction: "up",
  },
  render: (args) => (
    <BCMUISlide {...args}>
      <BCMUIBox
        sx={{
          width: 200,
          height: 100,
          bgcolor: "primary.main",
          borderRadius: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        Slide content
      </BCMUIBox>
    </BCMUISlide>
  ),
};
