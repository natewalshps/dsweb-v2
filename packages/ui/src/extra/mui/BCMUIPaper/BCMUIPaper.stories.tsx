import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUIPaper } from "./BCMUIPaper";

const meta: Meta<typeof BCMUIPaper> = {
  tags: ["autodocs"],
  title: "Material UI/Paper",
  component: BCMUIPaper,
};

export default meta;
type Story = StoryObj<typeof BCMUIPaper>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-paper/">found here.</a>
 */
export const Playground: Story = {
  args: {
    elevation: 3,
  },
  render: (args) => {
    return (
      <BCMUIBox
        sx={{
          display: "flex",
          flexWrap: "wrap",
          "& > :not(style)": {
            m: 1,
            width: 128,
            height: 128,
          },
        }}
      >
        <BCMUIPaper {...args} />
      </BCMUIBox>
    );
  },
};
