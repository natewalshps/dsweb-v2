import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIBox } from "../BCMUIBox/BCMUIBox";

import { BCMUIContainer } from "./BCMUIContainer";

const meta: Meta<typeof BCMUIContainer> = {
  tags: ["autodocs"],
  title: "Material UI/Container",
  component: BCMUIContainer,
};

export default meta;
type Story = StoryObj<typeof BCMUIContainer>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-container/">found here.</a>
 */
export const Playground: Story = {
  args: {
    maxWidth: "sm",
    children: [<BCMUIBox key="box" sx={{ bgcolor: "#cfe8fc", height: "100vh" }} />],
  },
};
