import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUICard } from "../BCMUICard/BCMUICard";
import { BCMUICardContent } from "../BCMUICardContent/BCMUICardContent";
import { BCMUITypography } from "../BCMUITypography/BCMUITypography";

import { BCMUICardMedia } from "./BCMUICardMedia";

const meta: Meta<typeof BCMUICardMedia> = {
  tags: ["autodocs"],
  title: "Material UI/CardMedia",
  component: BCMUICardMedia,
};

export default meta;
type Story = StoryObj<typeof BCMUICardMedia>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-card/#media">found here.</a>
 */
export const Playground: Story = {
  args: {
    sx: { height: 140 },
    image: "https://mui.com/static/images/cards/contemplative-reptile.jpg",
    title: "green iguana",
  },
  render: function render(args) {
    return (
      <BCMUICard sx={{ maxWidth: 345 }}>
        <BCMUICardMedia {...args} />
        <BCMUICardContent>
          <BCMUITypography gutterBottom variant="h5" component="div">
            Card Media
          </BCMUITypography>
          <BCMUITypography variant="body2" color="text.secondary">
            Card media container holds media (i.e. images, videos, etc) to be displayed in card
          </BCMUITypography>
        </BCMUICardContent>
      </BCMUICard>
    );
  },
};
