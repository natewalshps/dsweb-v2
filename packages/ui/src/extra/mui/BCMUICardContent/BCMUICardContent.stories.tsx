import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUICard } from "../BCMUICard/BCMUICard";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUICardContent } from "./BCMUICardContent";

const meta: Meta<typeof BCMUICardContent> = {
  tags: ["autodocs"],
  title: "Material UI/CardContent",
  component: BCMUICardContent,
};

export default meta;
type Story = StoryObj<typeof BCMUICardContent>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/card-content/">found here.</a>
 */
export const Playground: Story = {
  render: function render(args) {
    return (
      <BCMUICard sx={{ minWidth: 275 }}>
        <BCMUICardContent {...args}>
          <BCMUITypography>
            Card Content container holds content to be displayed in card
          </BCMUITypography>
        </BCMUICardContent>
      </BCMUICard>
    );
  },
};
