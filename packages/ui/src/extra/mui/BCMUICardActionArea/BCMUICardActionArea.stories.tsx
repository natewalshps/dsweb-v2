import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { BCMUITypography } from "../BCMUITypography/BCMUITypography";
import { BCMUICardContent } from "../BCMUICardContent/BCMUICardContent";
import { BCMUICard } from "../BCMUICard/BCMUICard";

import { BCMUICardActionArea } from "./BCMUICardActionArea";

const meta: Meta<typeof BCMUICardActionArea> = {
  tags: ["autodocs"],
  title: "Material UI/CardActionArea",
  component: BCMUICardActionArea,
};

export default meta;
type Story = StoryObj<typeof BCMUICardActionArea>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/react-card/#primary-action">found here.</a>
 */
export const Playground: Story = {
  render: function Render(args) {
    return (
      <BCMUICard sx={{ minWidth: 275 }}>
        <BCMUICardActionArea {...args}>
          <BCMUICardContent>
            <BCMUITypography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
              This entire card is actionable
            </BCMUITypography>
          </BCMUICardContent>
        </BCMUICardActionArea>
      </BCMUICard>
    );
  },
};
