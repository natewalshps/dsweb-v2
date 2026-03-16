import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { BCMUIPagination } from "../BCMUIPagination/BCMUIPagination";

import { BCMUIPaginationItem } from "./BCMUIPaginationItem";

const meta: Meta<typeof BCMUIPaginationItem> = {
  tags: ["autodocs"],
  title: "Material UI/PaginationItem",
  component: BCMUIPaginationItem,
};

export default meta;
type Story = StoryObj<typeof BCMUIPaginationItem>;
/**
 * More information about this component can be <a target="_blank" href="https://mui.com/material-ui/api/pagination-item/">found here.</a>
 */
export const Playground: Story = {
  args: {
    slots: { previous: ArrowBackIcon, next: ArrowForwardIcon },
  },
  render: function render(args) {
    return (
      <BCMUIPagination
        count={10}
        renderItem={(item) => <BCMUIPaginationItem {...args} {...item} />}
      />
    );
  },
};
