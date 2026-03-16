import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import DeleteIcon from "@mui/icons-material/Delete";

import { BCMUIIconButton } from "../BCMUIIconButton/BCMUIIconButton";

import { BCMUITooltip } from "./BCMUITooltip";

const meta: Meta<typeof BCMUITooltip> = {
  tags: ["autodocs"],
  title: "Material UI/Tooltip",
  component: BCMUITooltip,
  parameters: {
    controls: {
      exclude: ["children"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BCMUITooltip>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-tooltip/">found here.</a>
 */
export const Playground: Story = {
  args: {
    children: (
      <BCMUIIconButton>
        <DeleteIcon />
      </BCMUIIconButton>
    ),
    title: "Delete",
  },
};
