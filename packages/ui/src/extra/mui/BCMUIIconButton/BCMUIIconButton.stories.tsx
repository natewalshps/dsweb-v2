import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import AlarmIcon from "@mui/icons-material/Alarm";

import { BCMUIIconButton } from "./BCMUIIconButton";

const meta: Meta<typeof BCMUIIconButton> = {
  tags: ["autodocs"],
  title: "Material UI/IconButton",
  component: BCMUIIconButton,
  parameters: {
    controls: {
      exclude: ["children"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUIIconButton>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-button/#icon-button">found here.</a>
 */
export const Playground: Story = {
  args: {
    color: "primary",
    size: "medium",
    children: <AlarmIcon fontSize="inherit" />,
  },
};
