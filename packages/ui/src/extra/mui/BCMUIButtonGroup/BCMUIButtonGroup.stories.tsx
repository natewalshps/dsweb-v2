import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";

import { BCMUIButtonGroup } from "./BCMUIButtonGroup";

const meta: Meta<typeof BCMUIButtonGroup> = {
  tags: ["autodocs"],
  title: "Material UI/ButtonGroup",
  component: BCMUIButtonGroup,
};

export default meta;
type Story = StoryObj<typeof BCMUIButtonGroup>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-button-group/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: [
      <BCMUIButton key="one">One</BCMUIButton>,
      <BCMUIButton key="two">Two</BCMUIButton>,
      <BCMUIButton key="three">Three</BCMUIButton>,
    ],
  },
};
