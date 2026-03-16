import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUIButton } from "../BCMUIButton/BCMUIButton";
import { BCMUICard } from "../BCMUICard/BCMUICard";
import { BCMUICardContent } from "../BCMUICardContent/BCMUICardContent";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUICardActions } from "./BCMUICardActions";

const meta: Meta<typeof BCMUICardActions> = {
  tags: ["autodocs"],
  title: "Material UI/CardActions",
  component: BCMUICardActions,
};

export default meta;
type Story = StoryObj<typeof BCMUICardActions>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/card-actions/">found here.</a>
 */
export const Playground: Story = {
  render: function render(args) {
    return (
      <BCMUICard sx={{ minWidth: 275 }}>
        <BCMUICardContent>
          <BCMUITypography>
            Card Actions container holds various action components in a card.
          </BCMUITypography>
        </BCMUICardContent>
        <BCMUICardActions {...args}>
          <BCMUIButton>One</BCMUIButton>
          <BCMUIButton>Two</BCMUIButton>
          <BCMUIButton>Three</BCMUIButton>
        </BCMUICardActions>
      </BCMUICard>
    );
  },
};
